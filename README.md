# Sklassics Clone

A responsive, multi-page **React + Vite** frontend clone of [sklassics.com](https://www.sklassics.com), built to showcase reusable component architecture, client-side routing, dynamic state management, and clean deployment on Vercel.

## Features
- **Multi-Page Client-Side Routing:** Smooth SPA navigation using React Router v7 across 8 dedicated pages with automatic scroll-to-top on route change.
- **Reusable Component Architecture:** Modular components (`Navbar`, `Footer`, `ProjectCard`, `PlaceholderImage`, `ScrollToTop`) driven by centralized data in `src/data/projectsData.js`.
- **Dynamic Content & Safe Fallbacks:** Supports optional remote data fetching from Google Sheets via Google Apps Script (`VITE_PROJECTS_API_URL`) with instant local fallback data.
- **Interactive UI:** Mobile hamburger navigation, active route highlighting, category filtering on project/work showcases, and controlled contact & newsletter forms with validation.
- **SPA Deployment Ready:** Pre-configured with `vercel.json` rewrites to prevent 404 errors on direct route refreshes.

## Pages & Routes
| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | Home | Landing page with hero, stats, service categories, and featured projects |
| `/ai-projects` | AI Projects | Filterable showcase of AI projects |
| `/works` | Works | Portfolio grid of client works |
| `/web-designs` | Web Designs | Web design templates and layouts |
| `/wedding` | Wedding | Wedding platform designs and features |
| `/profiles` | Profiles | Personal portfolio and profile designs |
| `/about` | About | Studio overview, mission, and process |
| `/contact` | Contact | Controlled contact form with validation and optional Web3Forms integration |

## Tech Stack
- **Frontend:** React 19, Vite
- **Routing:** React Router DOM v7
- **Styling:** Responsive CSS with `Playfair Display` and `DM Sans` (Google Fonts)
- **Integrations (Optional):** Web3Forms (contact/newsletter email delivery), Google Apps Script / Google Sheets API
- **Hosting:** Vercel

## Local Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Neelasa/sklassics_clone.git](https://github.com/Neelasa/sklassics_clone.git)
   cd sklassics_clone
