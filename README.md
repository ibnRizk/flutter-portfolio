# Mohamed Ezzat — Flutter Developer Portfolio

A one-page CV and portfolio site showing 20+ published Flutter apps, with a downloadable CV and a working contact form.

**Live:** https://mohamedezzat5.github.io/flutter-portfolio/

![Portfolio screenshot](screenshot.png)

> The repo is named `flutter-portfolio` because it showcases Flutter work. The site itself is built with **React + Vite**, not Flutter.

## Features

- **Home:** animated hero with a rotating fan of real app screens, store stats (installs, ratings), an app marquee, stacked case-study cards, a filterable index of every app, an about/toolbox bento and a contact section
- **A landing page for every app** at `/work/<slug>`: hero, App Store / Google Play buttons, install and rating stats, a screenshot gallery, case study or highlights, tech stack, related apps, a call to action and a link to the next app
- **Real store assets:** icons and screenshots pulled from Google Play (`public/apps/<slug>/`)
- **Contact form** through [EmailJS](https://www.emailjs.com/), plus WhatsApp, email, phone and LinkedIn
- Smooth scrolling (Lenis), Framer Motion animations, respects reduced-motion
- Automatic deployment to GitHub Pages on every push to `main`

## Tech stack

| Area       | Tools                                   |
| ---------- | --------------------------------------- |
| Framework  | React 19, Vite 6, React Router 7        |
| Styling    | Tailwind CSS 4, fonts: Geist, Geist Mono, Instrument Serif |
| Animation  | Framer Motion, Lenis                    |
| Email      | @emailjs/browser                        |
| Hosting    | GitHub Pages via GitHub Actions         |

## Getting started

Requires **Node.js 20+**.

```bash
git clone https://github.com/MohamedEzzat5/flutter-portfolio.git
cd flutter-portfolio
npm install --legacy-peer-deps   # same flag CI uses
npm run dev
```

Open the URL Vite prints, e.g. `http://localhost:5173/flutter-portfolio/` (the `/flutter-portfolio/` base path is required).

### Scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the dev server with hot reload |
| `npm run build`   | Production build into `dist/`        |
| `npm run preview` | Serve the built `dist/` locally      |
| `npm run lint`    | Run ESLint                           |

> CI uses **npm** (`npm ci`), so keep `package-lock.json` up to date when changing dependencies.

## Project structure

```
├── index.html                  # HTML shell, meta tags, Google Fonts
├── public/apps/<slug>/         # App icons and screenshots (served as-is)
├── scripts/
│   ├── fetch-store.mjs         # Downloads icons, screenshots and stats from the stores
│   └── optimize-store.py       # Shrinks the downloaded images, records their sizes
├── src/
│   ├── main.jsx                # Router: "/" and "/work/:slug"
│   ├── index.css               # Theme tokens and custom styles
│   ├── data/projects.js        # Every app: name, tagline, copy, features, stack, store links, accent colour
│   ├── data/store.json         # Generated: icon, screenshots, installs, rating per app
│   ├── lib/site.js             # Contact details, CV, asset helpers
│   ├── components/             # Layout (nav, footer, smooth scroll) and shared UI bits
│   └── pages/                  # Home, AppPage (per-app landing page), NotFound
└── .github/workflows/deploy.yml
```

## Customizing content

### Add or edit an app

1. Add an entry to `projects` in [`src/data/projects.js`](src/data/projects.js) with a unique `slug`, copy, `features`, `stack`, store links and an `accent` colour. Add `problem` / `solution` / `impact` to turn its page into a case study.
2. Pull its store assets:
   ```bash
   node scripts/fetch-store.mjs <slug>
   python3 scripts/optimize-store.py
   ```
   Or drop `icon.webp` and screenshots into `public/apps/<slug>/` and list them in `src/data/store.json` yourself.
3. To feature it in the big stacked cards on the home page, add the slug to `featured`.

### Other content

| What                     | Where                                    |
| ------------------------ | ---------------------------------------- |
| Email, phone, LinkedIn, WhatsApp, CV | `src/lib/site.js`            |
| Expertise and toolbox    | `EXPERTISE`, `TOOLS` in `src/pages/Home.jsx` |
| EmailJS IDs              | `Contact` in `src/pages/Home.jsx`        |
| Page title / description | `index.html`                             |

GitHub Pages has no server-side routing, so the build copies `index.html` to `404.html`; that is what makes `/work/<slug>` links work when opened directly.

## Deployment

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and deploys to GitHub Pages on every push to `main` (or a manual run from the Actions tab).

To set it up on a fork:

1. In **Settings → Pages**, set **Source** to **GitHub Actions**.
2. If the repo name is not `flutter-portfolio`, change `base` in `vite.config.js` to `'/<your-repo-name>/'`.
3. Push to `main`.

## Contact

- LinkedIn: [Mohamed Ezzat](https://www.linkedin.com/in/mohamed-e-6a99a0224/)
- Email: mohammed.ezzatt00@gmail.com
