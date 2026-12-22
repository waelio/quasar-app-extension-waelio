<template>
  <q-page padding class="q-mx-auto" style="max-width: 1080px">
    <section class="text-center q-py-xl">
      <div class="q-gutter-xs q-mb-md">
        <q-chip color="primary" text-color="white" icon="bolt" dense>
          Quasar v2 + Vue 3
        </q-chip>
        <q-chip color="secondary" text-color="white" icon="storage" dense>
          @waelio/utils
        </q-chip>
<% if (hasRealDB) { %>
        <q-chip color="accent" text-color="white" icon="database" dense>
          @waelio/realdb
        </q-chip>
<% } %>
<% if (hasSockets) { %>
        <q-chip color="info" text-color="white" icon="hub" dense>
          @waelio/sockets
        </q-chip>
<% } %>
<% if (hasSync) { %>
        <q-chip color="positive" text-color="white" icon="cloud_sync" dense>
          @waelio/sync
        </q-chip>
<% } %>
      </div>

      <h1 class="text-h3 text-weight-bold q-my-sm">
        {{ businessName }}
      </h1>
      <p class="text-subtitle1 text-grey-7 q-mx-auto" style="max-width: 640px">
        {{ businessDescription }}
      </p>

      <div class="row justify-center q-gutter-sm q-mt-lg">
        <q-btn
          color="primary"
          unelevated
          no-caps
          icon="category"
          :label="$t('navigation.ServicesPageTitle')"
          to="/services"
        />
        <q-btn
          outline
          color="primary"
          no-caps
          icon="settings"
          :label="$t('navigation.SettingsPageTitle')"
          to="/settings"
        />
        <q-btn
          flat
          color="primary"
          no-caps
          icon="notifications"
          label="Test @waelio/utils Note"
          @click="triggerDemoNote"
        />
      </div>
    </section>
<% if (hasRealDB) { %>

    <q-separator class="q-my-md" />

    <section class="q-py-md">
      <q-card flat bordered>
        <q-card-section class="row items-center justify-between">
          <div>
            <div class="text-h6">Local-First Notes (@waelio/realdb)</div>
            <div class="text-caption text-grey-7">
              Persisted reactively in your browser with zero backend required.
            </div>
          </div>
          <q-badge color="accent" :label="`${notes.length} saved`" />
        </q-card-section>

        <q-card-section class="q-pt-none">
          <q-form class="row q-col-gutter-sm items-center" @submit.prevent="addNote">
            <div class="col">
              <q-input
                v-model="draftNote"
                dense
                outlined
                placeholder="Write a local-first note..."
              />
            </div>
            <div class="col-auto">
              <q-btn
                type="submit"
                color="primary"
                unelevated
                no-caps
                icon="add"
                label="Add"
                :disable="!draftNote.trim()"
              />
            </div>
          </q-form>

          <q-list v-if="notes.length" bordered separator class="rounded-borders q-mt-md">
            <q-item v-for="item in notes" :key="item.id">
              <q-item-section side>
                <q-checkbox
                  :model-value="Boolean(item.done)"
                  @update:model-value="toggleNote(item.id, Boolean(item.done))"
                />
              </q-item-section>
              <q-item-section>
                <q-item-label :class="{ 'text-strike text-grey': item.done }">
                  {{ item.text }}
                </q-item-label>
              </q-item-section>
              <q-item-section side>
                <q-btn
                  flat
                  dense
                  round
                  icon="delete"
                  color="negative"
                  aria-label="Delete note"
                  @click="removeNote(item.id)"
                />
              </q-item-section>
            </q-item>
          </q-list>
        </q-card-section>
      </q-card>
    </section>
<% } %>
  </q-page>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { computed<% if (hasRealDB) { %>, ref<% } %> } from "vue";
import { useI18n } from "vue-i18n";
import { useWaelioConfig } from "src/composables/useWaelioConfig";
import { usePageMeta } from "src/composables/usePageMeta";
<% if (hasRealDB) { %>
import { useRealDBCollection } from "src/composables/useRealDB";
<% } %>

const { t } = useI18n();
const { businessName, businessDescription, note } = useWaelioConfig();

usePageMeta(
  computed(() => ({
    title: t("navigation.HomePageTitle"),
  })),
);

function triggerDemoNote() {
  note.success(`${businessName.value} is powered by @waelio/utils!`);
}
<% if (hasRealDB) { %>

<% if (isTypeScript) { %>
interface QuickNote extends Record<string, unknown> {
  text: string;
  done: boolean;
}

const { items: notes, insert, update, remove } =
  useRealDBCollection<QuickNote>("notes");
<% } else { %>
const { items: notes, insert, update, remove } = useRealDBCollection("notes");
<% } %>

const draftNote = ref("");

async function addNote() {
  const text = draftNote.value.trim();
  if (!text) return;
  await insert({ text, done: false });
  draftNote.value = "";
}

async function toggleNote(id<%= isTypeScript ? ': string' : '' %>, done<%= isTypeScript ? ': boolean' : '' %>) {
  await update(id, { done: !done });
}

async function removeNote(id<%= isTypeScript ? ': string' : '' %>) {
  await remove(id);
}
<% } %>
</script>
