# Ajay Chakraborty — ERP & CRM Solutions Specialist (SAP) Portfolio

A lightweight, static, GitHub Pages-ready portfolio website structured as a full-fledged project explorer. Styled entirely with Tailwind CSS (Play CDN) with shared theme config in `js/tailwind.config.js`.

## Folder Structure
```text
ajay-chakraborty-sap-portfolio/
├── index.html          # Main portfolio explorer & flagship S/4HANA MDG case study
├── about.html          # Profile, experience timeline & contact section
├── initiatives/
│   ├── p2p.html        # Dedicated Procure-to-Pay blueprint page
│   ├── o2c.html        # Dedicated Order-to-Cash blueprint page
│   ├── sf.html         # Dedicated SuccessFactors Onboarding blueprint page
│   └── inv.html        # Dedicated Inventory KPI blueprint page
├── crm/                # Standalone interactive CRM sandbox sub-site (12 scenarios)
│   ├── index.html      # CRM Lifecycle Explorer entrypoint
│   └── js/
│       ├── crm-data.js # Seeded simulated demo dataset + scenario definitions
│       └── crm-app.js  # Interactive workflow simulators & global handlers
├── js/
│   ├── tailwind.config.js  # Shared Tailwind theme, colors, easing & keyframes
│   ├── motion.js           # Squash, magnetic buttons, pill glide, origin-aware menus & parallax
│   ├── initiatives-data.js # Shared INITIATIVES + INITIATIVE_ORDER data
│   ├── initiative-page.js  # Renderer & interactions for initiatives/*.html
│   └── main.js             # MDG case study interactivity, filters & scroll effects
└── assets/
    ├── images/         # Logos, SVG avatar, diagrams (ac-logo.svg)
    ├── fonts/          # Optional self-hosted .woff2 fonts
    └── docs/           # Downloadable blueprints & supporting briefs
```

## How to Run Locally
Simply open `index.html` in any modern web browser—no build step or server required. Dedicated initiative pages live in `initiatives/` and the interactive CRM sandbox in `crm/`; both link back via relative `../` paths.

## How to Deploy on GitHub Pages
1. Create a new GitHub repository (e.g., `sap-portfolio`).
2. Upload all files and folders preserving the directory structure.
3. Go to **Settings → Pages → Build and deployment**.
4. Under **Branch**, select `main` and `/ (root)`, then click **Save**.
