import { defineBoot } from "#q-app";
import {
  Dark,
  Dialog,
  Loading,
  LoadingBar,
  Notify,
  QSpinnerGears,
} from "quasar";
import { uStore } from "@waelio/utils";
import { configureNote, note } from "@waelio/utils/note";
import { waelioConfig } from "src/utils/waelioConfig";

const storage = uStore.local;

configureNote({
  Notify,
  Dialog,
  Dark,
  LoadingBar,
  Loading,
  QSpinnerGears,
});

declare module "vue" {
  interface ComponentCustomProperties {
    $config: typeof waelioConfig;
    $storage: typeof storage;
    $uStore: typeof uStore;
    $note: typeof note;
  }
}

export default defineBoot(({ app }) => {
  app.config.globalProperties.$config = waelioConfig;
  app.config.globalProperties.$storage = storage;
  app.config.globalProperties.$uStore = uStore;
  app.config.globalProperties.$note = note;

  app.provide("config", waelioConfig);
  app.provide("storage", storage);
  app.provide("uStore", uStore);
  app.provide("note", note);
});

const config = waelioConfig;

export { config, note, storage, uStore };
