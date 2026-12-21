# 04 – Graphics

All graphics live in `assets/`. The illustrations are vectors (SVG), so they stay sharp at any size and can be
edited in a text editor or by dropping them into Figma or Illustrator. There is no separate Figma file: the SVGs
themselves are the source.

## Graphics in use

### Logo and icons

| File | Size | Where |
|---|---|---|
| `logo.png` | 8000 × 1458 px | Header (48 px tall, 30–40 px on smaller screens). High resolution, fine for print. |
| `google.svg` | 20 × 21 | "Autentificare cu Google" button |
| `linkedin.svg` | 20 × 20 | "Autentificare cu LinkedIn" button |
| `flag-ro.svg` | 3:2 | Language menu (cropped to 22 × 16 px) |
| `flag-hu.svg` | 3:2 | Language menu |
| `flag-en.svg` | 2:1 | Language menu |

The other icons (eye, arrow, envelope, role switch icons, showcase card tabs) are inline SVG in the components:
24 × 24 grid, `stroke="currentColor"`, 2 px stroke, round caps.
The check and cross of the password rules and the checkbox tick are data URIs in the CSS.

### Stage – scenery

| File | viewBox | Where |
|---|---|---|
| `cloud.svg` | 240 × 120 | Clouds on the stage (5 of them, `.cloud.k1–k5`) and under the office tower |
| `rocket.svg` | 160 × 160 | Candidate stage, top left |

### Stage – figures

Every figure has two colour versions. In the default "swap" scheme (red candidate stage, blue employer stage) the
file in the right-hand column is loaded; with `?colors=classic`, the one on the left. The `BLUE` table in
`StagePanel.js` does the swap.

| Role | Classic scheme | Swap scheme (default) | viewBox | What |
|---|---|---|---|---|
| Candidate | `candidate-man.svg` | `candidate-man-blue.svg` | 393 × 729 | Male job seeker |
| Candidate | `candidate-woman-red.svg` | `candidate-woman-blue.svg` | 193 × 539 | Female job seeker |
| Employer | `employer-woman-solo.svg` | `employer-woman-solo-light.svg` | 250 × 415 | HR woman, left |
| Employer | `employer-man-solo.svg` | `employer-man-solo-light.svg` | 240 × 445 | Manager, right |
| Employer | `employer-tower.svg` | `employer-tower-light.svg` | 186 × 308 | Office tower in the background |

In the "blue" versions the clothes are DreamJobs blue, so the figure stands out on the red stage. The "light"
versions are paler, so they do not blend into the blue stage.

## Unused graphics

These files are in the folder, but the current page does not load them. They are leftovers from earlier
iterations; keep them for alternative layouts, or delete them before going to production.

| File | viewBox | What |
|---|---|---|
| `candidate-register.svg` | 183 × 682 | Standing woman in a red dress, for an earlier registration layout |
| `candidate-register-blue.svg` | 183 × 682 | The same in a blue dress |
| `candidate-woman.svg` | 101 × 376 | Woman in a blue dress holding a mug (earlier, smaller crop) |
| `candidate-woman-cv.svg` | 200 × 545 | Woman holding a CV, waving |
| `employer-man.svg` | 450 × 957 | Manager with an office tower on a cloud (earlier, larger composition) |
| `employer-woman.svg` | 509 × 671 | HR woman in front of clouds (earlier composition) |
| `cloud-small.svg` | 180 × 65 | Smaller cloud |
| `shop-cloud.svg` | 358 × 183 | Shop on a cloud (earlier employer scenery) |
| `avatar-recruiter.png` | 61 × 61 px | Recruiter avatar, for an earlier showcase card |

## Showcase card

The card content (CV, jobs, map, salary calculator, candidates, CV database, chart) is not an image but HTML and
CSS, so it is translatable and sharp. The map dots are in `map-data.js`.

## Screenshots (zip package only)

2x images in the `design/screenshots/` folder:

| File name | What |
|---|---|
| `login-*` / `register-*` | Page × role × viewport (desktop 1440, laptop 1280, tablet 1024, mobile 390) in Romanian; desktop also in Hungarian and English |
| `state-*` | Errors, busy submit, prototype notice, visible password, password rules, open menus |
| `variant-*` | `?colors=classic` and the `?bg=` background variants, for both roles |
| `showcase-candidate-1…6`, `showcase-employer-1…7` | Every scene of the showcase cards |

## Adding a graphic

1. Export it as SVG with the `viewBox` tight around the drawing (the CSS sets the width).
2. For a role figure, make both a classic and a swap version and add the pair to the `BLUE` table in `StagePanel.js`.
3. If a file's content changes but its name does not, add a version to the URL (`cloud.svg?v=109`) so browsers
   do not keep the old one.
