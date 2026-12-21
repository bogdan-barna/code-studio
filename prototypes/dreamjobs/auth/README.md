# DreamJobs – Login and registration (Vue 3 prototype)

A clickable prototype of the DreamJobs.ro login and registration pages, for candidates and employers.
One page, two "doors": the role switch (Candidat / Angajator) recolours the whole page and adapts the copy,
the illustrations and the showcase card on the right to the chosen role.

- **Live:** https://codestudiohub.vercel.app/prototypes/dreamjobs/auth/index.html
  (registration: `register.html`)
- **Design system:** https://codestudiohub.vercel.app/prototypes/dreamjobs/auth/design/
- **Languages:** Romanian (default), Hungarian, English
- **Stack:** Vue 3 with native ES modules, no build step

> The forms are not connected to a backend. After a submit the page shows "Prototip: formularul nu este
> conectat încă." The LinkedIn, Google and email-code buttons are visual only.

## Quick start

The page uses ES modules, so it does not work from `file://`; it needs a simple web server.
In this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/index.html, http://localhost:8000/register.html and the design system at
http://localhost:8000/design/

Any static server works (`npx serve`, VS Code Live Server, etc.). Nothing to install or build.

## URL parameters

| Parameter | Values | What it does | Remembered? |
|---|---|---|---|
| `?lang=` | `ro` · `hu` · `en` | Interface language | yes (`dj-lang`) |
| `#candidate` / `#employer` | – | Which role is selected | yes (`dj-role`) |
| `?colors=classic` | `classic` | Old colour scheme: candidate blue, employer red. Default is the other way round: candidate red, employer blue | yes (`dj-colors`) |
| `?bg=` | `fade` (default) · `color` · `pastel` · `muted` · `charcoal` | Background variants of the right-hand stage | yes (`dj-bg`) |

Remembered values are kept in the browser's `localStorage`. To reset: `?colors=swap&bg=fade`,
or clear localStorage.

## Folder structure

```
auth/
├── index.html              Login (thin shell that loads the Vue app)
├── register.html           Registration (same shell, data-page="register")
├── README.md               This file
├── assets/
│   ├── auth.css            All styles (one file)
│   ├── app/                Vue application
│   │   ├── main.js         Entry point
│   │   ├── App.js          Root component: header + form column + stage
│   │   ├── state.js        Shared state: language, role, copy
│   │   ├── form.js         Form logic and validation
│   │   ├── showcase.js     The 4 s scene timer of the showcase cards
│   │   ├── i18n.js         All strings in ro/hu/en
│   │   ├── map-data.js     Dots of the Romania map
│   │   └── components/     Vue components (see docs/02-components.md)
│   ├── vendor/vue.esm-browser.prod.js   Vue 3.5 (stored locally, not from a CDN)
│   └── *.svg, *.png        Illustrations, icons, flags, logo
├── docs/
│   ├── 01-design-system.md Colour, type, spacing, shapes, motion, voice, accessibility
│   ├── 02-components.md    Anatomy, states and files of every UI element
│   ├── 03-architecture.md  Vue architecture, state, i18n, recipes
│   └── 04-graphics.md      Every graphic: what, where, which version
└── design/
    ├── index.html          Design system page (live on Vercel, see above)
    ├── img/                Showcase card scenes used by the design system page
    ├── favicon.ico, favicon.png   DreamJobs.ro favicon used by the design page
    ├── dreamjobs-auth-graphics.zip   Every SVG and the logo in one download
    ├── tokens.json         Design tokens (colour, type, size, shadow, motion)
    └── tokens.css          The same as CSS custom properties
```

The zip package also has a `design/screenshots/` folder: every page, role, language, viewport and state at 2x.

## Browser support

Modern browsers from about 2023: Chrome/Edge 111+, Safari 16.4+, Firefox 121+
(below Firefox 126 the showcase card does not scale down on smaller screens, because CSS `zoom` is not supported).
The floor comes from import maps, CSS `color-mix()`, `:has()` and `zoom`.
In older browsers the page may stay blank or show wrong colours.

## Deployment

The folder is static files; Vercel (or any static host) serves it as is.
After a CSS change, bump the number in `auth.css?v=…` in the HTML pages so browsers do not keep the old file.

## Verification

The Vue version was compared with the original plain-JS prototype in 57 situations
(page × role × language × viewport, plus error states, menus, language and role switching):
the rendered DOM is identical everywhere, and screenshots differ only in continuously animated areas.

## More documentation

1. [Design system](docs/01-design-system.md)
2. [Components](docs/02-components.md)
3. [Architecture and development](docs/03-architecture.md)
4. [Graphics](docs/04-graphics.md)
