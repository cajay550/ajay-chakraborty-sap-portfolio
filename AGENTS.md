# AGENTS.md

## Structure and deployment
- Buildless static GitHub Pages site; deploy from `main` root. No `package.json`, bundler, tests, CI, lint, or typecheck commands.
- `index.html` = portfolio explorer + flagship S/4HANA MDG case study; `about.html` = profile/timeline/contact. `about.html` intentionally does not load `js/main.js`.
- `css/style.css` complements Tailwind Play CDN (`https://cdn.tailwindcss.com`) and Google Fonts (`@import` in CSS); full styling requires internet. `assets/fonts/` is only an optional self-hosted fallback.

## JS wiring
- `js/main.js` is a classic script loaded only by `index.html`. Every UI handler is an inline `onclick` attribute in HTML or in JS-generated template strings, so top-level functions must stay global on `window` — do not convert to `type="module"` or wrap in an IIFE.
- Interactive data lives in `js/main.js`, not HTML: `INITIATIVES` + `INITIATIVE_ORDER` (`p2p`, `o2c`, `sf`, `inv`), `MDG_BRD_DATA`, `MDG_WORKFLOW_DATA` (`asis`/`tobe`), `GOLDEN_BP_REGISTRY`, `CUTOVER_TASKS`. `index.html` holds static markup and mount IDs (`brd-tbody`, `wf-*`, `dedup-*`, `mapping-table`, `initiative-modal`).
- Adding an initiative requires updating `INITIATIVES`, `INITIATIVE_ORDER`, and the `.modal-switch-btn` / card `onclick="openInitiativeModal('...')"` buttons in `index.html`.

## Conventions and gotchas
- Both HTML files load `css/style.css?v=2` (and `index.html` loads `js/main.js?v=2`); bump the `?v=` query when editing those assets so GitHub Pages visitors don't get cached versions.
- Palette: `--sap-blue: #0A6ED1`, `--sap-navy: #0B192C`; amber denotes As-Is, emerald denotes To-Be/outcomes.
- Scroll reveals are progressive enhancement: content is visible by default and hidden only when JS adds `.reveal-pending`; keep the `prefers-reduced-motion` guard intact.
- `assets/docs/S4HANA_MDG_Blueprint_Summary.md` is linked with `download` from both pages; `assets/images/ac-logo.svg` is the favicon and avatar.

## Verify changes
- `node --check js/main.js`, then open `index.html` and `about.html` in a browser and exercise BRD filters, workflow play/step toggles, the BRF+ dedup simulator, and the initiative modal (Escape / Left / Right keys navigate).
