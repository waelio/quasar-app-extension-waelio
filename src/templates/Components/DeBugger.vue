<template>
  <q-no-ssr v-if="debugEnabled">
    <q-card flat bordered class="q-ma-md">
      <q-card-section class="row items-center justify-between">
        <div class="text-subtitle1 text-weight-medium">Waelio Debug Inspector</div>
        <q-badge color="primary" :label="activeLocale" />
      </q-card-section>
      <q-separator />
      <q-splitter v-model="splitterModel" style="height: 320px">
        <template #before>
          <div class="q-pa-md">
            <div class="text-subtitle2 q-mb-sm">Quasar Runtime</div>
            <pre class="text-caption overflow-auto">{{ quasarSummary }}</pre>
          </div>
        </template>
        <template #after>
          <div class="q-pa-md">
            <div class="text-subtitle2 q-mb-sm">Client Config</div>
            <pre class="text-caption overflow-auto">{{ clientConfig }}</pre>
          </div>
        </template>
      </q-splitter>
    </q-card>
  </q-no-ssr>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { computed, ref } from "vue";
import { useQuasar } from "quasar";
import { useWaelioConfig } from "src/composables/useWaelioConfig";
import { useLocale } from "src/composables/useLocale";

const $q = useQuasar();
const { config } = useWaelioConfig();
const { activeLocale } = useLocale();

const splitterModel = ref(40);
const debugEnabled = computed(() => Boolean(config.get("debug", false)));
const clientConfig = computed(() => config.get("client", {}));
const quasarSummary = computed(() => ({
  version: $q.version,
  dark: $q.dark.isActive,
  darkMode: $q.dark.mode,
  lang: $q.lang.isoName,
  screen: {
    name: $q.screen.name,
    width: $q.screen.width,
    height: $q.screen.height,
  },
}));
</script>
