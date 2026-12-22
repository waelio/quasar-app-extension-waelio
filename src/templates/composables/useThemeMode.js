import { computed, ref } from "vue";
import { useQuasar } from "quasar";
import { uStore } from "@waelio/utils";
import { waelioConfig } from "src/utils/waelioConfig";

const STORAGE_KEY = waelioConfig.get("modeName", "darkMode");
const currentMode = ref("auto");

function normalizeMode(value) {
  if (value === true || value === "true" || value === "dark") {
    return "dark";
  }
  if (value === false || value === "false" || value === "light") {
    return "light";
  }
  return "auto";
}

function toQuasarDark(mode) {
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return "auto";
}

export function useThemeMode() {
  const $q = useQuasar();

  function setThemeMode(mode) {
    const normalized = normalizeMode(mode);
    currentMode.value = normalized;
    $q.dark.set(toQuasarDark(normalized));
    uStore.local.set(STORAGE_KEY, normalized);
  }

  function initThemeMode() {
    const saved = uStore.local.get(STORAGE_KEY);
    const configured = waelioConfig.get("settings:darkMode", "auto");
    setThemeMode(saved !== null && saved !== undefined ? saved : configured);
  }

  function toggleDark() {
    setThemeMode($q.dark.isActive ? "light" : "dark");
  }

  const isDark = computed(() => $q.dark.isActive);

  return {
    currentMode,
    isDark,
    initThemeMode,
    setThemeMode,
    toggleDark,
  };
}
