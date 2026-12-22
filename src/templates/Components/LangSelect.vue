<template>
  <q-select
    ref="selectRef"
    :model-value="activeLocale"
    :options="languageOptions"
    :label="dense ? undefined : $t('general.languages')"
    :dense="dense"
    :dark="dark"
    behavior="menu"
    borderless
    emit-value
    map-options
    option-label="label"
    option-value="value"
    options-dense
    style="min-width: 130px"
    @update:model-value="onSelectLocale"
  />
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { computed, ref } from "vue";
import { useLocale } from "src/composables/useLocale";

<% if (isTypeScript) { %>
withDefaults(
  defineProps<{
    dense?: boolean;
    dark?: boolean;
  }>(),
  {
    dense: false,
    dark: false,
  },
);

const selectRef = ref<{ showPopup?: () => void } | null>(null);
<% } else { %>
defineProps({
  dense: { type: Boolean, default: false },
  dark: { type: Boolean, default: false },
});

const selectRef = ref(null);
<% } %>

const { languages, activeLocale, setLocale } = useLocale();

const languageOptions = computed(() =>
  languages.map((lang) => ({
    label: `${lang.flag} ${lang.nativeName}`,
    value: lang.isoName,
  })),
);

function onSelectLocale(value<%= isTypeScript ? ': string' : '' %>) {
  void setLocale(value);
}

function showPopup() {
  selectRef.value?.showPopup?.();
}

defineExpose({ showPopup });
</script>
