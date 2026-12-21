# 01 – Design system

A DreamJobs bejelentkezési és regisztrációs felületének vizuális szabályai. Minden érték a működő
oldalról van lemérve (1440 px széles nézet, alapbeállítás), nem tervezői becslés. A gépi formájuk:
[`../design/tokens.json`](../design/tokens.json) és [`../design/tokens.css`](../design/tokens.css).
Vizuálisan: [`../design/style-guide.html`](../design/style-guide.html).

## Alapelvek

1. **Egy belépés, két ajtó.** Jelölt és munkáltató ugyanazon az oldalon lép be. A szerepváltó nem új oldalt
   tölt be: átszínezi a felületet, és lecseréli a szövegeket, az illusztrációt és a bemutatókártyát.
   A választás mindig látható, és egy kattintással vissza lehet váltani.
2. **A szín jelzi, ki vagy.** A szerepszín (accent) az egyetlen erős szín az oldalon. Az elsődleges gomb,
   a fókusz, a kiválasztott állapot és a jobb oldali színpad viseli. Minden más semleges.
3. **Nyugodt, egyenes hang.** Rövid mondatok, felszólítás helyett ajánlat. Nincs felkiáltójel-halmozás,
   nincs marketingszöveg az űrlap mellett.
4. **Az űrlap a főszereplő.** A bal oldali oszlop fehér és egyszerű. A színes, mozgó rész a jobb oldali
   színpadra került, mobilon el is tűnik.
5. **Mindhárom nyelv egyenrangú.** A román az alap, a magyar és az angol szöveg nem fordítás-utánzat,
   hanem saját megfogalmazás. A felületnek a leghosszabb (általában a román) szöveggel is ki kell férnie.

## Színek

### Semleges színek (mindkét szerepnél ugyanaz)

| Token | Érték | Mire |
|---|---|---|
| `--ink` | `#1E2328` | Címek, törzsszöveg, mezőérték |
| `--ink2` | `#1B1F27` | Bemutatókártya szövege |
| `--muted` | `#50555F` | Alcím, segédszöveg, linkek nyugalmi állapotban |
| `--mu` | `#6B7280` | Kártyák másodlagos szövege |
| `--line` | `#CDD2E1` | Mezők kerete |
| `--ln` | `#EEF0F4` | Kártyán belüli elválasztók |
| `--track` | `#EEF1F6` | Szerepváltó háttere, folyamatsávok |
| `--field` | `#FFFFFF` | Mezők háttere |
| űrlapkártya háttere | `#F4F7FD` | A bejelentkezési/regisztrációs doboz |
| űrlapkártya kerete | `#E6EBF5` | |
| `--ok` | `#14804A` | Teljesült jelszószabály, siker |
| `--err` | `#C42B3C` | Hibaüzenet, hibás mező kerete |

### Szerepszínek

Az alapbeállítás a „swap” séma (`html.swap`): **jelölt = piros, munkáltató = kék**.
A `?colors=classic` a régi sémát adja vissza.

| Token | Jelölt (alap) | Munkáltató (alap) | Jelölt (classic) | Munkáltató (classic) |
|---|---|---|---|---|
| `--accent` | `#FB3C59` | `#2B64FF` | `#1E64E1` | `#E1415A` |
| `--accent-h` (hover) | `#E42D4A` | `#1F52E6` | `#1752BE` | `#C8324B` |
| `--accent-soft` | `#FDECEF` | `#E9F0FC` | `#E9F0FC` | `#FDECEF` |
| `--stage` | `#FB3C59` | `#2B64FF` | `#1E64E1` | `#E1415A` |
| `--stage-disc` (korong a figura mögött) | `#FF5470` | `#3D72FF` | `#3A78EA` | `#E85A70` |

A fejléc a dreamjobs.ro élő oldalának rózsaszínét használja (`#E1415A`, sötétebb árnyalat `#C8324B`): a menüpontok hover színe, a munkáltatói menü felirata, a „NOU” jelzés és a munkáltatói menü piros gombja. Ez szerepváltáskor sem változik.

Szerepszínhez kötött kiegészítők a bemutatókártyán: `--r` (= accent), `--rs` (halvány háttér),
`--rb` (halvány keret), `--rbg` (nagyon halvány háttér).

### A színpad háttérváltozatai (`?bg=`)

| Változat | Leírás |
|---|---|
| `fade` (alap) | Felül teli szerepszín, lefelé fehérbe fakul. A korong fehér, 45 %-os. |
| `color` | Teli szerepszín, finom átlós fénnyel. |
| `pastel` | 9 %-os szerepszín fehéren, sötét szöveggel. A pipák teli szerepszínűek. |
| `muted` | A szerepszín 80 %-ban, a maradék grafit (`#1E2328`). Visszafogottabb. |
| `charcoal` | Jelöltnél grafit színpad (`#1E2328`) szerepszínű fénnyel; munkáltatónál marad a `color`. |

## Tipográfia

Egyetlen betűcsalád: **Poppins** (Google Fonts, 400 / 500 / 600), tartalék: `system-ui, sans-serif`.

| Szerep | Méret / sormagasság | Vastagság | Megjegyzés |
|---|---|---|---|
| Színpad címe (h2) | `clamp(36px, 3.3vw, 50px)` / 1.12 | 600 | 1440 px-en 47.5 px; regisztrációnál kisebb (38.9 px) |
| Űrlap címe (h1) | 30 px / 1.15 | 600 | „Bine ai venit” / „Üdvözlünk!” / „Welcome” |
| Előnyök listája | 18 px / 1.55 | 400 | regisztrációnál 16 px |
| Törzsszöveg, mezők | 16 px / 1.55 | 400 | |
| Elsődleges gomb | 16 px | 600 | |
| Kódos belépés gomb | 15 px | 600 | |
| Szerepváltó felirat | 15 px | 600 | |
| Közösségi gombok | 14 px | 500 | |
| Fejléc menüpontok | 14 px | 400 | |
| Segédszöveg, hibaüzenet, lábléc | 13 px | 400 | |
| Címke (badge) | 11 px | 600 | nagybetűs |
| „NOU” jelzés | 9 px | 600 | a fejléc menüben |

Szabály: oldalanként legfeljebb három vastagság (400, 500, 600). Dőlt betű nincs.

## Térközök

4-es alapú lépcső, a leggyakoribb értékek: **4 · 6 · 8 · 10 · 12 · 14 · 16 · 18 · 20 · 24 · 28 · 32 · 38**.

- Mezők közt: 14–16 px. Két mező egy sorban (`.two`): 14 px rés.
- Űrlapkártya belső margója: 32 px fent, 38 px oldalt, 26 px lent.
- Űrlapkártya legnagyobb szélessége: 560 px.

## Formák (méret és lekerekítés)

| Elem | Magasság | Lekerekítés |
|---|---|---|
| Szövegmező | 56 px | 12 px |
| Elsődleges gomb | 52 px | 12 px |
| Kódos belépés gomb | 50 px | 12 px |
| Közösségi gomb | 48 px | 12 px |
| Szerepváltó | 56–64 px | 14 px (gombok: 12 px) |
| Űrlapkártya | – | 24 px |
| Bemutatókártya | 300 px széles, 1.3× nagyítva | 20 px |
| Lenyíló menük | – | 18 / 20 px |
| Fejléc | 75 px | – |

## Árnyékok

| Név | Érték | Hol |
|---|---|---|
| Elsődleges gomb | `0 6px 18px` accent 28 % | Gomb nyugalmi állapotban |
| Lenyíló menü | `0 18px 40px rgba(18,29,36,.14)` | Munkáltatói menü, nyelvválasztó |
| Bemutatókártya | `0 24px 50px -20px rgba(30,35,40,.28)` + 1 px körvonal | Pastel háttéren |

Mélységet elsősorban keret ad, árnyék csak a lebegő elemeken van.

## Töréspontok

| Szélesség | Mi változik |
|---|---|
| ≥ 1520 px | A fejléc menüpontjai 16 px-esek, a „Nu ai cont?” felirat látszik a regisztrációs gomb mellett |
| 1160–1519 px | A fejléc felirat eltűnik; 1300 px alatt kisebb logó és margó |
| ≤ 1159 px | A fejléc menüpontjai a hamburger menübe kerülnek |
| ≤ 1200 px | A szerepváltó alszövege eltűnik, a gombok 56 px magasak |
| ≤ 1100 px | A színpad egyik címkéje (chip) eltűnik, a figurák közelebb kerülnek |
| ≤ 900 px | Egyoszlopos elrendezés, a színpad eltűnik |
| ≤ 600 px | Mobil: teljes szélességű űrlap |
| ≤ 420 px | Kis telefon: tömörebb szerepváltó |

A bemutatókártya nagyítása a képernyő szélessége és magassága szerint lépcsőzik: 1.3 → 1.1 (< 1600 px vagy
< 880 px magas) → 0.92 (< 1440 / 800) → 0.82 (< 1300 / 720). Ezen felül a `useCardFit` (`StagePanel.js`)
finomhangol, hogy a kártya ne lógjon a figurákba.

## Mozgás

| Token | Érték |
|---|---|
| `--ease` | `cubic-bezier(.22,.8,.24,1)` (gyors indulás, puha megérkezés) |
| `--t` | `480ms` (színváltás szerepcserénél) |

- **Szerepváltás:** a szín azonnal 480 ms alatt vált, a szövegek 180 ms-mal később cserélődnek
  (rövid elhalványulás és 6 px-es elmozdulás, 200 ms).
- **Bemutatókártya:** 4 másodpercenként új jelenet. A jelenetváltó megáll, ha a lap nincs előtérben.
- **Felbukkanó elemek:** 300–380 ms, ugyanazzal az `--ease`-zel.
- **Csökkentett mozgás:** `prefers-reduced-motion: reduce` esetén minden átmenet 1 ms, minden animáció
  kikapcsol, a bemutatókártya az első jeleneten áll.

## Ikonok és illusztrációk

- Ikonok: soron belüli SVG, 1.8–2 px vonalvastagság, `currentColor`, 16–20 px.
- Illusztrációk: lapos, vektoros figurák (SVG). Minden figurának van piros és kék változata, a séma
  szerint cserélődnek. A teljes lista: [04-grafikak.md](04-grafikak.md).
- Zászlók: SVG, 22 × 16 px, 3 px lekerekítéssel és 1 px-es halvány körvonallal.

## Hang és szöveg

- Tegező, barátságos, de nem bizalmaskodó („Intră în cont”, „Lépj be”, „Log in”).
- A gombok igével kezdődnek. Nincs „OK”, „Submit”.
- A hibaüzenet megmondja, mi a teendő („Introdu o adresă de e-mail validă”), és nem hibáztat.
- A belépési cím semleges, mert a látogató lehet, hogy először jár itt: **Bine ai venit / Üdvözlünk! / Welcome**.

## Hozzáférhetőség

- Minden mezőnek látható címkéje van (lebegő címke), a placeholder nem helyettesíti.
- Fókusz: `:focus-visible` esetén 3 px-es, szerepszínű körvonal, 2 px távolsággal.
- A szerepváltó `radiogroup`, nyilakkal is kezelhető. A menük Escape-re és a fókusz kilépésére bezárulnak.
- Hibánál a fókusz az első hibás mezőre ugrik, a hibaüzenet `aria-describedby`-jal kapcsolódik.

### Kontraszt (WCAG 2.1)

| Szöveg / háttér | Arány | AA normál szöveg (4.5) | AA nagy szöveg (3.0) |
|---|---|---|---|
| `--ink` fehéren | 15.83 | ✅ | ✅ |
| `--muted` fehéren | 7.48 | ✅ | ✅ |
| fehér `#2B64FF`-n (munkáltató gomb) | 4.81 | ✅ | ✅ |
| fehér `#E42D4A`-n (jelölt gomb, hover) | 4.40 | ❌ | ✅ |
| fehér `#E1415A`-n (fejléc gomb) | 4.11 | ❌ | ✅ |
| fehér `#FB3C59`-n (jelölt gomb) | 3.56 | ❌ | ✅ |
| `#FB3C59` `#F4F7FD`-n (jelölt link a kártyán) | 3.32 | ❌ | ✅ |
| `#7A8291` fehéren (halvány segédszöveg) | 3.87 | ❌ | ✅ |
| placeholder `#9AA1AE` fehéren | 2.60 | ❌ | ❌ |
| fehér `#10B981`-en (zöld címke a kártyán) | 2.54 | ❌ | ❌ |

A 16 px-es, 600-as gombszöveg nem számít „nagy szövegnek” (ahhoz 18.66 px félkövér kell),
ezért a piros gombok elmaradnak az AA szinttől.

## Ismert hiányosságok

1. **Piros gomb kontrasztja.** A jelölt gomb `#FB3C59` alapon 3.56. Javaslat: gombnál `#D92846`
   (≈ 4.6), a színpadon maradhat a világosabb árnyalat.
2. **Placeholder és halvány szöveg.** `#9AA1AE` → legalább `#737A88`.
3. **Mobil belső margó.** A 600 px alatti szabályt egy későbbi felülírás elnyomja, ezért mobilon is
   32 / 38 / 26 px marad az űrlapkártya margója. Szándékosan nem javítottuk, mert látható változás lenne.
4. **A CSS rétegzett.** Az `auth.css` iterációk naplója: a későbbi blokkok felülírják a korábbiakat
   (`/* v96: … */`, `/* v113: … */`). Működik, de nehéz benne eligazodni. Élesítés előtt érdemes
   összevonni, a tokeneket egy helyre gyűjteni.
