# 03 – Felépítés és fejlesztés

## Technika röviden

- **Vue 3.5**, a `vue.esm-browser.prod.js` build (benne van a sablonfordító), helyben tárolva:
  `assets/vendor/`. Nincs CDN, nincs npm, nincs build lépés.
- A HTML-ek egy **import map**-pel kötik a `vue` nevet a helyi fájlhoz:
  ```html
  <script type="importmap">{"imports":{"vue":"./assets/vendor/vue.esm-browser.prod.js"}}</script>
  ```
  A `./` előtag kötelező, nélküle a böngésző „bare specifier” hibát dob.
- A komponensek sima ES-modulok, `template:` szövegsablonnal (nem `.vue` fájlok).
- Az állapot modulszintű `ref`-ekben él (`state.js`), nincs Pinia vagy Vuex: egy oldalhoz ennyi elég.

## Betöltés sorrendje

1. `index.html` / `register.html` `<head>`: Poppins betűtípus, `auth.css?v=…`, és egy kis szinkron szkript,
   ami **a kirajzolás előtt** felrakja a `html` elemre a `swap`, `charcoal` és `bg-*` osztályokat
   (`?colors`, `?bg` vagy localStorage alapján). Így nincs színvillanás.
2. `window.AUTH_PAGE = "login"` vagy `"register"` – ebből tudja az app, melyik oldalon van.
3. `assets/app/main.js`:
   ```js
   bindDocument();          // html lang, title, body[data-role] követése
   startShowcase();         // 4 mp-es jelenetváltó
   createApp(App).mount('#app');
   ```

## Állapot – `state.js`

| Export | Mi ez |
|---|---|
| `page` | `'login'` vagy `'register'` |
| `lang`, `setLang(l)`, `t(key)` | aktuális nyelv; `t` a `UI[lang][key]`-t adja, ha nincs, a románt |
| `role` | a kiválasztott szerep, **azonnal** vált; ez színez (`body[data-role]`) |
| `copyRole` | ugyanaz, **180 ms késéssel** (csökkentett mozgásnál azonnal); ez cseréli a szövegeket, figurákat |
| `swapping` | igaz a csere idejére; a `body.swapping` osztály halványítja a `.sw` szövegeket |
| `setRole(r)` | szerepváltás; menti localStorage-ba és a hash-be |
| `copy` | computed: `PAGES[page][lang][copyRole]` – az aktuális szerepfüggő szövegek |
| `bindDocument()` | `watchEffect`-ek a `<html lang>`, a `<title>` és a `body` attribútumaira |

**Miért két szerep-változó?** A szín azonnal, 480 ms alatt úszik át, a szöveg viszont előbb elhalványul,
és csak utána cserélődik, hogy ne villanjon. A `role` → színek, a `copyRole` → tartalom.

Kezdőérték: `#candidate` / `#employer` hash → localStorage `dj-role` → jelölt. A nyelv:
`?lang=` → `dj-lang` → román. A hash kézi átírása (`hashchange`) is vált.

## Szövegek – `i18n.js`

Két rész:

- `UI[lang]` – a szerepfüggetlen feliratok (mezők, gombok, menük, hibaüzenetek, bemutatókártya).
- `PAGES[page][lang][role]` – az oldal- és szerepfüggő szövegek: `lede`, `submit`, `h2`, `perks`, `signupq`,
  `signup` stb.

A hibaüzenetek **kulcsként** tárolódnak a mezőn (`f.err = 'emailMsg'`), és a sablon fordítja le
(`t(f.err)`), ezért nyelvváltáskor a már kint lévő hibák is átváltanak.

## Űrlapok – `form.js`

```js
const form = useAuthForm([
  { id: 'email', rule: 'email' },
  { id: 'pass',  rule: 'required', type: 'password', msg: 'passMsg' },
  { id: 'company', rule: 'required', enabled: () => copyRole.value === 'employer' }
]);
```

- Szabályok (`RULES`): `required`, `email`, `strong` (az öt jelszószabály), `match` (egyezzen egy másik
  mezővel), `checked` (jelölőnégyzet).
- `enabled` függvény: a letiltott mezőt nem ellenőrzi és nem küldi.
- `submit()`: minden mezőt ellenőriz; hibánál `await nextTick()` után az első hibás mezőre fókuszál
  (enélkül a fókusz a még régi DOM-ra esne, és az oldal elugrana). Siker esetén `busy` 1.2 s-ig, utána
  `statusShown`.
- `pwRule(k)` – egy jelszószabály állapota: `ok`, `bad` (beküldés után) vagy semleges.

## Bemutatókártya – `showcase.js`

Egy közös `step` számláló 4 s-onként lép (`setInterval`), ha a lap látható (`document.hidden`).
A jelölt kártya `step % 6`-ot, a munkáltatói `step % 7`-et mutat. Szerepváltáskor a számláló nulláz.
A folyamatsáv animációja a `:key="cur"` miatt minden jelenetnél újraindul.

## Színséma – „swap”

A `html.swap` osztály (alapból rajta van) fordítja meg a szerepszíneket a CSS-ben. A figurák képeit a
`StagePanel.js` `fig()` függvénye cseréli a kék / világos változatra (`BLUE` táblázat). Új figurát mindkét
változatban kell elkészíteni, és felvenni a táblázatba.

---

## Receptek

### Új szöveg

1. `i18n.js`: vedd fel a kulcsot mindhárom nyelv `UI` blokkjába (vagy szerepfüggőnél a `PAGES`-be).
2. Sablonban: `{{ t('ujKulcs') }}` vagy `{{ copy.ujKulcs }}`.
3. Ha szerepváltáskor cserélődik, adj neki `sw` osztályt, hogy szépen áttűnjön.

### Új nyelv (pl. német)

1. `i18n.js`: `LANGS`-be új elem: `{ id: 'de', name: 'Deutsch', flag: 'assets/flag-de.svg' }`,
   `UI.de` és `PAGES.login.de` / `PAGES.register.de` blokk.
2. `assets/flag-de.svg` (22 × 16-os arányban jól mutasson).
3. A hiányzó kulcsok románul jelennek meg, így fokozatosan is fordítható.

### Új mező a regisztrációhoz

1. `RegisterForm.js`: a `useAuthForm` listájába `{ id: 'phone', rule: 'required', msg: 'phoneMsg' }`.
2. Sablonba: `<AuthField :form="form" id="phone" name="phone" type="tel" autocomplete="tel" :label="t('phone')" />`.
3. `i18n.js`: `phone`, `phoneMsg` mindhárom nyelven.
4. Új szabályhoz bővítsd a `RULES` objektumot a `form.js`-ben.

### Új jelenet a bemutatókártyán

1. `ShowcaseCandidate.js` / `ShowcaseEmployer.js`: új fül az `.sx-tabs`-ba és új `.scn` blokk
   `:class="{ on: cur === N }"`-nel.
2. Írd át a jelenetszámot a `StagePanel.js`-ben (`step.value % 6` → `% 7`).
3. A szövegek az `i18n.js` `UI` részébe kerüljenek.

### Szín módosítása

A szerepszínek az `auth.css` végén lévő `html.swap body[data-role=…]` blokkokban vannak
(`--accent`, `--accent-h`, `--accent-soft`, `--stage`, `--stage-disc`). A teljes lista: [01-design-system.md](01-design-system.md).
CSS-módosítás után a HTML-ekben növeld a `auth.css?v=` számot.

---

## Korlátok és javaslatok

1. **Az űrlapok nincsenek bekötve.** A `submit()` csak szimulál. Éles használathoz: API-hívás a
   `busy` szakaszba, szerveroldali hibák a mezők `err` kulcsaiba.
2. **Build lépés.** A Vue sablonfordító a böngészőben fut (~160 kB). Élesben érdemes Vite-tal `.vue`
   fájlokra fordítani; a komponensek felépítése ehhez már megfelelő. Az élő dreamjobs.ro Nuxt-ot használ,
   oda a komponensek szinte változtatás nélkül átvihetők (`components/`, az `i18n.js` a `@nuxtjs/i18n`-be).
3. **A CSS összevonása.** Az `auth.css` egymásra rakott felülírásokból áll (`/* v96 … */`, `/* v113 … */`).
   Egy tisztítás felére csökkentené, és a tokenek ([`../design/tokens.css`](../design/tokens.css)) egy helyre kerülnének.
4. **Kontraszt.** Lásd [01-design-system.md › Ismert hiányosságok](01-design-system.md#ismert-hiányosságok).

## Ellenőrzés

A Vue-átírást Playwrighttal vetettük össze az eredeti, sima JS-es változattal: 57 helyzet
(2 oldal × 2 szerep × 3 nyelv × több képernyőméret, valamint hibák, menük, váltások). A normalizált DOM
mind az 57 esetben azonos, a képernyőképek csak a folyamatosan animált részeken térnek el, ugyanannyira,
mint két egymás utáni felvétel az eredetiről. A viselkedést (időzítők, billentyűzet, megjegyzett
beállítások, letiltott mezők, jelszószabályok) külön is összevetettük.
