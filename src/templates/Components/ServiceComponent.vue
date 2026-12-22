<template>
  <q-card v-if="service" flat bordered class="full-height">
    <q-card-section class="row items-center q-gutter-md">
      <q-avatar color="primary" text-color="white" :icon="service.icon || 'star'" />
      <div>
        <div class="text-h6">{{ $t(`services.${service.name}`) }}</div>
        <div class="text-body2 text-grey-7">
          {{ $t(`services.${service.description}`) }}
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
<% if (isTypeScript) { %>
import type { ServiceItem } from "src/composables/useServices";

defineProps<{
  service: ServiceItem;
}>();
<% } else { %>
defineProps({
  service: { type: Object, required: true },
});
<% } %>
</script>
