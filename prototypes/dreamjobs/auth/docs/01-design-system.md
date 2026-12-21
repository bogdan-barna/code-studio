# 01 – Design system

The visual rules of the DreamJobs login and registration screens. Every value was measured on the working
page (1440 px wide viewport, default settings), not estimated from a mockup. Machine-readable versions:
[`../design/tokens.json`](../design/tokens.json) and [`../design/tokens.css`](../design/tokens.css).
Visual version: [`../design/index.html`](../design/index.html) (live: https://codestudiohub.vercel.app/prototypes/dreamjobs/auth/design/).

## Principles

1. **One login, two doors.** Candidates and employers sign in on the same page. The role switch does not load
   a new page: it recolours the interface and swaps the copy, the illustration and the showcase card.
   The choice is always visible and can be undone with one click.
2. **Colour tells you who you are.** The role colour (accent) is the only strong colour on the page. The primary
   button, focus, selected states and the right-hand stage carry it. Everything else is neutral.
3. **Calm, direct voice.** Short sentences, an offer rather than a command. No stacked exclamation marks,
   no marketing copy next to the form.
4. **The form is the lead.** The left column is white and simple. The colourful, moving part lives on the
   right-hand stage, which disappears on mobile.
5. **All three languages are equal.** Romanian is the default; the Hungarian and English copy is written for its
   readers, not translated word for word. The layout must fit the longest text (usually Romanian).

## Colour

### Neutrals (same for both roles)

| Token | Value | Use |
|---|---|---|
| `--ink` | `#1E2328` | Headings, body text, field values |
| `--ink2` | `#1B1F27` | Showcase card text |
| `--muted` | `#50555F` | Subtitle, helper text, links at rest |
| `--mu` | `#6B7280` | Secondary text on cards |
| `--line` | `#CDD2E1` | Field borders |
| `--ln` | `#EEF0F4` | Dividers inside cards |
| `--track` | `#EEF1F6` | Role switch track, progress bars |
| `--field` | `#FFFFFF` | Field background |
| form card background | `#F4F7FD` | The login / registration panel |
| form card border | `#E6EBF5` | |
| `--ok` | `#14804A` | Met password rule, success |
| `--err` | `#C42B3C` | Error message, invalid field border |

### Role colours

The default is the "swap" scheme (`html.swap`): **candidate = red, employer = blue**.
`?colors=classic` brings back the old scheme.

| Token | Candidate (default) | Employer (default) | Candidate (classic) | Employer (classic) |
|---|---|---|---|---|
| `--accent` | `#FB3C59` | `#2B64FF` | `#1E64E1` | `#E1415A` |
| `--accent-h` (hover) | `#E42D4A` | `#1F52E6` | `#1752BE` | `#C8324B` |
| `--accent-soft` | `#FDECEF` | `#E9F0FC` | `#E9F0FC` | `#FDECEF` |
| `--stage` | `#FB3C59` | `#2B64FF` | `#1E64E1` | `#E1415A` |
| `--stage-disc` (disc behind the figure) | `#FF5470` | `#3D72FF` | `#3A78EA` | `#E85A70` |

The header uses the pink of the live dreamjobs.ro site (`#E1415A`, darker shade `#C8324B`): menu hover colour,
the employer menu label, the "NOU" badge and the red button in the employer menu. It does not change with the role.

Role-bound helpers on the showcase card: `--r` (= accent), `--rs` (light fill), `--rb` (light border),
`--rbg` (very light fill).

### Stage background variants (`?bg=`)

| Variant | Description |
|---|---|
| `fade` (default) | Solid role colour at the top, fading to white towards the bottom. The disc is 45 % white. |
| `color` | Solid role colour with a soft diagonal light. |
| `pastel` | 9 % role colour on white, dark text. The check marks are solid role colour. |
| `muted` | 80 % role colour mixed with charcoal (`#1E2328`). Quieter. |
| `charcoal` | Candidate: charcoal stage (`#1E2328`) lit with the role colour. Employer: same as `color`. |

## Typography

One family: **Poppins** (Google Fonts, 400 / 500 / 600), fallback `system-ui, sans-serif`.

| Role | Size / line height | Weight | Note |
|---|---|---|---|
| Stage heading (h2) | `clamp(36px, 3.3vw, 50px)` / 1.12 | 600 | 47.5 px at 1440 px; smaller on registration (38.9 px) |
| Form heading (h1) | 30 px / 1.15 | 600 | "Bine ai venit" / "Üdvözlünk!" / "Welcome" |
| Perks list | 18 px / 1.55 | 400 | 16 px on registration |
| Body, fields | 16 px / 1.55 | 400 | |
| Primary button | 16 px | 600 | |
| Email-code button | 15 px | 600 | |
| Role switch label | 15 px | 600 | |
| Social buttons | 14 px | 500 | |
| Header menu items | 14 px | 400 | |
| Helper text, errors, footer | 13 px | 400 | |
| Badge | 11 px | 600 | upper case |
| "NOU" badge | 9 px | 600 | in the header menu |

Rule: at most three weights per page (400, 500, 600). No italics.

## Spacing

A 4-based scale; the most common values: **4 · 6 · 8 · 10 · 12 · 14 · 16 · 18 · 20 · 24 · 28 · 32 · 38**.

- Between fields: 14–16 px. Two fields in a row (`.two`): 14 px gap.
- Form card padding: 32 px top, 38 px sides, 26 px bottom.
- Form card max width: 560 px.

## Shapes (size and radius)

| Element | Height | Radius |
|---|---|---|
| Text field | 56 px | 12 px |
| Primary button | 52 px | 12 px |
| Email-code button | 50 px | 12 px |
| Social button | 48 px | 12 px |
| Role switch | 56–64 px | 14 px (buttons: 12 px) |
| Form card | – | 24 px |
| Showcase card | 300 px wide, zoomed 1.3× | 20 px |
| Dropdowns | – | 18 / 20 px |
| Header | 75 px | – |

## Shadows

| Name | Value | Where |
|---|---|---|
| Primary button | `0 6px 18px` accent at 28 % | Button at rest |
| Dropdown | `0 18px 40px rgba(18,29,36,.14)` | Employer menu, language menu |
| Showcase card | `0 24px 50px -20px rgba(30,35,40,.28)` + 1 px outline | On the pastel background |

Depth comes mainly from borders; shadows are reserved for floating elements.

## Breakpoints

| Width | What changes |
|---|---|
| ≥ 1520 px | Header menu items are 16 px; the "Nu ai cont?" label shows next to the sign-up button |
| 1160–1519 px | The header label is hidden; below 1300 px smaller logo and padding |
| ≤ 1159 px | Header menu items move into the burger menu |
| ≤ 1200 px | The role switch sub-label is hidden, buttons become 56 px tall |
| ≤ 1100 px | One stage chip is hidden, the figures move closer |
| ≤ 900 px | Single column, the stage is hidden |
| ≤ 600 px | Mobile: full-width form |
| ≤ 420 px | Small phone: tighter role switch |

The showcase card zoom steps down with viewport width and height: 1.3 → 1.1 (< 1600 px wide or < 880 px tall)
→ 0.92 (< 1440 / 800) → 0.82 (< 1300 / 720). On top of that, `useCardFit` (`StagePanel.js`) fine-tunes it
so the card never overlaps the figures.

## Motion

| Token | Value |
|---|---|
| `--ease` | `cubic-bezier(.22,.8,.24,1)` (quick start, soft landing) |
| `--t` | `480ms` (colour change on role switch) |

- **Role switch:** the colour starts changing at once (480 ms); the copy swaps 180 ms later
  (short fade with a 6 px shift, 200 ms).
- **Showcase card:** a new scene every 4 seconds. The timer pauses while the tab is in the background.
- **Reveals:** 300–380 ms with the same `--ease`.
- **Reduced motion:** with `prefers-reduced-motion: reduce` every transition is 1 ms, all animations are off,
  and the showcase card stays on its first scene.

## Icons and illustrations

- Icons: inline SVG, 1.8–2 px stroke, `currentColor`, 16–20 px.
- Illustrations: flat vector figures (SVG). Every figure has a red-scheme and a blue-scheme version, swapped by
  colour scheme. Full list: [04-graphics.md](04-graphics.md).
- Flags: SVG, 22 × 16 px, 3 px radius and a faint 1 px outline.

## Voice and copy

- Informal "you", friendly but not chummy ("Intră în cont", "Lépj be", "Log in").
- Buttons start with a verb. No "OK", no "Submit".
- Error messages say what to do ("Introdu o adresă de e-mail validă") and never blame the user.
- The login heading is neutral, because the visitor may be new: **Bine ai venit / Üdvözlünk! / Welcome**.

## Accessibility

- Every field has a visible label (floating label); the placeholder never replaces it.
- Focus: with `:focus-visible`, a 3 px outline in the role colour, offset by 2 px.
- The role switch is a `radiogroup` and works with arrow keys. Menus close on Escape and when focus leaves them.
- On a failed submit, focus jumps to the first invalid field; the error is linked with `aria-describedby`.

### Contrast (WCAG 2.1)

| Text / background | Ratio | AA normal text (4.5) | AA large text (3.0) |
|---|---|---|---|
| `--ink` on white | 15.83 | ✅ | ✅ |
| `--muted` on white | 7.48 | ✅ | ✅ |
| white on `#2B64FF` (employer button) | 4.81 | ✅ | ✅ |
| white on `#E42D4A` (candidate button, hover) | 4.40 | ❌ | ✅ |
| white on `#E1415A` (header button) | 4.11 | ❌ | ✅ |
| white on `#FB3C59` (candidate button) | 3.56 | ❌ | ✅ |
| `#FB3C59` on `#F4F7FD` (candidate link on the card) | 3.32 | ❌ | ✅ |
| `#7A8291` on white (faint helper text) | 3.87 | ❌ | ✅ |
| placeholder `#9AA1AE` on white | 2.60 | ❌ | ❌ |
| white on `#10B981` (green badge on the card) | 2.54 | ❌ | ❌ |

16 px / 600 button text does not count as "large text" (that needs 18.66 px bold), so the red buttons fall short of AA.

## Known issues

1. **Red button contrast.** The candidate button is 3.56 on `#FB3C59`. Suggestion: `#D92846` for buttons
   (4.84); the stage can keep the lighter shade.
2. **Placeholder and faint text.** `#9AA1AE` → at least `#6B7280` (4.83, already the `--mu` token).
3. **Mobile padding.** The ≤ 600 px rule is overridden by a later block, so the form card keeps 32 / 38 / 26 px
   padding on mobile too. Left as is on purpose, because fixing it is a visible change.
4. **Layered CSS.** `auth.css` is an iteration log: later blocks override earlier ones (`/* v96: … */`,
   `/* v113: … */`). It works, but it is hard to navigate. Consolidate it and gather the tokens in one place
   before going to production.
