# 04 – Grafikák

Minden grafika az `assets/` mappában van. Az illusztrációk vektorosak (SVG), így bármekkora méretben élesek,
és szövegszerkesztővel vagy Figmába / Illustratorba húzva szerkeszthetők. Külön Figma-fájl nincs: a
„forrás” maguk az SVG-k.

## Használt grafikák

### Logó és ikonok

| Fájl | Méret | Hol |
|---|---|---|
| `logo.png` | 8000 × 1458 px | Fejléc (48 px magasan, kisebb képernyőn 30–40 px). Nagy felbontású, nyomtatásra is jó. |
| `google.svg` | 20 × 21 | „Autentificare cu Google” gomb |
| `linkedin.svg` | 20 × 20 | „Autentificare cu LinkedIn” gomb |
| `flag-ro.svg` | 3:2 | Nyelvválasztó (22 × 16 px-re vágva) |
| `flag-hu.svg` | 3:2 | Nyelvválasztó |
| `flag-en.svg` | 2:1 | Nyelvválasztó |

A felület többi ikonja (szem, nyíl, boríték, szerepváltó ikonok, a bemutatókártya fülei) soron belüli SVG a
komponensekben: 24 × 24-es rács, `stroke="currentColor"`, 2 px vonal, lekerekített végek.
A jelszószabályok pipája és X-e, valamint a jelölőnégyzet pipája adat-URI-ként a CSS-ben van.

### Színpad – díszletek

| Fájl | viewBox | Hol |
|---|---|---|
| `cloud.svg` | 240 × 120 | Felhők a színpadon (5 db, `.cloud.k1–k5`) és az irodaház alatt |
| `rocket.svg` | 160 × 160 | Jelölt színpad, bal felső sarok |

### Színpad – figurák

Minden figurának két színváltozata van. Az alap „swap” sémában (jelölt piros háttér, munkáltató kék) a jobb
oszlopban lévő fájl töltődik be; `?colors=classic`-nál a bal oszlopban lévő. A cserét a `StagePanel.js`
`BLUE` táblázata végzi.

| Szerep | Classic séma | Swap séma (alap) | viewBox | Mi |
|---|---|---|---|---|
| Jelölt | `candidate-man.svg` | `candidate-man-blue.svg` | 393 × 729 | Férfi álláskereső |
| Jelölt | `candidate-woman-red.svg` | `candidate-woman-blue.svg` | 193 × 539 | Női álláskereső |
| Munkáltató | `employer-woman-solo.svg` | `employer-woman-solo-light.svg` | 250 × 415 | HR-es nő, bal oldalt |
| Munkáltató | `employer-man-solo.svg` | `employer-man-solo-light.svg` | 240 × 445 | Vezető férfi, jobb oldalt |
| Munkáltató | `employer-tower.svg` | `employer-tower-light.svg` | 186 × 308 | Irodaház a háttérben |

A „blue” változatban a figura ruhája DreamJobs-kék, hogy a piros háttéren is kiváljon. A „light” változat
világosabb, hogy a kék háttéren ne olvadjon bele.

## Nem használt grafikák

A mappában vannak, de a jelenlegi oldal nem tölti be őket. Korábbi iterációk maradványai; érdemes megtartani
őket alternatív elrendezésekhez, de élesítéskor törölhetők.

| Fájl | viewBox | Mi |
|---|---|---|
| `candidate-register.svg` | 183 × 682 | Álló jelölt, korábbi regisztrációs elrendezéshez |
| `candidate-register-blue.svg` | 183 × 682 | Ugyanez kék ruhában |
| `candidate-woman.svg` | 101 × 376 | Korábbi női figura (kisebb) |
| `candidate-woman-cv.svg` | 200 × 545 | Női figura önéletrajzzal |
| `employer-man.svg` | 450 × 957 | Munkáltató férfi, régebbi, nagyobb vágás |
| `employer-woman.svg` | 509 × 671 | Munkáltató nő, régebbi vágás |
| `cloud-small.svg` | 180 × 65 | Kisebb felhő |
| `shop-cloud.svg` | 358 × 183 | Bolt a felhőn (korábbi munkáltatói díszlet) |
| `avatar-recruiter.png` | 61 × 61 px | Toborzó avatárja, korábbi bemutatókártyához |

## Bemutatókártya

A kártyák tartalma (önéletrajz, állások, térkép, bérkalkulátor, jelöltek, CV-adatbázis, grafikon) nem kép,
hanem HTML és CSS, így minden nyelven fordítható és éles. A térkép pontjai a `map-data.js`-ben vannak.

## Képernyőképek (csak a zip-csomagban)

A `design/screenshots/` mappa 2x felbontású képei:

| Fájlnév | Mi |
|---|---|
| `login-*` / `register-*` | Oldal × szerep × képernyő (desktop 1440, laptop 1280, tablet 1024, mobile 390), románul; desktopon magyarul és angolul is |
| `state-*` | Hibák, folyamatban lévő küldés, prototípus-üzenet, látható jelszó, jelszószabályok, nyitott menük |
| `variant-*` | `?colors=classic` és a `?bg=` háttérváltozatok, mindkét szerepre |
| `showcase-candidate-1…6`, `showcase-employer-1…7` | A bemutatókártya összes jelenete |

## Új grafika felvétele

1. SVG-ként exportáld, a `viewBox` szorosan a rajz körül legyen (a CSS a szélességet adja meg).
2. Szerepfigurából készíts classic és swap változatot is, és vedd fel a párt a `StagePanel.js` `BLUE` táblázatába.
3. Ha a fájl tartalma változik, de a neve nem, írj mögé verziót (`cloud.svg?v=109`), hogy a böngésző ne
   a régit mutassa.
