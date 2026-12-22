# Quasar App Extension Waelio

[![npm version](https://img.shields.io/npm/v/quasar-app-extension-waelio?label=version)](https://www.npmjs.com/package/quasar-app-extension-waelio)
[![weekly downloads](https://img.shields.io/npm/dw/quasar-app-extension-waelio)](https://www.npmjs.com/package/quasar-app-extension-waelio)
[![license](https://img.shields.io/npm/l/quasar-app-extension-waelio)](LICENSE)

A modern **Quasar v2 (`@quasar/app-vite` v3)** App Extension that scaffolds a clean **Vue 3 `<script setup>`** application wired with i18n + RTL, dark/light/auto theming, Quasar `useMeta()` SEO, and modular integrations from the **[@waelio ecosystem](https://waelio.com/packages)**.

> Designed from the ground up for `@quasar/app-vite` v3 (native ESM, `#q-app` wrappers, `import.meta.env`, and `vueOptionsAPI: false`) — without ever overwriting your `quasar.config.*`.

---

## Features

- **Zero config clobbering** — registers boot files, Quasar framework plugins (`Notify`, `Loading`, `LoadingBar`, `Dialog`, `Meta`, `Cookies`, `LocalStorage`, `SessionStorage`, `AppFullscreen`), and extras via `api.extendQuasarConf()` instead of replacing `quasar.config.*`.
- **Two install modes**:
  - **Full starter site** — responsive `MainLayout`, drawer navigation, 9 ready-to-customize pages (`Index`, `Services`, `Products`, `AboutUs`, `ContactUs`, `Settings`, `Privacy`, `Terms`, `Error404`), 4-language i18n (`en-US`, `ar`, `he`, `ru`) with automatic RTL, SEO meta, PWA service worker, and `robots.txt` / `sitemap.xml`.
  - **Core runtime only** — adds only config, boot files, composables, and your selected `@waelio/*` integrations so you can drop it into an existing Quasar app without touching your pages or routes.
- **TypeScript & JavaScript starters** — auto-detects TypeScript in your Quasar project and generates matching `<script setup lang="ts">` or `<script setup>` files.
- **Modular `@waelio` ecosystem wiring** — pick the exact browser-ready packages you want during installation:
  - **[@waelio/utils](https://waelio.com/packages/@waelio%2Futils)** *(core)* — universal `uStore` storage (`local`, `session`, `cookie`, `memory`, `signal`) + Quasar-wired `@waelio/utils/note` notifications, dialogs, and loaders.
  - **[@waelio/realdb](https://waelio.com/packages/@waelio%2Frealdb)** *(opt-in, default on)* — zero-dependency local-first reactive database + `useRealDBCollection()` composable + interactive local-first notes widget.
  - **[@waelio/sockets](https://waelio.com/packages/@waelio%2Fsockets)** *(opt-in)* — typed WebSocket client composable `useWaelioSocket()` with auto-reconnect, heartbeat, and event routing.
  - **[@waelio/sync](https://waelio.com/packages/@waelio%2Fsync)** *(opt-in)* — Cloudflare Workers edge sync client boot file & `useWaelioSync()` composable.

---

## Requirements

- **Quasar**: `^2.24.0`
- **Quasar CLI (Vite)**: `@quasar/app-vite` `^3.0.0`
- **Node.js**: `>= 20.0.0`

---

## Quick Start

Create a fresh Quasar app (or open an existing `@quasar/app-vite` v3 project):

```bash
npm create quasar@latest
cd my-quasar-app
quasar ext add waelio
```

During installation, interactive prompts let you choose:

1. **Starter language** — TypeScript (auto-selected when TS is enabled) or JavaScript
2. **Scaffold mode** — Full starter site or Core runtime only
3. **Optional `@waelio` modules** — `@waelio/realdb`, `@waelio/sockets`, `@waelio/sync`
4. **App / Business name & URL** — pre-populated in `config/client.js`, `public/robots.txt`, and `public/sitemap.xml`

---

## Using the Generated Composables

### App Config, Storage & Quasar Notifications (`@waelio/utils`)

```ts
import { useWaelioConfig } from "src/composables/useWaelioConfig";

const { config, storage, note, businessName } = useWaelioConfig();

storage.set("onboardingDone", true);
note.success(`Welcome to ${businessName.value}!`);
```

### Local-First Reactive Collections (`@waelio/realdb`)

```ts
import { useRealDBCollection } from "src/composables/useRealDB";

interface Task extends Record<string, unknown> {
  title: string;
  done: boolean;
}

const { items, insert, update, remove } = useRealDBCollection<Task>("tasks");
await insert({ title: "Ship v1.0", done: false });
```

### Typed WebSockets (`@waelio/sockets`)

```ts
import { useWaelioSocket } from "src/composables/useWaelioSocket";

const { isConnected, connect, send, on } = useWaelioSocket("wss://example.com/ws", {
  reconnect: true,
  heartbeatInterval: 30_000,
});

on("chat:message", (msg) => console.log(msg));
connect();
```

### Edge Sync (`@waelio/sync`)

Set `VITE_WAELIO_SYNC_URL=https://your-sync-worker.workers.dev` (or `config/client.js` → `sync.baseUrl`):

```ts
import { useWaelioSync } from "src/composables/useWaelioSync";

const { items, refresh, create } = useWaelioSync();
await refresh();
await create({ title: "Note", content: "Synced via Cloudflare Workers" });
```

### Theme Mode, Locale & SEO Meta

```ts
import { useThemeMode } from "src/composables/useThemeMode";
import { useLocale } from "src/composables/useLocale";
import { usePageMeta } from "src/composables/usePageMeta";

const { currentMode, setThemeMode, toggleDark } = useThemeMode();
const { languages, activeLocale, setLocale, isRtl } = useLocale();

usePageMeta({ title: "Dashboard" });
```

---

## Generated Structure

```text
config/
  client.js          # App metadata, theming, API/sync/socket defaults
  dev.js             # Development overrides (debug, storage keys)
  prod.js            # Production overrides
  server.js          # SSR-only server configuration
src/
  boot/
    init-waelio.*    # Wires @waelio/utils uStore + @waelio/utils/note with Quasar
    axios.*          # Pre-configured Axios client with SSR-safe cookie auth
    i18n.*           # vue-i18n v11 (Composition API mode) [Full mode]
    realdb.*         # @waelio/realdb LocalStorage/Memory adapter [Optional]
    sync.*           # @waelio/sync SyncClient [Optional]
  composables/
    useWaelioConfig.*
    useThemeMode.*
    usePageMeta.*
    useLocale.*      # [Full mode]
    useNavigation.*  # [Full mode]
    useServices.*    # [Full mode]
    useRealDB.*      # [Optional]
    useWaelioSocket.*# [Optional]
    useWaelioSync.*  # [Optional]
  components/        # [Full mode]
  i18n/              # [Full mode: en-US, ar, he, ru]
  layouts/           # [Full mode]
  pages/             # [Full mode]
  router/            # [Full mode]
  utils/
    waelioConfig.*
public/              # [Full mode: robots.txt, sitemap.xml]
src-pwa/             # [Full mode: register-service-worker.js]
```

---

## Common Commands

```bash
# Re-run prompts and scaffold
quasar ext invoke waelio

# Remove the extension (preserves your customized app files)
quasar ext remove waelio

# Generate app icons with IconGenie
icongenie g icongenie-Profile.json
```

---

## The `@waelio` Ecosystem

Explore all open-source packages, documentation, and live stats at **[waelio.com/packages](https://waelio.com/packages)**:

| Package | Role | Used in this Extension |
|---------|------|------------------------|
| [@waelio/utils](https://waelio.com/packages/@waelio%2Futils) | Browser & Node storage (`uStore`) + Quasar `note` helpers | Core |
| [@waelio/realdb](https://waelio.com/packages/@waelio%2Frealdb) | Local-first reactive TypeScript database | Optional module (default) |
| [@waelio/sockets](https://waelio.com/packages/@waelio%2Fsockets) | Lightweight typed WebSocket client with auto-reconnect | Optional module |
| [@waelio/sync](https://waelio.com/packages/@waelio%2Fsync) | Edge-first data sync for Cloudflare Workers | Optional module |
| [@waelio/ustore](https://waelio.com/packages/@waelio%2Fustore) | Multi-adapter universal storage (Pinia, Keyv, MongoDB, Gun, RxJS) | Ecosystem companion |
| [@waelio/messaging](https://waelio.com/packages/@waelio%2Fmessaging) | Real-time WebSocket/Express messaging backend (connect with `@waelio/sockets`) | Backend companion |
| [@waelio/data](https://waelio.com/packages/@waelio%2Fdata) | Local secure reactive database & server | Ecosystem companion |
| [@waelio/agent](https://waelio.com/packages/@waelio%2Fagent) | Cloudflare-ready AI research PWA for Ollama & Workers AI | Standalone app |
| [@waelio/builder](https://waelio.com/packages/@waelio%2Fbuilder) | Local-LLM MCP server & CLI coding agent | Dev tooling |
| [@waelio/negotiate](https://waelio.com/packages/@waelio%2Fnegotiate) | Multi-agent AI negotiation workspace | Standalone tool |
| [@waelio/cli](https://waelio.com/packages/@waelio%2Fcli) | SiteForge website builder CLI | Dev tooling |

---

## Help & Feedback

- Issues & feature requests: [GitHub Issues](https://github.com/waelio/quasar-app-extension-waelio/issues)
- Contributing guide: [CONTRIBUTING.md](CONTRIBUTING.md)
- Changelog: [CHANGELOG.md](CHANGELOG.md)
- Package stats: [waelio.com/packages/quasar-app-extension-waelio](https://waelio.com/packages/quasar-app-extension-waelio)
- Email: wahbehw@gmail.com

If this extension saved you time, consider [supporting Waelio](https://paypal.me/waelio).
