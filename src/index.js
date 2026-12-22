import {
  QUASAR_COMPATIBILITY,
  REQUIRED_QUASAR_EXTRAS,
  REQUIRED_QUASAR_PLUGINS,
  getBootEntriesForConfig,
  resolveModules,
  resolveStarterMode,
} from "./template-manifest.js";

function bootEntryPath(entry) {
  if (typeof entry === "string") {
    return entry;
  }
  return entry && typeof entry === "object" ? entry.path : undefined;
}

function hasBootEntry(bootList, targetEntry) {
  const targetPath = bootEntryPath(targetEntry);
  return bootList.some((entry) => bootEntryPath(entry) === targetPath);
}

/**
 * Quasar App Extension index script (@quasar/app-vite v3).
 * Runs on every `quasar dev` and `quasar build` to wire boot files,
 * framework plugins, and extras without overwriting quasar.config.*.
 */
export default function index(api) {
  api.compatibleWith("quasar", QUASAR_COMPATIBILITY.quasar);
  api.compatibleWith(
    "@quasar/app-vite",
    QUASAR_COMPATIBILITY["@quasar/app-vite"],
  );

  const persistentConf =
    typeof api.getPersistentConf === "function"
      ? api.getPersistentConf() || {}
      : {};
  const prompts = api.prompts || {};

  const starterMode = resolveStarterMode(
    prompts.starterMode ?? persistentConf.starterMode,
  );
  const modules = resolveModules(prompts.modules ?? persistentConf.modules);
  const bootEntries = getBootEntriesForConfig({ starterMode, modules });

  api.extendQuasarConf((conf) => {
    if (!Array.isArray(conf.boot)) {
      conf.boot = [];
    }

    for (const entry of bootEntries) {
      if (!hasBootEntry(conf.boot, entry)) {
        conf.boot.push(entry);
      }
    }

    conf.framework = conf.framework || {};
    if (!Array.isArray(conf.framework.plugins)) {
      conf.framework.plugins = [];
    }

    for (const plugin of REQUIRED_QUASAR_PLUGINS) {
      if (!conf.framework.plugins.includes(plugin)) {
        conf.framework.plugins.push(plugin);
      }
    }

    if (!Array.isArray(conf.extras)) {
      conf.extras = [];
    }

    for (const extra of REQUIRED_QUASAR_EXTRAS) {
      if (!conf.extras.includes(extra)) {
        conf.extras.push(extra);
      }
    }
  });
}
