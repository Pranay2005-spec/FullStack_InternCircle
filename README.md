# Kanso — Three-plan pricing section

A responsive pricing page for **Kanso**, a fictional workspace for projects, notes, and teams. It features three plans, a Monthly/Yearly billing toggle, a highlighted **Popular** plan, a **Best value** ribbon, smooth hover effects, and a demo trial dialog.

- **Live page:** https://pranay2005-spec.github.io/FullStack_InternCircle/
- **Code:** https://github.com/Pranay2005-spec/FullStack_InternCircle

## Pricing (USD, illustrative)

| Plan | Monthly | Yearly | Equivalent monthly | Saving vs. monthly | Ribbon |
| --- | ---: | ---: | ---: | ---: | --- |
| Starter | $12/mo | $115/yr | ~$9.58/mo | 20.1% | — |
| Pro | $29/mo | $278/yr | ~$23.17/mo | 20.1% | **Popular** |
| Team | $79/mo | $758/yr | ~$63.17/mo | 20.0% | **Best value** |

Every yearly price is about 20% lower than paying the monthly price for 12 months. All names, prices, and copy are made up for this exercise; there are no real company logos or prices.

**Pro is Popular** because it unlocks unlimited projects and collaboration for teams at a price that still feels accessible. **Team is Best value** for studios that need unlimited seats, client spaces, approvals, and reporting.

## What's implemented

- **Billing toggle:** real `<button>` elements with `aria-pressed`; the active state, prices, period labels, billing notes, hint copy, and a screen-reader live announcement all update on click. The active button has a sliding thumb.
- **Data lives in HTML:** each price has `data-monthly` and `data-yearly`. Period labels, notes, hints, and announcements are also data attributes, so `app.js` contains no plan prices or repeated numeric prices.
- **Three cards:** CSS Grid with three columns at 800px and wider, rounded corners, layered soft shadows, generous padding, and five features per plan.
- **Highlighted Popular plan:** wider centre column, extra padding, taller card, 2px lime border, dark pine gradient, and a lime ribbon. Team carries a peach "Best value" ribbon.
- **Hover effects:** under `@media (hover: hover)` and `@media (prefers-reduced-motion: no-preference)`, cards lift with `transform: translateY(-6px)`, gain a stronger shadow, icons tilt, and CTA arrows slide. A `prefers-reduced-motion: reduce` guard removes transforms and animations.
- **CTAs:** every card has a full-width call-to-action button. Clicking one opens an accessible native `<dialog>` pre-filled with that plan's current billing period and price. The demo sign-up validates an email and confirms clearly that no real account or charge was created.
- **Responsive:** below 800px the cards stack in one column, and JavaScript moves the Popular card first in the DOM as well as visually so reading and focus order match. Tested at 320, 360, 768, 799, 800, 900, 1024, 1280, and 1440px. At 360px and 768px the Popular card is first.
- **Accessibility:** skip link, semantic landmarks, one visible `h2` for the pricing section, `h3` plan names, real buttons, visible 3px focus outlines (lime inside the dark Popular card), 4.5:1+ text contrast, keyboard-operable toggle and dialog, Escape/backdrop close, focus return to the opener, and a reduced-motion mode.

## Files

```
index.html          page markup, plan data, icons, dialog
style.css           design tokens, fonts, layout, motion, responsive rules
app.js              billing toggle, price swapping, plan order, trial dialog
assets/fonts/       self-hosted Instrument Serif + Manrope (SIL OFL, licences included)
screenshots/        monthly, yearly, hover, dialog, and responsive captures
```

## Run locally

Open the folder in VS Code and use **Live Server**, or run a tiny static server:

```powershell
python -m http.server 4173
# visit http://127.0.0.1:4173/
```

No build step or external network requests are needed at runtime — fonts are self-hosted.

## Verification

- **Nu HTML Checker:** 0 errors.
- **axe-core:** 0 violations on monthly, yearly, mobile, and all dialog states.
- **Contrast:** all text pairs pass 4.5:1 (lowest used: muted text on the warm background at ~5.4:1; accent text on cream at ~4.7:1).
- **Layout:** no horizontal overflow from 320px to 1440px; 3 columns at ≥800px, single column with Popular first below 800px.
- **Motion:** with reduced motion emulated, hovered cards compute `transform: none` and transitions/animations are reduced to `0.01ms`.

## Screenshots

| Monthly (1280px) | Yearly (1280px) |
| --- | --- |
| ![Monthly billing view](screenshots/monthly-1280.png) | ![Yearly billing view](screenshots/yearly-1280.png) |

| Monthly (360px) | Yearly (360px) |
| --- | --- |
| ![Monthly billing on mobile](screenshots/monthly-360.png) | ![Yearly billing on mobile](screenshots/yearly-360.png) |

Also in [`screenshots/`](screenshots/): tablet views at 768px, a hover state, and the demo trial dialog.

## Publishing

GitHub Pages serves this repository from the root of `main`, so pushing to `main` updates the live page at https://pranay2005-spec.github.io/FullStack_InternCircle/.
