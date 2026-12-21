# DreamJobs – Bejelentkezés és regisztráció (Vue 3 prototípus)

Kattintható prototípus a DreamJobs.ro bejelentkezési és regisztrációs oldalához, jelölteknek és munkáltatóknak.
Egy oldal, két „ajtó”: a szerepváltó (Candidat / Angajator) az egész oldalt átszínezi, és a szövegeket,
az illusztrációkat meg a jobb oldali bemutatókártyát is a szerephez igazítja.

- **Élő változat:** https://codestudiohub.vercel.app/prototypes/dreamjobs/auth/index.html
  (regisztráció: `register.html`)
- **Nyelvek:** román (alap), magyar, angol
- **Technika:** Vue 3, natív ES-modulokkal, build lépés nélkül

> A prototípus űrlapjai nincsenek backendhez kötve. A beküldés után egy „Prototípus: az űrlap még nincs
> bekötve” üzenet jelenik meg. A LinkedIn-, Google- és kódos belépés gombjai csak látványelemek.

## Gyors indítás

Az oldal ES-modulokat használ, ezért `file://`-ból megnyitva nem működik, egy egyszerű webszerver kell hozzá.
Ebben a mappában:

```bash
python3 -m http.server 8000
```

Utána: http://localhost:8000/index.html és http://localhost:8000/register.html

Bármilyen statikus szerver jó (`npx serve`, VS Code Live Server stb.). Telepíteni, buildelni nem kell semmit.

## URL-paraméterek

| Paraméter | Értékek | Mit csinál | Megjegyzi? |
|---|---|---|---|
| `?lang=` | `ro` · `hu` · `en` | Felület nyelve | igen (`dj-lang`) |
| `#candidate` / `#employer` | – | Melyik szerep legyen kiválasztva | igen (`dj-role`) |
| `?colors=classic` | `classic` | Régi színkiosztás: jelölt kék, munkáltató piros. Alapból fordítva: jelölt piros, munkáltató kék | igen (`dj-colors`) |
| `?bg=` | `fade` (alap) · `color` · `pastel` · `muted` · `charcoal` | A jobb oldali színpad hátterének változatai | igen (`dj-bg`) |

A megjegyzett értékek a böngésző `localStorage`-ában vannak. Alaphelyzetbe állítás: `?colors=swap&bg=fade`,
vagy a localStorage törlése.

## Mappaszerkezet

```
auth/
├── index.html              Bejelentkezés (vékony héj: betölti a Vue appot)
├── register.html           Regisztráció (ugyanaz a héj, data-page="register")
├── README.md               Ez a fájl
├── assets/
│   ├── auth.css            Az összes stílus (egy fájl)
│   ├── app/                Vue alkalmazás
│   │   ├── main.js         Belépési pont
│   │   ├── App.js          Gyökérkomponens: fejléc + űrlaposzlop + színpad
│   │   ├── state.js        Közös állapot: nyelv, szerep, szövegek
│   │   ├── form.js         Űrlaplogika és validálás
│   │   ├── showcase.js     A bemutatókártyák 4 mp-es jelenetváltója
│   │   ├── i18n.js         Minden szöveg ro/hu/en nyelven
│   │   ├── map-data.js     A Románia-térkép pontjai
│   │   └── components/     Vue komponensek (lásd docs/02-komponensek.md)
│   ├── vendor/vue.esm-browser.prod.js   Vue 3.5 (helyben tárolva, nem CDN-ről)
│   └── *.svg, *.png        Illusztrációk, ikonok, zászlók, logó
├── docs/
│   ├── 01-design-system.md Színek, tipográfia, térközök, formák, mozgás, hang
│   ├── 02-komponensek.md   Minden UI-elem felépítése, állapotai, fájljai
│   ├── 03-felepites.md     Vue felépítés, állapot, i18n, receptek
│   └── 04-grafikak.md      Az összes grafika: mi, hol, milyen változatban
└── design/
    ├── tokens.json         Design tokenek (szín, betű, méret, árnyék, mozgás)
    ├── tokens.css          Ugyanezek CSS-változókként
    └── style-guide.html    Vizuális stílusoldal élő komponensekkel (szerveren át nyisd meg)
```

A zip-csomagban emellett van egy `design/screenshots/` mappa is: minden oldal, szerep, nyelv,
képernyőméret és állapot képe 2x felbontásban.

## Böngészőtámogatás

Modern böngészők, nagyjából 2023-tól: Chrome/Edge 111+, Safari 16.4+, Firefox 121+
(Firefox 126 alatt a bemutatókártya nem kicsinyedik a kisebb képernyőkhöz, mert a CSS `zoom`-ot nem ismeri).
A korlátot az import map, a CSS `color-mix()`, a `:has()` és a `zoom` adja.
Régebbi böngészőben az oldal üres maradhat, vagy hibás színekkel jelenik meg.

## Telepítés (deploy)

A mappa tartalma statikus fájl, a Vercel (vagy bármely statikus tárhely) úgy szolgálja ki, ahogy van.
CSS-módosítás után érdemes a HTML-ben a `auth.css?v=…` számát növelni, hogy a böngészők ne a régit használják.

## Ellenőrzés

A Vue-ra átírt változatot az eredeti, sima JS-es prototípussal vetettük össze, 57 helyzetben
(oldal × szerep × nyelv × képernyőméret, valamint hibaállapotok, menük, nyelv- és szerepváltás):
a kirajzolt DOM mindenhol azonos, a képernyőképek csak a folyamatosan animált részeknél térnek el.

## További dokumentáció

1. [Design system](docs/01-design-system.md)
2. [Komponensek](docs/02-komponensek.md)
3. [Felépítés és fejlesztés](docs/03-felepites.md)
4. [Grafikák](docs/04-grafikak.md)
