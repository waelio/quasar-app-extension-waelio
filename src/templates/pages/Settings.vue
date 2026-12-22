<template>
  <q-page padding class="q-mx-auto" style="max-width: 720px">
    <h1 class="text-h3 text-center text-weight-bold q-mt-md q-mb-lg">
      {{ $t("navigation.SettingsPageTitle") }}
    </h1>

    <q-list bordered separator class="rounded-borders">
      <q-expansion-item
        default-opened
        :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
        :label="$t('general.lightMode')"
      >
        <q-card flat>
          <q-card-section>
            <q-option-group
              inline
              :model-value="currentMode"
              :options="modeOptions"
              color="primary"
              @update:model-value="setThemeMode"
            />
          </q-card-section>
        </q-card>
      </q-expansion-item>

      <q-expansion-item
        default-opened
        icon="language"
        :label="`${$t('general.setLocale')} — ${currentLanguage.nativeName}`"
      >
        <q-card flat>
          <q-card-section>
            <LangSelect />
          </q-card-section>
        </q-card>
      </q-expansion-item>

      <q-expansion-item
        icon="info"
        :label="`Quasar v${$q.version} — ${$t('general.CheckUpdates')}`"
      >
        <q-card flat>
          <q-card-section class="row items-center justify-between">
            <span class="text-body2 text-grey-7">
              {{ businessName }} · Quasar v{{ $q.version }}
            </span>
            <q-btn
              color="primary"
              unelevated
              no-caps
              icon="cloud_download"
              :label="$t('general.CheckUpdates')"
              @click="checkForUpdates"
            />
          </q-card-section>
        </q-card>
      </q-expansion-item>
    </q-list>
  </q-page>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useQuasar } from "quasar";
import LangSelect from "components/LangSelect.vue";
import { useLocale } from "src/composables/useLocale";
import { useThemeMode } from "src/composables/useThemeMode";
import { useWaelioConfig } from "src/composables/useWaelioConfig";
import { usePageMeta } from "src/composables/usePageMeta";

const $q = useQuasar();
const { t } = useI18n();
const { currentLanguage } = useLocale();
const { currentMode, setThemeMode } = useThemeMode();
const { businessName, note } = useWaelioConfig();

usePageMeta(
  computed(() => ({
    title: t("navigation.SettingsPageTitle"),
  })),
);

const modeOptions = computed(() => [
  { label: t("general.auto"), value: "auto" },
  { label: t("general.dark"), value: "dark" },
  { label: t("general.light"), value: "light" },
]);

function checkForUpdates() {
  note.info(t("general.fetchingUpdates"), {
    icon: "cloud_download",
    actions: [
      {
        label: "Reload",
        color: "white",
        handler() {
          window.location.reload();
        },
      },
    ],
  });
}
</script>
