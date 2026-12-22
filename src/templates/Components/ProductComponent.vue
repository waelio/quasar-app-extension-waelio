<template>
  <q-card v-if="product" flat bordered class="full-height column">
    <q-img
      :src="product.image || 'https://cdn.quasar.dev/img/parallax1.jpg'"
      :ratio="16 / 9"
    />
    <q-card-section class="col">
      <div class="row items-center justify-between q-mb-xs">
        <div class="text-h6">{{ product.name || "Untitled" }}</div>
        <q-badge v-if="product.badge" color="primary" :label="product.badge" />
      </div>
      <div class="text-body2 text-grey-7">
        {{ product.details || "—" }}
      </div>
    </q-card-section>
    <q-separator />
    <q-card-actions align="between" class="q-px-md">
      <span class="text-subtitle2 text-primary">{{ product.price || "" }}</span>
      <q-btn flat dense color="primary" to="/contact" label="Inquire" no-caps />
    </q-card-actions>
  </q-card>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
<% if (isTypeScript) { %>
import type { ProductItem } from "src/composables/useServices";

defineProps<{
  product: ProductItem;
}>();
<% } else { %>
defineProps({
  product: { type: Object, required: true },
});
<% } %>
</script>
