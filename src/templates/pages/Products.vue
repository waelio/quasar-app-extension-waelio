<template>
  <q-page padding class="q-mx-auto" style="max-width: 1080px">
    <h1 class="text-h3 text-center text-weight-bold q-mt-md q-mb-lg">
      {{ $t("navigation.ProductsPageTitle") }}
    </h1>

    <div class="row q-col-gutter-md">
      <div
        v-for="product in products"
        :key="product.id"
        class="col-12 col-sm-6"
      >
        <ProductComponent :product="product" />
      </div>
    </div>
  </q-page>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import ProductComponent from "components/ProductComponent.vue";
import { useServices } from "src/composables/useServices";
import { usePageMeta } from "src/composables/usePageMeta";

const { t } = useI18n();
const { products } = useServices();

usePageMeta(
  computed(() => ({
    title: t("navigation.ProductsPageTitle"),
  })),
);
</script>
