# Changelog

All notable changes to `quasar-app-extension-waelio` are documented here.

## [2.0.0] - 2026-12-22

> Versioned `2.0.0` to align with **Quasar v2**.

### Breaking Changes
- Targets **Quasar v2 (`^2.24.0`)** and **`@quasar/app-vite` v3 (`^3.0.0`)** with native ESM (`"type": "module"`).
- Drops Quasar v1, Vue 2, Vuex 3, Webpack (`quasar.conf.js`), and legacy Options API mixins (compatible with `@quasar/app-vite` v3's `vueOptionsAPI: false` default).
- Requires **Node.js ≥ 20** and **npm ≥ 10**.

### Added
- Interactive `@clack/prompts` setup (`src/prompts.js`) with non-interactive CI fallback, starter language selection (TypeScript / JavaScript), **Full Starter Site** vs **Core Runtime Only** mode, and opt-in `@waelio` ecosystem modules.
- First-class `@waelio` browser ecosystem integrations:
  - `@waelio/utils` (`^4.1.7`) — `uStore` storage facade (`local`, `session`, `cookie`, `memory`, `signal`) and Quasar-wired `@waelio/utils/note` notifications, dialogs, and loaders.
  - `@waelio/realdb` (`^0.1.0`) — local-first reactive database with `src/boot/realdb.*`, `useRealDBCollection()`, and a live local-first notes demo on the home page.
  - `@waelio/sockets` (`^1.0.0`) — typed WebSocket client composable `useWaelioSocket()` with auto-reconnect and heartbeat.
  - `@waelio/sync` (`^2.0.2`) — Cloudflare Workers edge sync client `src/boot/sync.*` and `useWaelioSync()`.
- Modern Vue 3 `<script setup>` components, layout, pages, and composables (`useWaelioConfig`, `useLocale`, `useThemeMode`, `useNavigation`, `useServices`, `usePageMeta`).
- Automated test suite (`npm test` via `node:test`) and GitHub Actions CI workflow.

### Fixed
- Stopped overwriting the host app's `quasar.config.*`; boot files, Quasar framework plugins, and extras are now registered cleanly and idempotently via `api.extendQuasarConf()`.
- Replaced CommonJS `require()` and `process.env` in templates with ES imports and `import.meta.env`.
- Fixed `vue-i18n` v11 setup (`createI18n({ legacy: false })`), Quasar v2 `'en-US'` language packs, RTL document direction, and broken `{<router-link>}` interpolation strings in all 4 locales.
- Removed all remaining references to `waelio-utils`, `emailjs-com`, `lodash`, `Vuex`, `$listeners`, and `$vault`.
- Replaced `@waelio/messaging` (Node.js server package) with browser-safe `@waelio/sockets` in frontend dependencies.

## [0.2.1] - 2026-06-07
- Initial modernization pass toward Vue 3 boot files and `@waelio` packages.
