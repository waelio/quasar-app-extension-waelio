<template>
  <div class="fullscreen bg-primary text-white text-center q-pa-md flex flex-center">
    <div>
      <div style="font-size: 24vh; line-height: 1">404</div>

      <div class="text-h4 q-mt-md" style="opacity: 0.7">
        Oops. Nothing here...
      </div>

      <q-btn
        class="q-mt-xl"
        color="white"
        text-color="primary"
        unelevated
        to="/"
        label="Go Home"
        no-caps
      />
    </div>
  </div>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { usePageMeta } from "src/composables/usePageMeta";

usePageMeta({ title: "404" });
</script>
