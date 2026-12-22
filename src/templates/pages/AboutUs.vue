<template>
  <q-page padding class="q-mx-auto" style="max-width: 820px">
    <h1 class="text-h3 text-center text-weight-bold q-mt-md q-mb-lg">
      {{ $t("navigation.AboutPageTitle") }}
    </h1>

    <q-card flat bordered>
      <q-card-section>
        <p class="text-body1 text-justify q-mb-none">
          {{ $t("about.para1", includedTranslations) }}
        </p>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useWaelioConfig } from "src/composables/useWaelioConfig";
import { usePageMeta } from "src/composables/usePageMeta";

const { t } = useI18n();
const { includedTranslations } = useWaelioConfig();

usePageMeta(
  computed(() => ({
    title: t("navigation.AboutPageTitle"),
  })),
);
</script>
