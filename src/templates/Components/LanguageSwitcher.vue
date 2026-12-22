<template>
  <q-item>
    <q-item-section avatar class="cursor-pointer" @click="openSelector">
      <q-icon name="language" />
    </q-item-section>
    <q-item-section>
      <LangSelect ref="langSelectRef" />
    </q-item-section>
  </q-item>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { ref } from "vue";
import LangSelect from "@/components/LangSelect.vue";

const langSelectRef = ref<%= isTypeScript ? '<InstanceType<typeof LangSelect> | null>' : '' %>(null);

function openSelector() {
  langSelectRef.value?.showPopup?.();
}
</script>
