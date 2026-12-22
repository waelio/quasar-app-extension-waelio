/**
 * Quasar App Extension uninstall script (@quasar/app-vite v3).
 *
 * Intentionally avoids deleting user-owned pages, routes, or config files
 * that may have been customized after installation.
 */
export default function uninstall(api) {
  const conf =
    typeof api.getPersistentConf === "function"
      ? api.getPersistentConf() || {}
      : {};
  const generatedFiles = Array.isArray(conf.generatedFiles)
    ? conf.generatedFiles
    : [];

  api.onExitLog(
    "[waelio] Uninstalled quasar-app-extension-waelio. Your customized app files were kept intact.",
  );

  if (generatedFiles.length > 0) {
    api.onExitLog(
      `[waelio] ${generatedFiles.length} scaffolded files remain in your project (e.g. config/client.js, src/boot/init-waelio.*). Remove any you no longer need.`,
    );
  }
}
