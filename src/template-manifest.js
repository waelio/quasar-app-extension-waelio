export const DEFAULT_TEMPLATE_VARIANT = "ts";
export const DEFAULT_STARTER_MODE = "full";
export const DEFAULT_MODULES = ["realdb"];

export const QUASAR_COMPATIBILITY = {
  quasar: "^2.24.0",
  "@quasar/app-vite": "^3.0.0",
};

export const REQUIRED_QUASAR_PLUGINS = [
  "Notify",
  "Loading",
  "LoadingBar",
  "Dialog",
  "Meta",
  "Cookies",
  "LocalStorage",
  "SessionStorage",
  "AppFullscreen",
];

export const REQUIRED_QUASAR_EXTRAS = ["roboto-font", "material-icons"];

export const CORE_DEPENDENCIES = {
  "@waelio/utils": "^4.1.7",
  axios: "^1.7.0",
};

export const FULL_STARTER_DEPENDENCIES = {
  "vue-i18n": "^11.0.0",
};

export const ECOSYSTEM_MODULES = {
  realdb: {
    id: "realdb",
    label: "@waelio/realdb",
    hint: "Local-first reactive database (browser, Node & edge, zero deps)",
    packageName: "@waelio/realdb",
    version: "^0.1.0",
    boot: { path: "realdb", server: false },
    files: {
      ts: [
        { source: "./templates-ts/boot/realdb.ts", target: "src/boot/realdb.ts" },
        {
          source: "./templates-ts/composables/useRealDB.ts",
          target: "src/composables/useRealDB.ts",
        },
      ],
      js: [
        { source: "./templates/boot/realdb.js", target: "src/boot/realdb.js" },
        {
          source: "./templates/composables/useRealDB.js",
          target: "src/composables/useRealDB.js",
        },
      ],
    },
  },
  sockets: {
    id: "sockets",
    label: "@waelio/sockets",
    hint: "Typed WebSocket client with auto-reconnect, heartbeat & event routing",
    packageName: "@waelio/sockets",
    version: "^1.0.0",
    boot: null,
    files: {
      ts: [
        {
          source: "./templates-ts/composables/useWaelioSocket.ts",
          target: "src/composables/useWaelioSocket.ts",
        },
      ],
      js: [
        {
          source: "./templates/composables/useWaelioSocket.js",
          target: "src/composables/useWaelioSocket.js",
        },
      ],
    },
  },
  sync: {
    id: "sync",
    label: "@waelio/sync",
    hint: "Edge-first Cloudflare Workers sync client SDK",
    packageName: "@waelio/sync",
    version: "^2.0.2",
    boot: { path: "sync", server: false },
    files: {
      ts: [
        { source: "./templates-ts/boot/sync.ts", target: "src/boot/sync.ts" },
        {
          source: "./templates-ts/composables/useWaelioSync.ts",
          target: "src/composables/useWaelioSync.ts",
        },
      ],
      js: [
        { source: "./templates/boot/sync.js", target: "src/boot/sync.js" },
        {
          source: "./templates/composables/useWaelioSync.js",
          target: "src/composables/useWaelioSync.js",
        },
      ],
    },
  },
};

const CORE_FILES = {
  ts: [
    { source: "./templates/config/client.js", target: "config/client.js" },
    { source: "./templates/config/dev.js", target: "config/dev.js" },
    { source: "./templates/config/prod.js", target: "config/prod.js" },
    { source: "./templates/config/server.js", target: "config/server.js" },
    {
      source: "./templates-ts/utils/waelioConfig.ts",
      target: "src/utils/waelioConfig.ts",
    },
    { source: "./templates-ts/boot/axios.ts", target: "src/boot/axios.ts" },
    {
      source: "./templates-ts/boot/init-waelio.ts",
      target: "src/boot/init-waelio.ts",
    },
    {
      source: "./templates-ts/composables/useWaelioConfig.ts",
      target: "src/composables/useWaelioConfig.ts",
    },
    {
      source: "./templates-ts/composables/useThemeMode.ts",
      target: "src/composables/useThemeMode.ts",
    },
    {
      source: "./templates-ts/composables/usePageMeta.ts",
      target: "src/composables/usePageMeta.ts",
    },
  ],
  js: [
    { source: "./templates/config/client.js", target: "config/client.js" },
    { source: "./templates/config/dev.js", target: "config/dev.js" },
    { source: "./templates/config/prod.js", target: "config/prod.js" },
    { source: "./templates/config/server.js", target: "config/server.js" },
    {
      source: "./templates/utils/waelioConfig.js",
      target: "src/utils/waelioConfig.js",
    },
    { source: "./templates/boot/axios.js", target: "src/boot/axios.js" },
    {
      source: "./templates/boot/init-waelio.js",
      target: "src/boot/init-waelio.js",
    },
    {
      source: "./templates/composables/useWaelioConfig.js",
      target: "src/composables/useWaelioConfig.js",
    },
    {
      source: "./templates/composables/useThemeMode.js",
      target: "src/composables/useThemeMode.js",
    },
    {
      source: "./templates/composables/usePageMeta.js",
      target: "src/composables/usePageMeta.js",
    },
  ],
};

const FULL_SHARED_FILES = [
  {
    source: "./templates/i18n/messages/enUs.js",
    target: "src/i18n/messages/enUs.js",
  },
  {
    source: "./templates/i18n/messages/ar.js",
    target: "src/i18n/messages/ar.js",
  },
  {
    source: "./templates/i18n/messages/he.js",
    target: "src/i18n/messages/he.js",
  },
  {
    source: "./templates/i18n/messages/ru.js",
    target: "src/i18n/messages/ru.js",
  },
  { source: "./templates/App.vue", target: "src/App.vue" },
  {
    source: "./templates/layouts/MainLayout.vue",
    target: "src/layouts/MainLayout.vue",
  },
  {
    source: "./templates/Components/DeBugger.vue",
    target: "src/components/DeBugger.vue",
  },
  {
    source: "./templates/Components/EssentialLink.vue",
    target: "src/components/EssentialLink.vue",
  },
  {
    source: "./templates/Components/LangSelect.vue",
    target: "src/components/LangSelect.vue",
  },
  {
    source: "./templates/Components/LanguageSwitcher.vue",
    target: "src/components/LanguageSwitcher.vue",
  },
  {
    source: "./templates/Components/NavigationDrawer.vue",
    target: "src/components/NavigationDrawer.vue",
  },
  {
    source: "./templates/Components/ProductComponent.vue",
    target: "src/components/ProductComponent.vue",
  },
  {
    source: "./templates/Components/ServiceComponent.vue",
    target: "src/components/ServiceComponent.vue",
  },
  { source: "./templates/pages/Index.vue", target: "src/pages/Index.vue" },
  { source: "./templates/pages/AboutUs.vue", target: "src/pages/AboutUs.vue" },
  {
    source: "./templates/pages/ContactUs.vue",
    target: "src/pages/ContactUs.vue",
  },
  {
    source: "./templates/pages/Products.vue",
    target: "src/pages/Products.vue",
  },
  {
    source: "./templates/pages/Services.vue",
    target: "src/pages/Services.vue",
  },
  {
    source: "./templates/pages/Settings.vue",
    target: "src/pages/Settings.vue",
  },
  { source: "./templates/pages/Privacy.vue", target: "src/pages/Privacy.vue" },
  { source: "./templates/pages/Terms.vue", target: "src/pages/Terms.vue" },
  {
    source: "./templates/pages/Error404.vue",
    target: "src/pages/Error404.vue",
  },
  { source: "./templates/public/robots.txt", target: "public/robots.txt" },
  { source: "./templates/public/sitemap.xml", target: "public/sitemap.xml" },
  {
    source: "./templates/pwa/register-service-worker.js",
    target: "src-pwa/register-service-worker.js",
  },
  {
    source: "./templates/icongenie-Profile.json",
    target: "icongenie-Profile.json",
  },
];

const FULL_VARIANT_FILES = {
  ts: [
    { source: "./templates-ts/i18n/index.ts", target: "src/i18n/index.ts" },
    { source: "./templates-ts/boot/i18n.ts", target: "src/boot/i18n.ts" },
    {
      source: "./templates-ts/composables/useLocale.ts",
      target: "src/composables/useLocale.ts",
    },
    {
      source: "./templates-ts/composables/useNavigation.ts",
      target: "src/composables/useNavigation.ts",
    },
    {
      source: "./templates-ts/composables/useServices.ts",
      target: "src/composables/useServices.ts",
    },
    { source: "./templates-ts/router/routes.ts", target: "src/router/routes.ts" },
  ],
  js: [
    { source: "./templates/i18n/index.js", target: "src/i18n/index.js" },
    { source: "./templates/boot/i18n.js", target: "src/boot/i18n.js" },
    {
      source: "./templates/composables/useLocale.js",
      target: "src/composables/useLocale.js",
    },
    {
      source: "./templates/composables/useNavigation.js",
      target: "src/composables/useNavigation.js",
    },
    {
      source: "./templates/composables/useServices.js",
      target: "src/composables/useServices.js",
    },
    { source: "./templates/router/routes.js", target: "src/router/routes.js" },
  ],
};

export const TEMPLATE_VARIANTS = {
  ts: {
    label: "TypeScript starter",
    hint: "Vue 3 <script setup lang=\"ts\"> with typed composables, boot files & router",
  },
  js: {
    label: "JavaScript starter",
    hint: "Vue 3 <script setup> with clean ESM composables, boot files & router",
  },
};

export const STARTER_MODES = {
  full: {
    label: "Full starter site",
    hint: "Core runtime + layout, 9 pages, 4-language i18n (EN/AR/HE/RU + RTL), SEO & settings",
  },
  core: {
    label: "Core runtime only",
    hint: "Config, @waelio/utils boot, composables & selected @waelio modules (no page overwrites)",
  },
};

const VARIANT_ALIASES = {
  ts: "ts",
  "legacy-ts": "ts",
  typescript: "ts",
  js: "js",
  "legacy-js": "js",
  javascript: "js",
};

export function resolveTemplateVariant(value, hostHasTypescript = false) {
  if (typeof value === "string" && value in VARIANT_ALIASES) {
    return VARIANT_ALIASES[value];
  }

  return hostHasTypescript === true ? "ts" : DEFAULT_TEMPLATE_VARIANT;
}

export function resolveStarterMode(value) {
  return value === "core" ? "core" : DEFAULT_STARTER_MODE;
}

export function resolveModules(values) {
  if (!Array.isArray(values)) {
    return [...DEFAULT_MODULES];
  }

  const seen = new Set();
  const valid = [];

  for (const mod of values) {
    if (typeof mod === "string" && mod in ECOSYSTEM_MODULES && !seen.has(mod)) {
      seen.add(mod);
      valid.push(mod);
    }
  }

  return valid;
}

export function getFilesForConfig({
  variant = DEFAULT_TEMPLATE_VARIANT,
  starterMode = DEFAULT_STARTER_MODE,
  modules = DEFAULT_MODULES,
} = {}) {
  const safeVariant = resolveTemplateVariant(variant);
  const safeMode = resolveStarterMode(starterMode);
  const safeModules = resolveModules(modules);

  const files = [...CORE_FILES[safeVariant]];

  if (safeMode === "full") {
    files.push(...FULL_VARIANT_FILES[safeVariant], ...FULL_SHARED_FILES);
  }

  for (const modId of safeModules) {
    const mod = ECOSYSTEM_MODULES[modId];
    if (mod && mod.files[safeVariant]) {
      files.push(...mod.files[safeVariant]);
    }
  }

  return files;
}

export function getDependenciesForConfig({
  starterMode = DEFAULT_STARTER_MODE,
  modules = DEFAULT_MODULES,
} = {}) {
  const safeMode = resolveStarterMode(starterMode);
  const safeModules = resolveModules(modules);

  const deps = { ...CORE_DEPENDENCIES };

  if (safeMode === "full") {
    Object.assign(deps, FULL_STARTER_DEPENDENCIES);
  }

  for (const modId of safeModules) {
    const mod = ECOSYSTEM_MODULES[modId];
    if (mod) {
      deps[mod.packageName] = mod.version;
    }
  }

  return deps;
}

export function getBootEntriesForConfig({
  starterMode = DEFAULT_STARTER_MODE,
  modules = DEFAULT_MODULES,
} = {}) {
  const safeMode = resolveStarterMode(starterMode);
  const safeModules = resolveModules(modules);

  const entries = [];

  if (safeMode === "full") {
    entries.push("i18n");
  }

  entries.push("axios", { path: "init-waelio", server: false });

  for (const modId of safeModules) {
    const mod = ECOSYSTEM_MODULES[modId];
    if (mod && mod.boot) {
      entries.push(mod.boot);
    }
  }

  return entries;
}
