# 03 – Architecture and development

## Stack in brief

- **Vue 3.5**, the `vue.esm-browser.prod.js` build (it includes the template compiler), stored locally in
  `assets/vendor/`. No CDN, no npm, no build step.
- The HTML pages map the `vue` name to the local file with an **import map**:
  ```html
  <script type="importmap">{"imports":{"vue":"./assets/vendor/vue.esm-browser.prod.js"}}</script>
  ```
  The `./` prefix is required; without it the browser throws a "bare specifier" error.
- Components are plain ES modules with a `template:` string (not `.vue` files).
- State lives in module-level `ref`s (`state.js`); there is no Pinia or Vuex, which is plenty for one page.

## Load order

1. `<head>` of `index.html` / `register.html`: the Poppins font, `auth.css?v=…`, and a small synchronous script
   that puts the `swap`, `charcoal` and `bg-*` classes on the `html` element **before first paint**
   (from `?colors`, `?bg` or localStorage). That avoids a colour flash.
2. `window.AUTH_PAGE = "login"` or `"register"` – this tells the app which page it is on.
3. `assets/app/main.js`:
   ```js
   bindDocument();          // keeps html lang, title and body[data-role] in sync
   startShowcase();         // the 4 s scene timer
   createApp(App).mount('#app');
   ```

## State – `state.js`

| Export | What it is |
|---|---|
| `page` | `'login'` or `'register'` |
| `lang`, `setLang(l)`, `t(key)` | current language; `t` returns `UI[lang][key]`, falling back to Romanian |
| `role` | the selected role, changes **immediately**; drives the colours (`body[data-role]`) |
| `copyRole` | the same, **180 ms later** (immediately with reduced motion); swaps the copy and figures |
| `swapping` | true during the swap; the `body.swapping` class fades the `.sw` text |
| `setRole(r)` | switches the role; saves it to localStorage and the URL hash |
| `copy` | computed: `PAGES[page][lang][copyRole]` – the current role-dependent copy |
| `bindDocument()` | `watchEffect`s for `<html lang>`, `<title>` and the `body` attributes |

**Why two role variables?** The colour glides over at once (480 ms), but the text first fades out and only then
changes, so it does not flicker. `role` → colours, `copyRole` → content.

Initial value: the `#candidate` / `#employer` hash → localStorage `dj-role` → candidate. Language:
`?lang=` → `dj-lang` → Romanian. Editing the hash by hand (`hashchange`) also switches the role.

## Copy – `i18n.js`

Two parts:

- `UI[lang]` – role-independent strings (fields, buttons, menus, error messages, showcase card).
- `PAGES[page][lang][role]` – page- and role-dependent copy: `lede`, `submit`, `h2`, `perks`, `signupq`,
  `signup` and so on.

Error messages are stored on the field **as keys** (`f.err = 'emailMsg'`) and translated in the template
(`t(f.err)`), so errors already on screen switch language too.

## Forms – `form.js`

```js
const form = useAuthForm([
  { id: 'email', rule: 'email' },
  { id: 'pass',  rule: 'required', type: 'password', msg: 'passMsg' },
  { id: 'company', rule: 'required', enabled: () => copyRole.value === 'employer' }
]);
```

- Rules (`RULES`): `required`, `email`, `strong` (the five password rules), `match` (equal to another field),
  `checked` (checkbox).
- `enabled` function: a disabled field is neither validated nor sent.
- `submit()`: validates every field; on failure it waits for `await nextTick()` and then focuses the first invalid
  field (otherwise focus would land on the old DOM and the page would jump). On success `busy` is set for 1.2 s,
  then `statusShown`.
- `pwRule(k)` – the state of one password rule: `ok`, `bad` (after a submit) or neutral.

## Showcase card – `showcase.js`

A shared `step` counter advances every 4 s (`setInterval`) while the tab is visible (`document.hidden`).
The candidate card shows `step % 6`, the employer card `step % 7` (computed in `StagePanel.js`). The counter
resets on role switch. Thanks to `:key="cur"`, the progress bar animation restarts on every scene.

## Colour scheme – "swap"

The `html.swap` class (on by default) flips the role colours in the CSS. `fig()` in `StagePanel.js` swaps the
figure images for their blue / light versions (the `BLUE` table). A new figure needs both versions and an entry
in that table.

---

## Recipes

### Add a string

1. `i18n.js`: add the key to the `UI` block of all three languages (or to `PAGES` if it depends on the role).
2. In the template: `{{ t('newKey') }}` or `{{ copy.newKey }}`.
3. If it changes with the role, give it the `sw` class so it cross-fades.

### Add a language (e.g. German)

1. `i18n.js`: a new `LANGS` entry `{ id: 'de', name: 'Deutsch', flag: 'assets/flag-de.svg' }`,
   plus `UI.de` and `PAGES.login.de` / `PAGES.register.de` blocks.
2. `assets/flag-de.svg` (it should look right at 22 × 16).
3. Missing keys fall back to Romanian, so the translation can be done step by step.

### Add a registration field

1. `RegisterForm.js`: add `{ id: 'phone', rule: 'required', msg: 'phoneMsg' }` to the `useAuthForm` list.
2. In the template: `<AuthField :form="form" id="phone" name="phone" type="tel" autocomplete="tel" :label="t('phone')" />`.
3. `i18n.js`: `phone` and `phoneMsg` in all three languages.
4. For a new rule, extend the `RULES` object in `form.js`.

### Add a showcase scene

1. `ShowcaseCandidate.js` / `ShowcaseEmployer.js`: a new tab in `.sx-tabs` and a new `.scn` block with
   `:class="{ on: cur === N }"`.
2. Update the scene count in `StagePanel.js` (`step.value % 6` → `% 7`).
3. Put the strings in the `UI` part of `i18n.js`.

### Change a colour

The role colours are in the `html.swap body[data-role=…]` blocks near the end of `auth.css`
(`--accent`, `--accent-h`, `--accent-soft`, `--stage`, `--stage-disc`). Full list: [01-design-system.md](01-design-system.md).
After a CSS change, bump the `auth.css?v=` number in the HTML pages.

---

## Limits and recommendations

1. **The forms are not connected.** `submit()` only simulates. For production: an API call in the `busy` phase,
   server-side errors into the fields' `err` keys.
2. **Build step.** The Vue template compiler runs in the browser (about 180 kB). For production, compile to
   `.vue` files with Vite; the components are already structured for that. The live dreamjobs.ro runs on Nuxt;
   the components carry over almost unchanged (`components/`, and `i18n.js` into `@nuxtjs/i18n`).
3. **Consolidate the CSS.** `auth.css` is a stack of overrides (`/* v96 … */`, `/* v113 … */`). A clean-up would
   make it much shorter and put the tokens ([`../design/tokens.css`](../design/tokens.css)) in one place.
4. **Contrast.** See [01-design-system.md › Known issues](01-design-system.md#known-issues).

## Verification

The Vue rewrite was compared with the original plain-JS version in Playwright: 57 situations
(2 pages × 2 roles × 3 languages × several viewport sizes, plus errors, menus and switches). The normalised DOM
is identical in all 57; screenshots differ only in continuously animated areas, by as much as two consecutive
captures of the original differ from each other. Behaviour (timers, keyboard, remembered settings, disabled fields,
password rules) was compared separately.
