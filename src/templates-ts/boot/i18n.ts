import { defineBoot } from "#q-app";
import { createI18n } from "vue-i18n";
import messages from "src/i18n";

export type MessageLanguages = keyof typeof messages;
export type MessageSchema = (typeof messages)["en-US"];

declare module "vue-i18n" {
  export interface DefineLocaleMessage extends MessageSchema {}
}

const i18n = createI18n<{ message: MessageSchema }, MessageLanguages, false>({
  locale: "en-US",
  fallbackLocale: "en-US",
  legacy: false,
  messages,
});

export default defineBoot(({ app }) => {
  app.use(i18n);
});

export { i18n };
