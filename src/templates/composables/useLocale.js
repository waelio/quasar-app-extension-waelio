import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useQuasar } from "quasar";
import { uStore } from "@waelio/utils";
import { waelioConfig } from "src/utils/waelioConfig";

export const SUPPORTED_LANGUAGES = [
  { isoName: "en-US", nativeName: "English (US)", flag: "🇺🇸", rtl: false },
  { isoName: "ar", nativeName: "العربية", flag: "🇯🇴", rtl: true },
  { isoName: "he", nativeName: "עברית", flag: "🇮🇱", rtl: true },
  { isoName: "ru", nativeName: "Русский", flag: "🇷🇺", rtl: false },
];

const STORAGE_KEY = waelioConfig.get("localeName", "locale");

const quasarLangLoaders = {
  "en-US": () => import("quasar/lang/en-US"),
  ar: () => import("quasar/lang/ar"),
  he: () => import("quasar/lang/he"),
  ru: () => import("quasar/lang/ru"),
};

const activeLocale = ref("en-US");

function normalizeIsoName(input) {
  const raw = String(input || "").trim().toLowerCase();
  if (raw.startsWith("ar")) return "ar";
  if (raw.startsWith("he") || raw.startsWith("iw")) return "he";
  if (raw.startsWith("ru")) return "ru";
  return "en-US";
}

function applyDocumentDirection(lang) {
  if (typeof document === "undefined") return;

  document.documentElement.lang = lang.isoName;
  document.documentElement.dir = lang.rtl ? "rtl" : "ltr";

  for (const item of SUPPORTED_LANGUAGES) {
    document.body.classList.remove(item.isoName, item.isoName.split("-")[0]);
  }
  document.body.classList.add(lang.isoName, lang.isoName.split("-")[0]);
}

export function useLocale() {
  const $q = useQuasar();
  const { locale } = useI18n({ useScope: "global" });

  const currentLanguage = computed(
    () =>
      SUPPORTED_LANGUAGES.find((item) => item.isoName === activeLocale.value) ||
      SUPPORTED_LANGUAGES[0],
  );

  const isRtl = computed(() => currentLanguage.value.rtl);

  async function setLocale(next) {
    const iso = normalizeIsoName(next);
    const matched =
      SUPPORTED_LANGUAGES.find((item) => item.isoName === iso) ||
      SUPPORTED_LANGUAGES[0];

    activeLocale.value = matched.isoName;
    locale.value = matched.isoName;
    uStore.local.set(STORAGE_KEY, matched.isoName);
    applyDocumentDirection(matched);

    try {
      const loader = quasarLangLoaders[matched.isoName];
      const mod = await loader();
      if (mod?.default) {
        $q.lang.set(mod.default);
      }
    } catch (error) {
      console.warn("[waelio] Could not load Quasar language pack:", error);
    }
  }

  async function initLocale() {
    const saved = uStore.local.get(STORAGE_KEY);
    const configured = waelioConfig.get("settings:locale", "en-US");
    const browserLocale = $q.lang.getLocale();
    await setLocale(String(saved || configured || browserLocale || "en-US"));
  }

  return {
    languages: SUPPORTED_LANGUAGES,
    activeLocale,
    currentLanguage,
    isRtl,
    setLocale,
    initLocale,
  };
}
