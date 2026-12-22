<template>
  <q-layout view="hHh LpR fFf" id="main-layout">
    <q-header
      elevated
      :class="$q.dark.isActive ? 'bg-dark text-white' : 'bg-primary text-white'"
    >
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="leftDrawerOpen = !leftDrawerOpen"
        />

        <q-toolbar-title class="cursor-pointer" @click="goHome">
          {{ siteTitle }}
          <q-tooltip>{{ siteTitle }}</q-tooltip>
        </q-toolbar-title>

        <q-space />

        <q-tabs
          v-if="$q.screen.gt.sm"
          inline-label
          dense
          shrink
          narrow-indicator
          class="q-mr-md"
        >
          <q-route-tab
            v-for="link in mainLinks"
            :key="link.link"
            :to="link.link"
            :icon="link.icon"
            :label="$t(link.title)"
            exact
          />
        </q-tabs>

        <div class="q-gutter-xs row items-center no-wrap">
          <LangSelect dense dark />

          <q-btn
            flat
            dense
            round
            :icon="$q.fullscreen.isActive ? 'fullscreen_exit' : 'fullscreen'"
            aria-label="Toggle Fullscreen"
            @click="$q.fullscreen.toggle()"
          />

          <q-btn
            flat
            dense
            round
            :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
            :aria-label="$t('general.lightMode')"
            @click="toggleDark()"
          >
            <q-tooltip>{{ $t("general.lightMode") }}</q-tooltip>
          </q-btn>
        </div>
      </q-toolbar>
    </q-header>

    <NavigationDrawer v-model="leftDrawerOpen" />

    <q-page-container>
      <router-view />

      <q-page-scroller
        position="bottom-right"
        :scroll-offset="150"
        :offset="[18, 18]"
      >
        <q-btn fab icon="keyboard_arrow_up" color="accent" aria-label="Scroll to top" />
      </q-page-scroller>
    </q-page-container>

    <q-footer
      bordered
      :class="$q.dark.isActive ? 'bg-dark text-grey-3' : 'bg-primary text-white'"
    >
      <q-toolbar class="q-px-md">
        <div class="text-caption">
          © {{ currentYear }} {{ siteTitle }}
        </div>
        <q-space />
        <div class="row q-gutter-xs">
          <q-btn
            v-for="link in footerLinks"
            :key="link.link"
            flat
            dense
            no-caps
            size="sm"
            :to="link.link"
            :icon="link.icon"
            :label="$q.screen.gt.xs ? $t(link.title) : undefined"
          >
            <q-tooltip>{{ $t(link.title) }}</q-tooltip>
          </q-btn>
        </div>
      </q-toolbar>
    </q-footer>
  </q-layout>
</template>

<script setup<%= isTypeScript ? ' lang="ts"' : '' %>>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { useQuasar } from "quasar";
import NavigationDrawer from "components/NavigationDrawer.vue";
import LangSelect from "components/LangSelect.vue";
import { useNavigation } from "src/composables/useNavigation";
import { useThemeMode } from "src/composables/useThemeMode";
import { useWaelioConfig } from "src/composables/useWaelioConfig";

const $q = useQuasar();
const router = useRouter();
const { t } = useI18n();
const { mainLinks, footerLinks } = useNavigation();
const { toggleDark } = useThemeMode();
const { businessName } = useWaelioConfig();

const leftDrawerOpen = ref(false);
const currentYear = new Date().getFullYear();

const siteTitle = computed(() =>
  t("general.SiteTitle", { name: businessName.value }),
);

function goHome() {
  void router.push("/");
}
</script>
