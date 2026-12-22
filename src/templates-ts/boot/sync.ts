import { defineBoot } from "#q-app";
import { SyncClient, type SyncClientOptions } from "@waelio/sync";
import { waelioConfig } from "src/utils/waelioConfig";

const configuredUrl =
  (import.meta.env.VITE_WAELIO_SYNC_URL as string | undefined) ||
  waelioConfig.get<string>("sync:baseUrl", "");

const configuredToken = import.meta.env.VITE_WAELIO_SYNC_TOKEN as
  | string
  | undefined;

export function createSyncClient(
  options: SyncClientOptions | string,
): SyncClient {
  return new SyncClient(options);
}

const sync: SyncClient | null = configuredUrl
  ? new SyncClient({
      baseUrl: configuredUrl,
      ...(configuredToken ? { token: configuredToken } : {}),
    })
  : null;

declare module "vue" {
  interface ComponentCustomProperties {
    $sync: SyncClient | null;
  }
}

export default defineBoot(({ app }) => {
  app.config.globalProperties.$sync = sync;
  app.provide("sync", sync);
});

export { sync };
