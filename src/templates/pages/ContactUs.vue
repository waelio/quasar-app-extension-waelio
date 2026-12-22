<template>
  <q-page padding class="q-mx-auto" style="max-width: 720px">
    <h1 class="text-h3 text-center text-weight-bold q-mt-md q-mb-lg">
      {{ $t("contact.title") }}
    </h1>

    <q-card flat bordered>
      <q-card-section class="q-py-md">
        <div class="text-h5 text-center">{{ $t("contact.form.title") }}</div>
        <div class="text-subtitle2 text-center text-grey-7">
          {{ $t("contact.form.caption") }}
        </div>
      </q-card-section>

      <q-separator />

      <q-card-section>
        <q-form
          ref="contactForm"
          class="q-gutter-md"
          @submit.prevent="onSubmit"
          @reset="onReset"
        >
          <q-input
            v-model="fullName"
            name="fullname"
            filled
            :label="$t('contact.form.name.label')"
            :hint="$t('contact.form.name.hint')"
            lazy-rules
            :rules="[
              (val) => Boolean(val && val.trim().length > 0) || $t('contact.form.name.placeholder'),
            ]"
          />

          <q-input
            v-model="email"
            name="email"
            type="email"
            filled
            :label="$t('contact.form.email.label')"
            :hint="$t('contact.form.email.hint')"
            lazy-rules
            :rules="[
              (val) => Boolean(val && val.includes('@')) || $t('contact.form.email.placeholder'),
            ]"
          />

          <q-input
            v-model="message"
            name="message"
            type="textarea"
            filled
            autogrow
            :label="$t('contact.form.message.label')"
            :hint="$t('contact.form.message.hint')"
            lazy-rules
            :rules="[
              (val) => Boolean(val && val.trim().length > 0) || $t('contact.form.message.placeholder'),
            ]"
          />

          <div class="row items-center justify-between">
            <q-toggle
              v-model="accept"
              name="accept"
              :label="$t('contact.form.termslabel')"
            />
            <router-link to="/terms" class="text-primary">
              {{ $t("contact.form.acceptterms") }}
            </router-link>
          </div>

          <div class="row q-gutter-sm">
            <q-btn
              type="submit"
              color="primary"
              unelevated
              no-caps
              :label="$t('contact.form.submit')"
              :disable="!isReadyForm"
            />
            <q-btn
              type="reset"
              color="primary"
              flat
              no-caps
              :label="$t('contact.form.reset')"
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useWaelioConfig } from "src/composables/useWaelioConfig";
import { usePageMeta } from "src/composables/usePageMeta";

const { t } = useI18n();
const { note } = useWaelioConfig();

usePageMeta(
  computed(() => ({
    title: t("navigation.ContactPageTitle"),
  })),
);

const contactForm = ref<%= isTypeScript ? '<{ resetValidation?: () => void } | null>' : '' %>(null);
const fullName = ref("");
const email = ref("");
const message = ref("");
const accept = ref(false);

const isReadyForm = computed(() =>
  Boolean(
    fullName.value.trim() &&
      email.value.trim() &&
      message.value.trim() &&
      accept.value,
  ),
);

function onSubmit() {
  // Replace with your API endpoint call (e.g. `await api.post('/contact', { ... })`)
  note.success("Message received! Thank you for reaching out.");
  onReset();
}

function onReset() {
  fullName.value = "";
  email.value = "";
  message.value = "";
  accept.value = false;
  contactForm.value?.resetValidation?.();
}
</script>
