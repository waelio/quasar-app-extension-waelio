import { computed, ref } from "vue";
import { useQuasar } from "quasar";
import { uStore } from "@waelio/utils";
import { waelioConfig } from "src/utils/waelioConfig";

export type ThemeMode = "auto" | "dark" | "light";

const STORAGE_KEY = waelioConfig.get<string>("modeName", "darkMode");
const currentMode = ref<ThemeMode>("auto");

function normalizeMode(value: unknown): ThemeMode {
  if (value === true || value === "true" || value === "dark") {
    return "dark";
  }
  if (value === false || value === "false" || value === "light") {
    return "light";
  }
  return "auto";
}

function toQuasarDark(mode: ThemeMode): boolean | "auto" {
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return "auto";
}

export function useThemeMode() {
  const $q = useQuasar();

  function setThemeMode(mode: ThemeMode | boolean): void {
    const normalized = normalizeMode(mode);
    currentMode.value = normalized;
    $q.dark.set(toQuasarDark(normalized));
    uStore.local.set(STORAGE_KEY, normalized);
  }

  function initThemeMode(): void {
    const saved = uStore.local.get(STORAGE_KEY);
    const configured = waelioConfig.get("settings:darkMode", "auto");
    setThemeMode(saved !== null && saved !== undefined ? saved : configured);
  }

  function toggleDark(): void {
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
