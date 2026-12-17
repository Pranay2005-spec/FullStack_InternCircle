# Kanso Pricing Page

A three-plan pricing section with monthly/yearly toggle, a highlighted Popular plan, and hover effects.

## What's here

- `index.html` — markup with plan data in data attributes
- `style.css` — tokens, grid layout, hover lifts, responsive rules
- `app.js` — billing toggle, price swapping, plan reorder, trial dialog
- `assets/fonts/` — self-hosted Instrument Serif + Manrope (SIL OFL)
- `screenshots/` — monthly, yearly, mobile, hover, dialog captures

## Plans

| Plan | Monthly | Yearly |
|------|--------:|-------:|
| Starter | $12 | $115 |
| Pro | $29 | $278 |
| Team | $79 | $758 |

Yearly is roughly 20% cheaper. Pro is the Popular plan; Team carries a Best Value ribbon.

## Run locally

```bash
python -m http.server 4173
```

Then open http://127.0.0.1:4173/

No build step needed.

## Live

https://pranay2005-spec.github.io/FullStack_InternCircle/

## Notes

- All prices and copy are fictional.
- Toggle uses real `<button>` elements with `aria-pressed`.
- Hover lift (`translateY(-6px)`) respects `prefers-reduced-motion`.
- Below 800px cards stack; Popular moves first in DOM order.
- Dialog is native `<dialog>` with focus trap and ESC/backdrop close.