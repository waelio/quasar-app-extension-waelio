<template>
  <router-view />
  <DeBugger />
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { onMounted } from "vue";
import DeBugger from "components/DeBugger.vue";
import { useLocale } from "src/composables/useLocale";
import { useThemeMode } from "src/composables/useThemeMode";
import { usePageMeta } from "src/composables/usePageMeta";

const { initLocale } = useLocale();
const { initThemeMode } = useThemeMode();

usePageMeta();

onMounted(() => {
  initThemeMode();
  void initLocale();
});
</script>

<style lang="scss">
body.ar,
body.he {
  direction: rtl;
}
</style>
