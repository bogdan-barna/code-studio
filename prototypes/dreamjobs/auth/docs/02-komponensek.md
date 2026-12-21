# 02 – Komponensek

Minden UI-elem felépítése, állapotai és fájlja. A Vue komponensek az `assets/app/components/` mappában
vannak, a stílusuk az `assets/auth.css`-ben. Az osztálynevek az eredeti prototípusból jönnek, a CSS rájuk épül,
ezért átnevezni csak a CSS-sel együtt szabad.

```
App
├── SiteHeader            fejléc: logó, menü, munkáltatói menü, nyelvválasztó, hamburger
│   └── EmployerLinks     a hat munkáltatói link
└── main.page
    ├── AuthColumn        bal oszlop
    │   ├── RoleSwitch    Candidat | Angajator
    │   ├── LoginForm     vagy RegisterForm
    │   │   ├── AuthField (× n)
    │   │   └── PrimaryButton
    └── StagePanel        jobb oldali színes színpad
        ├── ShowcaseCandidate  (6 jelenet)
        │   └── RoMap
        └── ShowcaseEmployer   (7 jelenet)
            └── RoMap
```

---

## Fejléc – `SiteHeader.js`

**Felépítés:** `.top` (75 px magas, fehér, alsó vonallal) → logó · `.site-nav` menüpontok · „Pentru angajatori”
lenyíló (`.emp-dd`) · nyelvválasztó (`.lang`) · jobb oldali `.top-r` (szöveg + gomb a másik oldalra) · `.burger`.

| Elem | Állapotok |
|---|---|
| Menüpont | nyugalmi `--ink`; hover `#E1415A`. A „CV-Generator” mellett piros „NOU” jelzés. |
| Munkáltatói menü (`.emp-trigger` + `.emp-pop`) | zárt / nyitott. Nyílik kattintásra, zárul kattintásra máshol, Escape-re és ha a fókusz elhagyja. |
| Nyelvválasztó (`.lang-btn` + `.lang-pop`) | zárt / nyitott. A lista `menu` / `menuitemradio`, a kiválasztott `aria-checked="true"`. |
| `.top-r` gomb | bejelentkezésen „Creează cont →” (szerepszínű, teli), regisztráción „Intră în cont” (keretes). |
| Hamburger | 1159 px alatt jelenik meg; a `.site-menu` lenyitja a menüpontokat és a munkáltatói linkeket. |

**Viselkedés:** a nyelvváltás azonnali, nincs oldalbetöltés. Ha az URL-ben van `?lang=`, az is frissül.
A hivatkozások a nyelvnek megfelelő dreamjobs.ro címre mutatnak.

## Munkáltatói linkek – `EmployerLinks.js`

Hat link, asztalon a lenyíló menüben, kis képernyőn a hamburger menüben:
Acces platformă · **Prețuri** (kiemelt, `.emp-strong`) · Talent360 · Lovable Workplaces ·
„Intră în cont” (keretes gomb, `.emp-btn-o`) · „Creează cont” (piros gomb, `.emp-btn-r`).
Az árak oldal ugyanabban a lapon nyílik, a többi újban.

---

## Űrlaposzlop – `AuthColumn.js`

`.form-col` → `.form-wrap` (a kártya: max. 560 px, `#F4F7FD` háttér, 24 px lekerekítés). Sorrend:

1. **Cím** (h1) – bejelentkezés: „Bine ai venit”, regisztráció: „Creează-ți contul”.
2. **Alcím** (`.lede`) – szerepfüggő.
3. **Szerepváltó**
4. **Közösségi gombok** (`.soc`) – LinkedIn, Google. 48 px, fehér, keretes, hoverre a keret sötétebb.
5. **Elválasztó** (`.or`) – „sau cu adresa de e-mail”, két oldalán vonal.
6. **Űrlap**
7. **Lábléc** (`.signup`) – átlépés a másik oldalra, a szerepet a `#candidate` / `#employer` hash viszi át.

A `.sw` osztályú szövegek szerepváltáskor elhalványulnak, majd az új szöveggel visszajönnek.

## Szerepváltó – `RoleSwitch.js`

`radiogroup` két `radio` gombbal. Egy szerepszínű „csúszka” (`.thumb`) mozog a kiválasztott gomb alá.
Fölötte egy fehér szövegű másolat (`.hi`) van, a csúszkára vágva, így a felirat pontosan ott fehér, ahol
a szín van, a csúszás közben is.

| Állapot | Megjelenés |
|---|---|
| Kiválasztott | szerepszínű csúszka, fehér ikon és felirat |
| Nem kiválasztott | fehér, `--ink` felirat, `--muted` ikon |
| Fókusz | 3 px-es szerepszínű körvonal |

Billentyűk: Tab a kiválasztott gombra lép (roving tabindex), a nyilak váltanak.
1200 px alatt az alszöveg (`small`) eltűnik.

## Szövegmező – `AuthField.js`

`.f` → `.in` → `input` + lebegő címke (`label.fl-l`) [+ szem gomb] → hibasor (`p.err`) [+ slot].

| Állapot | Megjelenés |
|---|---|
| Üres | a címke a mezőben, 16 px, `--muted` |
| Fókusz / kitöltött | a címke felcsúszik a keretre, kicsi lesz; a keret szerepszínű, halvány gyűrűvel |
| Hibás (`.bad`) | piros keret (`--err`), alatta 13 px-es piros hibaüzenet |
| Letiltott | nem jelenik meg (a cégnév mező jelöltnél összecsukva) |
| Jelszó | jobb oldalt szem gomb (`.eye`), `aria-pressed`; megnyomva áthúzott szem és látható jelszó |

A hibaüzenet `role="alert"`, és az `input` `aria-describedby`-jal hivatkozik rá. Az `aria-invalid` csak
az első ellenőrzés után kerül a mezőre.

**Validálás menete** (`form.js`): gépelés közben nincs hiba, csak ha a mezőt már egyszer ellenőriztük
(ilyenkor azonnal eltűnik, amint jó). Elhagyáskor (blur) ellenőriz, ha van érték. Beküldéskor minden mezőt
ellenőriz, és a fókusz az első hibásra ugrik.

## Bejelentkezési űrlap – `LoginForm.js`

E-mail · Jelszó · sor: „Ține-mă minte” jelölőnégyzet és „Ai uitat parola?” link · Elsődleges gomb ·
„Intră cu un cod primit pe e-mail” (`.code-btn`, 50 px, keretes, szerepszínű szöveg) · állapotsor.

## Regisztrációs űrlap – `RegisterForm.js`

Cégnév (csak munkáltatónál, összecsukódó sávban) · Vezetéknév + Keresztnév egy sorban (`.two`) · E-mail ·
Jelszó + szabálylista · Jelszó újra · ÁSZF jelölőnégyzet · Elsődleges gomb · állapotsor.

**Jelszószabályok** (`.pw-rules`): legalább 8 karakter, nagybetű, kisbetű, szám, speciális karakter.
Mindegyik előtt kör; teljesülve zöld pipa és `--ok` szín. Beküldéskor a nem teljesült szabályok pirosak.

**ÁSZF:** a szövegben két link van (Termeni și condiții, Politica de confidențialitate); a prototípusban
nem visznek sehova.

## Elsődleges gomb – `PrimaryButton.js`

52 px, teli szerepszín, fehér 16 px / 600 felirat, jobbra nyíl. Árnyék: `0 6px 18px` szerepszín 28 %.

| Állapot | Megjelenés |
|---|---|
| Hover | `--accent-h`, a gomb 1 px-et felemelkedik |
| Nyomva | 98 %-ra összehúzódik |
| Folyamatban (`.busy`) | a nyíl helyén forgó kör, a gomb letiltva (1.2 s) |
| Utána | az állapotsorban: „Prototip: formularul nu este conectat încă.” |

---

## Színpad – `StagePanel.js`

`.stage` (jobb oldali oszlop, 900 px alatt rejtett) → cím (h2) + előnyök listája (`.perks`, kör alakú pipákkal) →
figurák (`.fig`) + korong (`.disc`) + felhők + bemutatókártya.

| Szerep | Figurák |
|---|---|
| Jelölt | férfi és nő (rakéta, felhők); regisztrációnál más elrendezés |
| Munkáltató | nő és férfi két oldalt, háttérben irodaház; a kártya köztük |

A swap sémában a figurák kék / világos változata töltődik be (lásd [04-grafikak.md](04-grafikak.md)).
Munkáltatónál a `useCardFit` addig kicsinyíti a kártyát, amíg nem lóg rá a figurák kezére.

## Bemutatókártya – `ShowcaseCandidate.js`, `ShowcaseEmployer.js`

300 px széles, 20 px lekerekítésű fehér kártya (`.sx`), 1.3× nagyítva. Felül ikonsor (fülek, `.sx-tabs`),
a kiválasztott fül halvány piros hátterű, alatta piros folyamatsáv, ami 4 s alatt telik meg.
A kártya **mindkét szerepnél a DreamJobs márka-pirosát** (`#E1415A`) használja, nem a szerepszínt.

**Jelölt (6 jelenet):** CV-generátor · Kísérőlevél · Neked szóló állások · Állások az egész országban (térkép) ·
Cégprofil értékeléssel · Bérkalkulátor.

**Munkáltató (7 jelenet):** Cégprofil · Új hirdetés (AI-jal írva) · Országos lefedettség (térkép) ·
Beépített hirdetés-promóció · Jelöltek (egyezési körökkel) · CV-adatbázis · Hirdetés teljesítménye.

A CV-adatbázis jelenetben a zárolt jelöltek neve és monogramja elmosódott (puha szövegárnyék, nem
`filter: blur`), a kör és a lakat éles. Az első sor 2.5 s után „feloldódik”.

Jelenetváltás: közös 4 s-os számláló (`showcase.js`), szerepváltáskor az elejéről indul, háttérben lévő lapon áll.
Csökkentett mozgásnál csak az első jelenet látszik.

## Térkép – `RoMap.js`

Pontokból rajzolt Románia (`viewBox 0 0 186 132`, 1.55 px-es pontok), rajta lüktető városjelölők
(`--x`, `--y`, `--s` késleltetés). Adatai: `map-data.js`.
