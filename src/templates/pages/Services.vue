<template>
  <q-page padding class="q-mx-auto" style="max-width: 1080px">
    <h1 class="text-h3 text-center text-weight-bold q-mt-md q-mb-lg">
      {{ $t("general.Services") }}
    </h1>

    <div class="row q-col-gutter-md">
      <div
        v-for="service in services"
        :key="service.name"
        class="col-12 col-sm-6 col-md-4"
      >
        <ServiceComponent :service="service" />
      </div>
    </div>
  </q-page>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import ServiceComponent from "components/ServiceComponent.vue";
import { useServices } from "src/composables/useServices";
import { usePageMeta } from "src/composables/usePageMeta";

const { t } = useI18n();
const { services } = useServices();

usePageMeta(
  computed(() => ({
    title: t("navigation.ServicesPageTitle"),
  })),
);
</script>
