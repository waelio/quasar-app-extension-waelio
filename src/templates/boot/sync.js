import { defineBoot } from "#q-app";
import { SyncClient } from "@waelio/sync";
import { waelioConfig } from "src/utils/waelioConfig";

const configuredUrl =
  import.meta.env.VITE_WAELIO_SYNC_URL ||
  waelioConfig.get("sync:baseUrl", "");

const configuredToken = import.meta.env.VITE_WAELIO_SYNC_TOKEN;

export function createSyncClient(options) {
  return new SyncClient(options);
}

const sync = configuredUrl
  ? new SyncClient({
      baseUrl: configuredUrl,
      ...(configuredToken ? { token: configuredToken } : {}),
    })
  : null;

export default defineBoot(({ app }) => {
  app.config.globalProperties.$sync = sync;
  app.provide("sync", sync);
});

export { sync };
