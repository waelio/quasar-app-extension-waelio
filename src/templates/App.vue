<template>
  <router-view />
  <DeBugger />
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { onMounted } from "vue";
import DeBugger from "@/components/DeBugger.vue";
import { useLocale } from "@/composables/useLocale";
import { useThemeMode } from "@/composables/useThemeMode";
import { usePageMeta } from "@/composables/usePageMeta";

const { initLocale } = useLocale();
const { initThemeMode } = useThemeMode();

usePageMeta();

onMounted(() => {
  initThemeMode();
  void initLocale();
});
</script>

<style>
body.ar,
body.he {
  direction: rtl;
}
</style>
