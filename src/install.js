import {
  ECOSYSTEM_MODULES,
  QUASAR_COMPATIBILITY,
  STARTER_MODES,
  TEMPLATE_VARIANTS,
  getDependenciesForConfig,
  getFilesForConfig,
  resolveModules,
  resolveStarterMode,
  resolveTemplateVariant,
} from "./template-manifest.js";

async function detectHostTypescript(api) {
  if (!api || typeof api.hasTypescript !== "function") {
    return false;
  }

  try {
    return Boolean(await api.hasTypescript());
  } catch {
    return false;
  }
}

function normalizeUrl(input) {
  const trimmed = String(input || "https://example.com").trim();
  if (!trimmed) {
    return "https://example.com";
  }
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  return withProtocol.replace(/\/+$/, "");
}

function stripProtocol(url) {
  return url.replace(/^https?:\/\//i, "").replace(/\/+$/, "");
}

/**
 * Quasar App Extension install script (@quasar/app-vite v3).
 */
export default async function install(api) {
  if (typeof api.compatibleWith === "function") {
    api.compatibleWith("quasar", QUASAR_COMPATIBILITY.quasar);
    api.compatibleWith(
      "@quasar/app-vite",
      QUASAR_COMPATIBILITY["@quasar/app-vite"],
    );
  }

  const hostHasTypescript = await detectHostTypescript(api);
  const prompts = api.prompts || {};

  const variant = resolveTemplateVariant(
    prompts.templateVariant,
    hostHasTypescript,
  );
  const starterMode = resolveStarterMode(prompts.starterMode);
  const modules = resolveModules(prompts.modules);

  const businessName =
    String(prompts.businessName || "My Waelio App").trim() || "My Waelio App";
  const businessUrl = normalizeUrl(prompts.businessDomain);
  const businessDomain = stripProtocol(businessUrl);

  const scope = {
    hostHasTypescript,
    isTypeScript: variant === "ts",
    templateVariant: variant,
    starterMode,
    modules,
    hasRealDB: modules.includes("realdb"),
    hasSockets: modules.includes("sockets"),
    hasSync: modules.includes("sync"),
    businessName,
    businessUrl,
    businessDomain,
    prompts,
  };

  const files = getFilesForConfig({ variant, starterMode, modules });
  const dependencies = getDependenciesForConfig({ starterMode, modules });

  for (const file of files) {
    api.renderFile(file.source, file.target, scope);
  }

  api.extendPackageJson({
    dependencies,
  });

  if (typeof api.setPersistentConf === "function") {
    api.setPersistentConf({
      templateVariant: variant,
      starterMode,
      modules,
      generatedFiles: files.map((file) => file.target),
    });
  }

  const selectedModules = modules
    .map((id) => ECOSYSTEM_MODULES[id]?.label)
    .filter(Boolean);

  api.onExitLog(
    `[waelio] Installed ${TEMPLATE_VARIANTS[variant].label} (${STARTER_MODES[starterMode].label}).`,
  );
  api.onExitLog(
    `[waelio] Ecosystem packages wired: @waelio/utils${selectedModules.length ? `, ${selectedModules.join(", ")}` : ""}.`,
  );
  api.onExitLog(
    "[waelio] Customize app metadata in config/client.js and check public/robots.txt + public/sitemap.xml.",
  );
  api.onExitLog(
    "[waelio] Re-run the scaffold at any time with: quasar ext invoke waelio",
  );

  if (variant === "ts" && hostHasTypescript !== true) {
    api.onExitLog(
      "[waelio] TypeScript files were generated. For the best experience, enable TypeScript in your Quasar project.",
    );
  }
}
