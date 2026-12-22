# Contributing to `quasar-app-extension-waelio`

Contributions, bug reports, and ideas are welcome!

## Prerequisites
- Node.js `>= 20`
- npm `>= 10`
- A Quasar v2 project running `@quasar/app-vite` v3 for end-to-end testing

## Local Development

```bash
npm install
npm test
npm run pack:check
```

To test the extension inside a local Quasar project:

```bash
# Inside your test Quasar v2 (@quasar/app-vite v3) app:
npm install --save-dev /path/to/quasar-app-extension-waelio
quasar ext invoke waelio
quasar dev
```

## Guidelines
- Keep all generated templates 100% Vue 3 `<script setup>` / Composition API (must work with `vueOptionsAPI: false`).
- Do not overwrite the host project's `quasar.config.*` — wire boot files, framework plugins, and extras via `src/index.js`.
- Keep both TypeScript (`src/templates-ts/`) and JavaScript (`src/templates/`) templates in parity.
- Ensure `npm test` and `npm run pack:check` pass before opening a pull request.
