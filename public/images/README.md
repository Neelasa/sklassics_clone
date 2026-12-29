# Sklassics Image Assets

The `live/` folder contains image assets captured from the live Sklassics site and used across the home and inner pages.

## Structure

- `live/cat-*` — home page category card images
- `live/ai-*`, `live/w*`, `live/d*`, `live/p*`, `live/h*`, `live/design*` — AI projects, works, web designs, profiles, wedding platforms, and wedding templates
- `live/logo-CeaCGS1r.png` — navigation logo
- `live/logo_footer-A4_yX15d.png` — footer logo
- `live/company-office-*`, `live/team-*`, `live/workshop-*`, `live/office-reception-*`, `live/coding-workshop-*`, `live/training-session-*`, `live/award-ceremony-*` — About page gallery images

Additional public assets:

- `/logo.png` — site icon / logo
- `/favicon.svg` and `/icons.svg` — legacy starter icons

All page content and image paths are sourced from `src/data/homeData.js` and `src/data/pagesData.js`. If an image path is unavailable, `PlaceholderImage` renders a themed gradient fallback automatically.
