<template>
  <q-drawer
    v-model="drawerOpen"
    bordered
    :width="240"
    :side="side"
  >
    <q-scroll-area class="fit">
      <q-list padding>
        <q-item-label header>
          {{ $t("general.navigationLinks") }}
        </q-item-label>

        <EssentialLink
          v-for="link in mainLinks"
          :key="link.link"
          v-bind="link"
        />

        <q-separator spaced />

        <EssentialLink
          v-for="link in footerLinks"
          :key="link.link"
          v-bind="link"
        />

        <q-separator spaced />

        <LanguageSwitcher />
      </q-list>
    </q-scroll-area>
  </q-drawer>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { computed } from "vue";
import EssentialLink from "@/components/EssentialLink.vue";
import LanguageSwitcher from "@/components/LanguageSwitcher.vue";
import { useNavigation } from "@/composables/useNavigation";

<% if (isTypeScript) { %>
const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
    side?: "left" | "right";
  }>(),
  {
    modelValue: false,
    side: "left",
  },
);

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void;
}>();
<% } else { %>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  side: { type: String, default: "left" },
});

const emit = defineEmits(["update:modelValue"]);
<% } %>

const { mainLinks, footerLinks } = useNavigation();

const drawerOpen = computed({
  get: () => props.modelValue,
  set: (value<%= isTypeScript ? ': boolean' : '' %>) => emit("update:modelValue", value),
});
</script>
