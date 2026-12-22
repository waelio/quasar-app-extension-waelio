<template>
  <q-page padding class="q-mx-auto" style="max-width: 820px" id="privacy_page">
    <h1 class="text-h3 text-weight-bold q-mt-md q-mb-lg">
      {{ $t("navigation.PrivacyPageTitle") }}
    </h1>

    <p class="text-justify">{{ $t("privacy.p1", includedTranslations) }}</p>
    <p class="text-justify">
      {{ $t("privacy.p2", includedTranslations) }}
      <q-btn
        flat
        dense
        no-caps
        color="primary"
        :label="$t('privacy.here', includedTranslations)"
        @click="contactByEmail"
      />
    </p>
    <p class="text-justify">{{ $t("privacy.p3", includedTranslations) }}</p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("privacy.consent", includedTranslations) }}
    </h2>
    <p class="text-justify">
      {{ $t("privacy.p4", includedTranslations) }}
      <router-link to="/terms" class="text-primary q-ml-xs">
        {{ $t("navigation.TermsPageTitle") }}
      </router-link>
    </p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("privacy.collect", includedTranslations) }}
    </h2>
    <p class="text-justify">{{ $t("privacy.p5", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("privacy.p6", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("privacy.p7", includedTranslations) }}</p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("privacy.how", includedTranslations) }}
    </h2>
    <p class="text-justify">{{ $t("privacy.p8", includedTranslations) }}</p>
    <ul>
      <li v-for="item in usageItems" :key="item">
        {{ $t(item, includedTranslations) }}
      </li>
    </ul>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("privacy.log", includedTranslations) }}
    </h2>
    <p class="text-justify">{{ $t("privacy.p10", includedTranslations) }}</p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("privacy.Advertising", includedTranslations) }}
    </h2>
    <p class="text-justify">{{ $t("privacy.p11", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("privacy.p12", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("privacy.p13", includedTranslations) }}</p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("privacy.third", includedTranslations) }}
    </h2>
    <p class="text-justify">{{ $t("privacy.p14", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("privacy.p15", includedTranslations) }}</p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("privacy.ccpa", includedTranslations) }}
    </h2>
    <p v-for="key in ccpaItems" :key="key" class="text-justify">
      {{ $t(key, includedTranslations) }}
    </p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("privacy.gdpr", includedTranslations) }}
    </h2>
    <p v-for="key in gdprItems" :key="key" class="text-justify">
      {{ $t(key, includedTranslations) }}
    </p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("privacy.children", includedTranslations) }}
    </h2>
    <p class="text-justify">{{ $t("privacy.p29", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("privacy.p30", includedTranslations) }}</p>
  </q-page>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { openURL } from "quasar";
import { useWaelioConfig } from "src/composables/useWaelioConfig";
import { usePageMeta } from "src/composables/usePageMeta";

const { t } = useI18n();
const { businessEmail, businessDomain, includedTranslations } =
  useWaelioConfig();

usePageMeta(
  computed(() => ({
    title: t("navigation.PrivacyPageTitle"),
  })),
);

const usageItems = [
  "privacy.p8ul1",
  "privacy.p8ul2",
  "privacy.p8ul3",
  "privacy.p8ul4",
  "privacy.p8ul5",
  "privacy.p8ul6",
  "privacy.p8ul7",
];

const ccpaItems = [
  "privacy.p16",
  "privacy.p17",
  "privacy.p18",
  "privacy.p19",
  "privacy.p20",
];

const gdprItems = [
  "privacy.p21",
  "privacy.p22",
  "privacy.p23",
  "privacy.p24",
  "privacy.p25",
  "privacy.p26",
  "privacy.p27",
  "privacy.p28",
];

function contactByEmail() {
  openURL(
    `mailto:${businessEmail.value}?subject=${encodeURIComponent(`Inquiry from ${businessDomain.value}`)}`,
  );
}
</script>
