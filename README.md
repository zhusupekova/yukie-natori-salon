# Yukie Natori Bishkek

Salon and spa storefront with multilingual content, a shopping cart and appointment requests.

[Live demo](https://zhusupekova.github.io/Yukie-Natori-Bishkek/) · [Portfolio](https://sezim-zhusupekova.ai.studio/) · [Browser test](tests/preview.test.mjs) · [CI](https://github.com/zhusupekova/yukie-natori-salon/actions/workflows/verify.yml)

![Yukie Natori Bishkek — portfolio preview](docs/preview.webp)

## Walkthrough

Switch languages, add a product and reload the page. The cart and language choice persist in browser storage. Use sample data only. This source edition uses local illustrations instead of brand assets.

## Where to start

| Source | What to look for |
| --- | --- |
| [`src/App.tsx`](src/App.tsx) | Language, cart state and browser persistence |
| [`src/components/YnnyCartDrawer.tsx`](src/components/YnnyCartDrawer.tsx) | Quantity controls and request summary |

## Run locally

Use Node.js 22.13+ and npm.

```sh
npm ci
npm run dev
```

## Verify

The smoke test opens the local app in Chrome at 1280 and 390 CSS pixels. It blocks external requests and checks the main interface and uncaught browser errors.

```sh
npm run typecheck
npm run build
npm test
```

---

Portfolio edition by [Sezim Zhusupekova](https://github.com/zhusupekova). Demo content and sample interactions only. Brand names belong to their respective owners.
