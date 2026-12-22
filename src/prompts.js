import {
  cancel,
  intro,
  isCancel,
  multiselect,
  outro,
  select,
  text,
} from "@clack/prompts";
import {
  DEFAULT_MODULES,
  DEFAULT_STARTER_MODE,
  ECOSYSTEM_MODULES,
  QUASAR_COMPATIBILITY,
  STARTER_MODES,
  TEMPLATE_VARIANTS,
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

function assertNotCancelled(value) {
  if (isCancel(value)) {
    cancel("Waelio App Extension setup cancelled.");
    process.exit(0);
  }
  return value;
}

/**
 * Quasar App Extension prompts script (@quasar/app-vite v3).
 * Must return a plain object of answers (saved to quasar.extensions.json).
 */
export default async function prompts(api) {
  if (typeof api?.compatibleWith === "function") {
    api.compatibleWith("quasar", QUASAR_COMPATIBILITY.quasar);
    api.compatibleWith(
      "@quasar/app-vite",
      QUASAR_COMPATIBILITY["@quasar/app-vite"],
    );
  }

  const hostHasTypescript = await detectHostTypescript(api);
  const defaultVariant = hostHasTypescript ? "ts" : "js";

  if (!process.stdin.isTTY || process.env.CI === "true") {
    return {
      templateVariant: defaultVariant,
      starterMode: DEFAULT_STARTER_MODE,
      modules: [...DEFAULT_MODULES],
      businessName: "My Waelio App",
      businessDomain: "https://example.com",
    };
  }

  intro("Quasar App Extension Waelio");

  const templateVariant = assertNotCancelled(
    await select({
      message: "Choose the starter language:",
      initialValue: defaultVariant,
      options: Object.entries(TEMPLATE_VARIANTS).map(([value, item]) => ({
        value,
        label: item.label,
        hint: item.hint,
      })),
    }),
  );

  const starterMode = assertNotCancelled(
    await select({
      message: "What would you like to scaffold?",
      initialValue: DEFAULT_STARTER_MODE,
      options: Object.entries(STARTER_MODES).map(([value, item]) => ({
        value,
        label: item.label,
        hint: item.hint,
      })),
    }),
  );

  const modules = assertNotCancelled(
    await multiselect({
      message:
        "Select optional @waelio ecosystem modules (Space to toggle, Enter to continue):",
      required: false,
      initialValues: [...DEFAULT_MODULES],
      options: Object.values(ECOSYSTEM_MODULES).map((mod) => ({
        value: mod.id,
        label: mod.label,
        hint: mod.hint,
      })),
    }),
  );

  const businessName = assertNotCancelled(
    await text({
      message: "Application / Business name:",
      placeholder: "My Waelio App",
      defaultValue: "My Waelio App",
    }),
  );

  const businessDomain = assertNotCancelled(
    await text({
      message: "Primary website URL (used for SEO & sitemap):",
      placeholder: "https://example.com",
      defaultValue: "https://example.com",
    }),
  );

  outro("Configuration ready — scaffolding your Waelio Quasar app...");

  return {
    templateVariant,
    starterMode,
    modules,
    businessName: String(businessName || "My Waelio App").trim(),
    businessDomain: String(businessDomain || "https://example.com").trim(),
  };
}
