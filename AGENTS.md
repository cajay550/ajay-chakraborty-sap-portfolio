# AGENTS.md

## Structure and deployment
- Buildless static GitHub Pages site; deploy from `main` root. No `package.json`, bundler, tests, CI, lint, or typecheck commands.
- `index.html` = portfolio explorer + flagship S/4HANA MDG case study; `about.html` = profile/timeline/contact; `initiatives/{p2p,o2c,sf,inv}.html` = dedicated initiative blueprint pages. Pages in `initiatives/` must use `../` for all local links/assets.
- All styling is Tailwind CSS via `https://cdn.tailwindcss.com`; both HTML heads and all initiative pages load `js/tailwind.config.js` (SAP palette `sap`/`navy`, `Inter`/`JetBrains Mono`, spring/smooth easings, keyframes) plus Google Fonts `<link>`s. Full styling requires internet; there is no local stylesheet (`assets/fonts/` is an optional fallback). Load `js/tailwind.config.js` after the CDN script.

## JS wiring
- All JS files are classic scripts; every UI handler is an inline `onclick`/`onchange` attribute in HTML or JS-generated template strings, so top-level functions must stay global on `window` — do not convert to `type="module"` or wrap in an IIFE.
- `js/main.js` is loaded only by `index.html` (MDG BRD filters, workflow explorer, BRF+ dedup simulator, cutover checklist, mapping filter, capability filter, scroll effects, reveals/counters). `about.html` and `initiatives/*.html` do not load it.
- `js/motion.js` is loaded by every page and exposes `window.Motion`: `squash`, `pop`, `slide`, `setOrigin`, `originAnimate`, `syncGlide`, `prefersReduced`. Data attributes drive it: `data-squash`, `data-glide-group`/`data-glide-btn`/`data-glide-class`/`data-glide-shape`, `magnetic`, `ripple-btn`, `spotlight-card`, `tilt-card`, `data-parallax`, `data-stagger`/`data-stagger-item`. Guard all motion with `prefers-reduced-motion` and keep content visible by default.
- Interactive case-study data lives in `js/main.js` (`MDG_BRD_DATA`, `MDG_WORKFLOW_DATA`, `GOLDEN_BP_REGISTRY`, `CUTOVER_TASKS`); initiative data lives in `js/initiatives-data.js` (`INITIATIVES` + `INITIATIVE_ORDER` = `p2p`, `o2c`, `sf`, `inv`). `js/initiative-page.js` renders `INITIATIVES[document.body.dataset.initiative]` into `#initiative-content` and drives the As-Is/To-Be toggle and section scroll-spy.
- Adding an initiative requires adding an entry to `js/initiatives-data.js`, adding its key to `INITIATIVE_ORDER`, creating `initiatives/<key>.html` (copy an existing page, set `data-initiative`, title, accent `data-glide-class`, and prev/next defaults), and adding a card/link in the `#initiatives` section of `index.html`. Prev/next links are derived automatically from `INITIATIVE_ORDER`.

## Conventions and gotchas
- Cache-busting query strings: `index.html` loads `js/motion.js?v=1` and `js/main.js?v=4`; initiative pages load `../js/initiatives-data.js?v=1`, `../js/motion.js?v=1`, `../js/initiative-page.js?v=1`. Bump the `?v=` query when editing a JS file so GitHub Pages visitors don't get cached versions.
- Brand palette: Tailwind `sap` (`#0A6ED1`) and `navy` (`#0B192C`); amber denotes As-Is, emerald denotes To-Be/outcomes; initiative accents are `sap`/`indigo`/`emerald`/`amber`.
- Scroll reveals are progressive enhancement: content is visible by default and hidden only when JS adds `opacity-0 translate-y-4`; keep the `prefers-reduced-motion` guard intact.
- `assets/docs/S4HANA_MDG_Blueprint_Summary.md` is linked with `download` from all pages; `assets/images/ac-logo.svg` is the favicon and avatar. Initiative metrics are labeled representative/anonymized.

## Verify changes
- `node --check` on all files in `js/`, then open `index.html`, `about.html`, and every `initiatives/*.html` in a browser. Exercise BRD filters, workflow play/step toggles, BRF+ dedup simulator, pill glide/squash, magnetic buttons, origin-aware mobile menu, As-Is/To-Be toggle on initiative pages, and prev/next initiative links. Confirm no JS errors and that content stays visible with `prefers-reduced-motion: reduce`.
