import { defineBoot } from "#q-app";
import {
  LocalStorageAdapter,
  MemoryAdapter,
  RealDB,
} from "@waelio/realdb";
import { waelioConfig } from "src/utils/waelioConfig";

const dbName = waelioConfig
  .get<string>("app:businessName", "waelio-app")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-");

const db = new RealDB({
  name: dbName || "waelio-app",
  adapter: import.meta.env.SSR
    ? new MemoryAdapter()
    : new LocalStorageAdapter(dbName || "waelio-app"),
});

declare module "vue" {
  interface ComponentCustomProperties {
    $db: RealDB;
  }
}

export default defineBoot(async ({ app }) => {
  await db.open();
  app.config.globalProperties.$db = db;
  app.provide("realdb", db);
});

export { db };
