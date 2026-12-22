import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import indexScript from "../src/index.js";
import installScript from "../src/install.js";
import promptsScript from "../src/prompts.js";
import uninstallScript from "../src/uninstall.js";
import {
  ECOSYSTEM_MODULES,
  QUASAR_COMPATIBILITY,
  REQUIRED_QUASAR_EXTRAS,
  REQUIRED_QUASAR_PLUGINS,
  getBootEntriesForConfig,
  getDependenciesForConfig,
  getFilesForConfig,
  resolveModules,
  resolveStarterMode,
  resolveTemplateVariant,
} from "../src/template-manifest.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC_DIR = path.resolve(__dirname, "../src");

/**
 * Minimal EJS renderer matching Quasar CLI's template rendering (<%= %> and <% %>).
 */
function renderEjs(template, scope) {
  let code = "let __out = '';\n";
  let cursor = 0;
  const regex = /<%(=?)([\s\S]*?)%>/g;
  let match;

  while ((match = regex.exec(template)) !== null) {
    const literal = template.slice(cursor, match.index);
    if (literal) {
      code += `__out += ${JSON.stringify(literal)};\n`;
    }
    const isExpr = match[1] === "=";
    const body = match[2].trim();
    if (isExpr) {
      code += `__out += String(${body});\n`;
    } else {
      code += `${body}\n`;
    }
    cursor = match.index + match[0].length;
  }

  const tail = template.slice(cursor);
  if (tail) {
    code += `__out += ${JSON.stringify(tail)};\n`;
  }
  code += "return __out;";

  const keys = Object.keys(scope);
  const values = Object.values(scope);
  const fn = new Function(...keys, code);
  return fn(...values);
}

test("manifest resolvers handle modern values and legacy aliases", () => {
  assert.equal(resolveTemplateVariant("ts"), "ts");
  assert.equal(resolveTemplateVariant("js"), "js");
  assert.equal(resolveTemplateVariant("legacy-ts"), "ts");
  assert.equal(resolveTemplateVariant("legacy-js"), "js");
  assert.equal(resolveTemplateVariant(undefined, true), "ts");

  assert.equal(resolveStarterMode("full"), "full");
  assert.equal(resolveStarterMode("core"), "core");
  assert.equal(resolveStarterMode("invalid"), "full");

  assert.deepEqual(resolveModules(["realdb", "sockets", "unknown", "realdb"]), [
    "realdb",
    "sockets",
  ]);
  assert.deepEqual(resolveModules([]), []);
});

test("all manifest template files exist and have unique targets across all matrix combinations", () => {
  const variants = ["ts", "js"];
  const modes = ["full", "core"];
  const moduleSets = [[], ["realdb"], ["realdb", "sockets", "sync"]];

  for (const variant of variants) {
    for (const starterMode of modes) {
      for (const modules of moduleSets) {
        const files = getFilesForConfig({ variant, starterMode, modules });
        assert.ok(files.length > 0, "expected generated files");

        const targets = new Set();
        for (const file of files) {
          const absSource = path.resolve(SRC_DIR, file.source);
          assert.ok(
            fs.existsSync(absSource),
            `Missing template source: ${file.source}`,
          );
          assert.ok(
            !targets.has(file.target),
            `Duplicate target "${file.target}" for ${variant}/${starterMode}`,
          );
          targets.add(file.target);
        }
      }
    }
  }
});

test("templates contain zero Vue 2, Vuex, Webpack, or removed-package leftovers", () => {
  const forbiddenPatterns = [
    /\bVue\.use\b/,
    /\bVue\.mixin\b/,
    /from\s+['"]vuex['"]/,
    /from\s+['"]waelio-utils['"]/,
    /from\s+['"]emailjs-com['"]/,
    /from\s+['"]lodash['"]/,
    /\bprocess\.env\b/,
    /\bprocess\.browser\b/,
    /\brequire\s*\(/,
    /\bRouteConfig\b/,
    /path:\s*['"]\*['"]/,
    /\$listeners\b/,
    /\$vault\b/,
    /from\s+['"](?:src|components|layouts|pages|app)\//,
  ];

  const allFiles = new Set([
    ...getFilesForConfig({
      variant: "ts",
      starterMode: "full",
      modules: Object.keys(ECOSYSTEM_MODULES),
    }).map((f) => f.source),
    ...getFilesForConfig({
      variant: "js",
      starterMode: "full",
      modules: Object.keys(ECOSYSTEM_MODULES),
    }).map((f) => f.source),
  ]);

  for (const relSource of allFiles) {
    const absPath = path.resolve(SRC_DIR, relSource);
    const content = fs.readFileSync(absPath, "utf8");
    for (const pattern of forbiddenPatterns) {
      assert.doesNotMatch(
        content,
        pattern,
        `Forbidden legacy pattern ${pattern} found in ${relSource}`,
      );
    }
  }
});

test("EJS templates render cleanly for both TS and JS variants", () => {
  for (const variant of ["ts", "js"]) {
    for (const hasRealDB of [true, false]) {
      const modules = hasRealDB ? ["realdb", "sockets", "sync"] : [];
      const scope = {
        hostHasTypescript: variant === "ts",
        isTypeScript: variant === "ts",
        templateVariant: variant,
        starterMode: "full",
        modules,
        hasRealDB,
        hasSockets: modules.includes("sockets"),
        hasSync: modules.includes("sync"),
        businessName: "Acme Corp",
        businessUrl: "https://acme.example",
        businessDomain: "acme.example",
        prompts: {},
      };

      const files = getFilesForConfig({
        variant,
        starterMode: "full",
        modules,
      });

      for (const file of files) {
        const raw = fs.readFileSync(path.resolve(SRC_DIR, file.source), "utf8");
        const rendered = renderEjs(raw, scope);
        assert.doesNotMatch(
          rendered,
          /<%|%>/,
          `Unrendered EJS delimiter in ${file.source} (${variant})`,
        );

        if (file.target.endsWith(".vue")) {
          if (variant === "ts") {
            assert.match(
              rendered,
              /<script setup lang="ts">/,
              `Expected TS script setup in ${file.target}`,
            );
          } else {
            assert.match(
              rendered,
              /<script setup>/,
              `Expected JS script setup in ${file.target}`,
            );
          }
        }
      }
    }
  }
});

test("prompts script checks Quasar v3 compatibility and returns a plain object in CI", async () => {
  const prevCI = process.env.CI;
  process.env.CI = "true";

  try {
    const compatChecks = [];
    const api = {
      compatibleWith(pkg, range) {
        compatChecks.push([pkg, range]);
      },
      async hasTypescript() {
        return true;
      },
    };

    const answers = await promptsScript(api);

    assert.equal(Object.getPrototypeOf(answers), Object.prototype);
    assert.equal(answers.templateVariant, "ts");
    assert.equal(answers.starterMode, "full");
    assert.deepEqual(answers.modules, ["realdb"]);
    assert.deepEqual(compatChecks, [
      ["quasar", QUASAR_COMPATIBILITY.quasar],
      ["@quasar/app-vite", QUASAR_COMPATIBILITY["@quasar/app-vite"]],
    ]);
  } finally {
    if (prevCI === undefined) delete process.env.CI;
    else process.env.CI = prevCI;
  }
});

test("install script renders selected files, adds exact dependencies, and saves persistent config", async () => {
  const rendered = [];
  const pkgExtensions = [];
  const logs = [];
  let savedConf = null;

  const api = {
    prompts: {
      templateVariant: "ts",
      starterMode: "core",
      modules: ["realdb", "sockets"],
      businessName: "Waelio Demo",
      businessDomain: "demo.waelio.com",
    },
    compatibleWith() {},
    async hasTypescript() {
      return true;
    },
    renderFile(source, target, scope) {
      rendered.push({ source, target, scope });
    },
    extendPackageJson(patch) {
      pkgExtensions.push(patch);
    },
    setPersistentConf(conf) {
      savedConf = conf;
    },
    onExitLog(msg) {
      logs.push(msg);
    },
  };

  await installScript(api);

  assert.ok(rendered.some((r) => r.target === "src/boot/init-waelio.ts"));
  assert.ok(rendered.some((r) => r.target === "src/boot/realdb.ts"));
  assert.ok(
    rendered.some((r) => r.target === "src/composables/useWaelioSocket.ts"),
  );
  assert.ok(
    !rendered.some((r) => r.target === "src/pages/Index.vue"),
    "core mode should not overwrite pages",
  );
  assert.equal(rendered[0].scope.businessUrl, "https://demo.waelio.com");

  assert.deepEqual(pkgExtensions[0].dependencies, {
    "@waelio/utils": "^4.1.7",
    axios: "^1.7.0",
    "@waelio/realdb": "^0.1.0",
    "@waelio/sockets": "^1.0.0",
  });

  assert.equal(savedConf.templateVariant, "ts");
  assert.equal(savedConf.starterMode, "core");
  assert.deepEqual(savedConf.modules, ["realdb", "sockets"]);
  assert.ok(logs.length >= 3);
});

test("index script extends quasar.config idempotently without duplicating entries", () => {
  const compatChecks = [];
  const extendCallbacks = [];

  const api = {
    prompts: {
      starterMode: "full",
      modules: ["realdb", "sync"],
    },
    compatibleWith(pkg, range) {
      compatChecks.push([pkg, range]);
    },
    getPersistentConf() {
      return {};
    },
    extendQuasarConf(cb) {
      extendCallbacks.push(cb);
    },
  };

  indexScript(api);

  assert.deepEqual(compatChecks, [
    ["quasar", QUASAR_COMPATIBILITY.quasar],
    ["@quasar/app-vite", QUASAR_COMPATIBILITY["@quasar/app-vite"]],
  ]);
  assert.equal(extendCallbacks.length, 1);

  const conf = {
    boot: ["axios"],
    framework: { plugins: ["Notify"] },
    extras: ["material-icons"],
  };

  extendCallbacks[0](conf);
  extendCallbacks[0](conf);

  const expectedBoots = getBootEntriesForConfig({
    starterMode: "full",
    modules: ["realdb", "sync"],
  });
  assert.equal(conf.boot.length, expectedBoots.length);
  assert.equal(conf.framework.plugins.length, REQUIRED_QUASAR_PLUGINS.length);
  assert.equal(conf.extras.length, REQUIRED_QUASAR_EXTRAS.length);
});

test("dependencies helper includes vue-i18n only in full mode", () => {
  const fullDeps = getDependenciesForConfig({
    starterMode: "full",
    modules: [],
  });
  const coreDeps = getDependenciesForConfig({
    starterMode: "core",
    modules: [],
  });

  assert.ok("vue-i18n" in fullDeps);
  assert.ok(!("vue-i18n" in coreDeps));
  assert.ok("@waelio/utils" in coreDeps);
});

test("uninstall script reports preserved files without deleting user code", () => {
  const logs = [];
  const api = {
    getPersistentConf() {
      return { generatedFiles: ["config/client.js", "src/boot/init-waelio.ts"] };
    },
    onExitLog(msg) {
      logs.push(msg);
    },
  };

  uninstallScript(api);

  assert.equal(logs.length, 2);
  assert.match(logs[0], /kept intact/i);
  assert.match(logs[1], /2 scaffolded files/);
});

test("all four i18n locale bundles load cleanly and avoid invalid vue-i18n tag interpolation", async () => {
  const localeFiles = ["enUs.js", "ar.js", "he.js", "ru.js"];

  for (const file of localeFiles) {
    const mod = await import(`../src/templates/i18n/messages/${file}`);
    const messages = mod.default;
    assert.ok(messages?.general?.SiteTitle, `${file} missing general.SiteTitle`);
    assert.ok(messages?.navigation?.HomePageTitle, `${file} missing navigation.HomePageTitle`);
    assert.doesNotMatch(
      JSON.stringify(messages),
      /\{<router-link/,
      `${file} contains invalid vue-i18n linked tag syntax`,
    );
  }
});
