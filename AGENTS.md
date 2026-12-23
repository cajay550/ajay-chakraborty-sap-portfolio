# AGENTS.md

## Structure and deployment
- Buildless static GitHub Pages site; deploy from `main` root. No `package.json`, bundler, tests, CI, lint, or typecheck commands.
- `index.html` = portfolio explorer + flagship S/4HANA MDG case study; `about.html` = profile/timeline/contact. `about.html` intentionally does not load `js/main.js`.
- All styling is Tailwind CSS via `https://cdn.tailwindcss.com`; `tailwind.config` (SAP palette, `Inter`/`JetBrains Mono`, custom keyframes/animations) and Google Fonts `<link>`s are duplicated in both HTML heads. Full styling requires internet; there is no local stylesheet (`assets/fonts/` is an optional fallback).

## JS wiring
- `js/main.js` is a classic script loaded only by `index.html`. Every UI handler is an inline `onclick` attribute in HTML or in JS-generated template strings, so top-level functions must stay global on `window` — do not convert to `type="module"` or wrap in an IIFE.
- Interactive data lives in `js/main.js`, not HTML: `INITIATIVES` + `INITIATIVE_ORDER` (`p2p`, `o2c`, `sf`, `inv`), `MDG_BRD_DATA`, `MDG_WORKFLOW_DATA` (`asis`/`tobe`), `GOLDEN_BP_REGISTRY`, `CUTOVER_TASKS`. `index.html` holds static markup and mount IDs (`brd-tbody`, `wf-*`, `dedup-*`, `mapping-table`, `initiative-modal`).
- Adding an initiative requires updating `INITIATIVES`, `INITIATIVE_ORDER`, and the `.modal-switch-btn` / card `onclick="openInitiativeModal('...')"` buttons in `index.html`.

## Conventions and gotchas
- `index.html` loads `js/main.js?v=3`; bump the `?v=` query when editing it so GitHub Pages visitors don't get a cached version.
- Palette: Tailwind `sap` (`#0A6ED1`) and `navy` (`#0B192C`) from inline `tailwind.config`; amber denotes As-Is, emerald denotes To-Be/outcomes.
- Scroll reveals are progressive enhancement: content is visible by default and hidden only when JS adds `opacity-0 translate-y-4`; keep the `prefers-reduced-motion` guard intact.
- `assets/docs/S4HANA_MDG_Blueprint_Summary.md` is linked with `download` from both pages; `assets/images/ac-logo.svg` is the favicon and avatar.

## Verify changes
- `node --check js/main.js`, then open `index.html` and `about.html` in a browser and exercise BRD filters, workflow play/step toggles, the BRF+ dedup simulator, and the initiative modal (Escape / Left / Right keys navigate).
