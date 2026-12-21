# 02 – Components

The anatomy, states and file of every UI element. The Vue components live in `assets/app/components/`, their
styles in `assets/auth.css`. The class names come from the original prototype and the CSS depends on them, so
rename them only together with the CSS.

```
App
├── SiteHeader            header: logo, menu, employer menu, language menu, burger
│   └── EmployerLinks     the six employer links
└── main.page
    ├── AuthColumn        left column
    │   ├── RoleSwitch    Candidat | Angajator
    │   ├── LoginForm     or RegisterForm
    │   │   ├── AuthField (× n)
    │   │   └── PrimaryButton
    └── StagePanel        right-hand coloured stage
        ├── ShowcaseCandidate  (6 scenes)
        │   └── RoMap
        └── ShowcaseEmployer   (7 scenes)
            └── RoMap
```

---

## Header – `SiteHeader.js`

**Anatomy:** `.top` (75 px tall, white, bottom border) → logo · `.site-nav` menu items · "Pentru angajatori"
dropdown (`.emp-dd`) · language menu (`.lang`) · right-hand `.top-r` (label + button to the other page) · `.burger`.

| Element | States |
|---|---|
| Menu item | rest `--ink`; hover `#E1415A`. A red "NOU" badge next to "CV-Generator". |
| Employer menu (`.emp-trigger` + `.emp-pop`) | closed / open. Opens on click; closes on an outside click, on Escape and when focus leaves it. |
| Language menu (`.lang-btn` + `.lang-pop`) | closed / open. The list is `menu` / `menuitemradio`; the selected item has `aria-checked="true"`. |
| `.top-r` button | login: "Creează cont →" (solid role colour); registration: "Intră în cont" (outlined). |
| Burger | Shown below 1159 px; `.site-menu` opens the menu items and the employer links. |

**Behaviour:** switching language is instant, with no page load. If the URL has `?lang=`, it is updated too.
Links point to the dreamjobs.ro address for the current language.

## Employer links – `EmployerLinks.js`

Six links, in the dropdown on desktop and in the burger menu on small screens:
Acces platformă · **Prețuri** (emphasised, `.emp-strong`) · Talent360 · Lovable Workplaces ·
"Intră în cont" (outlined button, `.emp-btn-o`) · "Creează cont" (red button, `.emp-btn-r`).
The pricing page opens in the same tab, the others in a new one.

---

## Form column – `AuthColumn.js`

`.form-col` → `.form-wrap` (the card: max 560 px, `#F4F7FD` background, 24 px radius). Order:

1. **Heading** (h1) – login: "Bine ai venit", registration: "Creează-ți contul".
2. **Subtitle** (`.lede`) – depends on the role.
3. **Role switch**
4. **Social buttons** (`.soc`) – LinkedIn, Google. 48 px, white, outlined; the border darkens on hover.
5. **Divider** (`.or`) – "sau cu adresa de e-mail", with a line on each side.
6. **Form**
7. **Footer** (`.signup`) – link to the other page; the `#candidate` / `#employer` hash carries the role over.

Text with the `.sw` class fades out on role switch and comes back with the new copy.

## Role switch – `RoleSwitch.js`

A `radiogroup` with two `radio` buttons. A role-coloured thumb (`.thumb`) slides under the selected button.
On top of it sits a white copy of the labels (`.hi`), clipped to the thumb, so the text is white exactly where
the colour is, even mid-slide.

| State | Look |
|---|---|
| Selected | role-coloured thumb, white icon and label |
| Not selected | white, `--ink` label, `--muted` icon |
| Focus | 3 px outline in the role colour |

Keys: Tab lands on the selected button (roving tabindex), the arrow keys switch.
Below 1200 px the sub-label (`small`) is hidden.

## Text field – `AuthField.js`

`.f` → `.in` → `input` + floating label (`label.fl-l`) [+ eye button] → error line (`p.err`) [+ slot].

| State | Look |
|---|---|
| Empty | label inside the field, 16 px, `--muted` |
| Focused / filled | the label moves up onto the border and shrinks; role-coloured border with a soft ring |
| Invalid (`.bad`) | red border (`--err`), 13 px red error message below |
| Disabled | not shown (the company field is collapsed for candidates) |
| Password | eye button on the right (`.eye`), `aria-pressed`; when pressed, a crossed eye and the visible password |

The error message has `role="alert"`, and the `input` points to it with `aria-describedby`. `aria-invalid` is set
only after the first check.

**Validation flow** (`form.js`): no errors while typing, unless the field has already been checked (then the error
disappears as soon as the value is valid). On blur the field is checked if it has a value. On submit every field
is checked and focus jumps to the first invalid one.

## Login form – `LoginForm.js`

Email · Password · row: "Ține-mă minte" checkbox and "Ai uitat parola?" link · Primary button ·
"Intră cu un cod primit pe e-mail" (`.code-btn`, 50 px, outlined, role-coloured text) · status line.

## Registration form – `RegisterForm.js`

Company name (employers only, in a collapsing row) · Last name + First name in one row (`.two`) · Email ·
Password + rule list · Repeat password · Terms checkbox · Primary button · status line.

**Password rules** (`.pw-rules`): at least 8 characters, an upper-case letter, a lower-case letter, a number,
a special character. Each has a circle in front; when met, a green check and the `--ok` colour. After a submit
the unmet rules turn red.

**Terms:** the text contains two links (Termeni și condiții, Politica de confidențialitate); in the prototype
they go nowhere.

## Primary button – `PrimaryButton.js`

52 px, solid role colour, white 16 px / 600 label, arrow on the right. Shadow: `0 6px 18px` role colour at 28 %.

| State | Look |
|---|---|
| Hover | `--accent-h`, the button lifts by 1 px |
| Pressed | shrinks to 98 % |
| Busy (`.busy`) | a spinner replaces the arrow, the button is disabled (1.2 s) |
| After | status line: "Prototip: formularul nu este conectat încă." |

---

## Stage – `StagePanel.js`

`.stage` (right-hand column, hidden below 900 px) → heading (h2) + perks list (`.perks`, with round check marks) →
figures (`.fig`) + disc (`.disc`) + clouds + showcase card.

| Role | Figures |
|---|---|
| Candidate | a man and a woman (rocket, clouds); a different arrangement on registration |
| Employer | a woman and a man on either side, an office tower behind; the card sits between them |

In the swap scheme the blue / light versions of the figures are loaded (see [04-graphics.md](04-graphics.md)).
For employers, `useCardFit` shrinks the card until it no longer overlaps the figures' hands.

## Showcase card – `ShowcaseCandidate.js`, `ShowcaseEmployer.js`

A white card (`.sx`), 300 px wide, 20 px radius, zoomed 1.3×. A row of icon tabs on top (`.sx-tabs`); the active
tab has a light red fill, and a red progress bar below fills up in 4 s.
**For both roles the card uses the DreamJobs brand red** (`#E1415A`), not the role colour.

**Candidate (6 scenes):** CV generator · Cover letter · Jobs for you · Jobs across the country (map) ·
Company profile with rating · Salary calculator.

**Employer (7 scenes):** Company profile · New job ad (written with AI) · National reach (map) ·
Included promotion · Candidates (match rings) · CV database · Job ad performance.

In the CV database scene the locked candidates' names and initials are blurred (a soft text shadow, not
`filter: blur`), while the circle and the lock stay sharp. The first row "unlocks" after about 2.5 s.

Scene changes: a shared 4 s counter (`showcase.js`); it restarts on role switch and pauses in a background tab.
With reduced motion only the first scene is shown.

## Map – `RoMap.js`

A dotted map of Romania (`viewBox 0 0 186 132`, 1.55 px dots) with pulsing city pins
(`--x`, `--y`, `--s` delay). Data: `map-data.js`.
