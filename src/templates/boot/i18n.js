import { defineBoot } from "#q-app";
import { createI18n } from "vue-i18n";
import messages from "src/i18n";

const i18n = createI18n({
  locale: "en-US",
  fallbackLocale: "en-US",
  legacy: false,
  messages,
});

export default defineBoot(({ app }) => {
  app.use(i18n);
});

export { i18n };
