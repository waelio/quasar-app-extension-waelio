<template>
  <q-page padding class="q-mx-auto" style="max-width: 820px" id="terms_page">
    <h1 class="text-h3 text-weight-bold q-mt-md q-mb-lg">
      {{ $t("navigation.TermsPageTitle") }}
    </h1>

    <p class="text-justify">{{ $t("terms.caption", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("terms.para1", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("terms.para2", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("terms.para3", includedTranslations) }}</p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("terms.Cookies") }}
    </h2>
    <p class="text-justify">{{ $t("terms.para4", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("terms.para5", includedTranslations) }}</p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("terms.Licence") }}
    </h2>
    <p class="text-justify">{{ $t("terms.para6", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("terms.para7", includedTranslations) }}</p>
    <ul>
      <li v-for="key in licenseItems" :key="key">
        {{ $t(key, includedTranslations) }}
      </li>
    </ul>

    <p class="text-justify">{{ $t("terms.para8", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("terms.para9", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("terms.para10", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("terms.para11", includedTranslations) }}</p>
    <ul>
      <li v-for="key in commentItems" :key="key">
        {{ $t(key, includedTranslations) }}
      </li>
    </ul>
    <p class="text-justify">{{ $t("terms.para12", includedTranslations) }}</p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("terms.para13") }}
    </h2>
    <p class="text-justify">{{ $t("terms.para14", includedTranslations) }}</p>
    <ul>
      <li v-for="key in linkGroupOne" :key="key">
        {{ $t(key, includedTranslations) }}
      </li>
    </ul>
    <p class="text-justify">{{ $t("terms.para15", includedTranslations) }}</p>
    <ul>
      <li v-for="key in linkGroupTwo" :key="key">
        {{ $t(key, includedTranslations) }}
      </li>
    </ul>
    <p class="text-justify">{{ $t("terms.para16", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("terms.para17", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("terms.para18", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("terms.para19", includedTranslations) }}</p>
    <ul>
      <li v-for="key in linkGroupThree" :key="key">
        {{ $t(key, includedTranslations) }}
      </li>
    </ul>
    <p class="text-justify">{{ $t("terms.para20", includedTranslations) }}</p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("terms.iFrames") }}
    </h2>
    <p class="text-justify">{{ $t("terms.para21", includedTranslations) }}</p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("terms.Liability") }}
    </h2>
    <p class="text-justify">{{ $t("terms.para22", includedTranslations) }}</p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("terms.Reservation") }}
    </h2>
    <p class="text-justify">{{ $t("terms.para23", includedTranslations) }}</p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("terms.Removal") }}
    </h2>
    <p class="text-justify">{{ $t("terms.para24", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("terms.para25", includedTranslations) }}</p>

    <h2 class="text-h5 text-weight-medium q-mt-lg">
      {{ $t("terms.Disclaimer") }}
    </h2>
    <p class="text-justify">{{ $t("terms.para26", includedTranslations) }}</p>
    <ul>
      <li v-for="key in disclaimerItems" :key="key">
        {{ $t(key, includedTranslations) }}
      </li>
    </ul>
    <p class="text-justify">{{ $t("terms.para27", includedTranslations) }}</p>
    <p class="text-justify">{{ $t("terms.para28", includedTranslations) }}</p>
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
    title: t("navigation.TermsPageTitle"),
  })),
);

const licenseItems = ["terms.li1", "terms.li2", "terms.li3", "terms.li4"];
const commentItems = ["terms.li5", "terms.li6", "terms.li7", "terms.li8"];
const linkGroupOne = [
  "terms.li9",
  "terms.li10",
  "terms.li11",
  "terms.li12",
  "terms.li13",
];
const linkGroupTwo = [
  "terms.li14",
  "terms.li15",
  "terms.li16",
  "terms.li17",
  "terms.li18",
  "terms.li19",
  "terms.li20",
];
const linkGroupThree = ["terms.li21", "terms.li22", "terms.li23"];
const disclaimerItems = [
  "terms.li24",
  "terms.li25",
  "terms.li26",
  "terms.li27",
];
</script>
