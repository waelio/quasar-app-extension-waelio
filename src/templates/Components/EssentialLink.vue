<template>
  <template v-if="!disabled">
    <q-item clickable :to="link" exact>
      <q-item-section v-if="icon" avatar>
        <q-icon :name="icon" />
      </q-item-section>
      <q-item-section>
        <q-item-label>{{ $t(title) }}</q-item-label>
        <q-item-label v-if="caption" caption class="ellipsis">
          {{ $t(caption) }}
        </q-item-label>
      </q-item-section>
      <q-tooltip :delay="550">{{ $t(title) }}</q-tooltip>
    </q-item>
    <q-separator v-if="separator" />
  </template>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
<% if (isTypeScript) { %>
export interface EssentialLinkProps {
  title: string;
  caption?: string;
  link?: string;
  icon?: string;
  separator?: boolean;
  disabled?: boolean;
}

withDefaults(defineProps<EssentialLinkProps>(), {
  caption: "",
  link: "/",
  icon: "",
  separator: false,
  disabled: false,
});
<% } else { %>
defineProps({
  title: { type: String, required: true },
  caption: { type: String, default: "" },
  link: { type: String, default: "/" },
  icon: { type: String, default: "" },
  separator: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
});
<% } %>
</script>
