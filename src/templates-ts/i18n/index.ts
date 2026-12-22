import enUS from "./messages/enUs";
import ar from "./messages/ar";
import he from "./messages/he";
import ru from "./messages/ru";

const messages = {
  "en-US": enUS,
  ar,
  he,
  ru,
} as const;

export type MessageLanguages = keyof typeof messages;
export type MessageSchema = (typeof messages)["en-US"];

export default messages;
