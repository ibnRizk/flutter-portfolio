# Mohamed Ezzat — Flutter Developer Portfolio

A one-page CV and portfolio site showing 20+ published Flutter apps, with a downloadable CV and a working contact form.

**Live:** https://mohamedezzat5.github.io/flutter-portfolio/

![Portfolio screenshot](screenshot.png)

> The repo is named `flutter-portfolio` because it showcases Flutter work. The site itself is built with **React + Vite**, not Flutter.

## Features

- **Sections:** Home, About, Projects, Skills, Contact, with smooth-scroll navigation and a mobile menu
- **Project cards** with Google Play / App Store links, featured highlighting, and status badges
- **Dark / light mode** toggle (dark by default)
- **Contact form** that sends email through [EmailJS](https://www.emailjs.com/), plus WhatsApp, email, phone and LinkedIn links
- **Downloadable CV** (`src/assets/mohamed-ezzat-cv.pdf`)
- Animations with Framer Motion; UI components from [shadcn/ui](https://ui.shadcn.com/) (Radix + Tailwind)
- Automatic deployment to GitHub Pages on every push to `main`

## Tech stack

| Area       | Tools                                   |
| ---------- | --------------------------------------- |
| Framework  | React 19, Vite 6                        |
| Styling    | Tailwind CSS 4, shadcn/ui (new-york), `tw-animate-css` |
| Animation  | Framer Motion                           |
| Icons      | lucide-react, react-icons               |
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

> Both `package-lock.json` and `pnpm-lock.yaml` are committed. CI uses **npm** (`npm ci`), so keep `package-lock.json` up to date when changing dependencies.

## Project structure

```
├── index.html              # HTML shell, meta tags, Google Font (Outfit)
├── vite.config.js          # React + Tailwind plugins, "@" alias, base path
├── components.json         # shadcn/ui config
├── public/                 # Favicons (served as-is)
├── src/
│   ├── main.jsx            # Entry point + error boundary
│   ├── App.jsx             # The whole page: data, sections, contact logic
│   ├── App.css / index.css # Theme variables and custom styles
│   ├── assets/             # Project images, screenshots, CV PDF
│   ├── components/ui/      # shadcn/ui components
│   ├── hooks/              # use-toast, use-mobile
│   └── lib/utils.js        # cn() class-name helper
└── .github/workflows/deploy.yml
```

## Customizing content

Almost everything lives in [`src/App.jsx`](src/App.jsx).

### Add or edit a project

1. Put the image in `src/assets/` and import it at the top of `App.jsx`:
   ```js
   import myAppImage from './assets/my-app.jpg';
   ```
2. Add an entry to the `projects` array:
   ```js
   {
     title: "My App: Short Tagline",
     description: "**Problem:** ... **Solution:** ... **Impact:** ...", // **Label:** is shown in bold
     technologies: ["Flutter", "Bloc", "Firebase"],
     status: "Published",            // optional badge
     googlePlay: "https://play.google.com/store/apps/details?id=...",
     appStore: "https://apps.apple.com/app/id...",
     image: myAppImage,
     imageFit: 'logo',               // optional: use for logos instead of full-bleed covers
     isFeatured: true                // highlights the card
   }
   ```

### Other content

| What                     | Where in `App.jsx`                                 |
| ------------------------ | -------------------------------------------------- |
| Skills                   | `strategicSkills` array                            |
| WhatsApp number / text   | `waNumber`, `waText`                               |
| Email, phone, LinkedIn   | Contact section and footer links                   |
| CV file                  | `resumePdf` import (replace `src/assets/mohamed-ezzat-cv.pdf`) |
| Page title / description | `index.html`                                       |

### Contact form (EmailJS)

The form calls `emailjs.send(serviceId, templateId, params, { publicKey })` in `App.jsx`. To use your own EmailJS account, replace the service ID, template ID and public key there. The template receives `name`, `email`, `phoneNumber`, `message`, `title`, `time` and `reply_to`.

EmailJS public keys are meant to be used in the browser. To limit abuse, restrict allowed origins in your EmailJS dashboard.

## Deployment

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and deploys to GitHub Pages on every push to `main` (or a manual run from the Actions tab).

To set it up on a fork:

1. In **Settings → Pages**, set **Source** to **GitHub Actions**.
2. If the repo name is not `flutter-portfolio`, change `base` in `vite.config.js` to `'/<your-repo-name>/'`.
3. Push to `main`.

## Contact

- LinkedIn: [Mohamed Ezzat](https://www.linkedin.com/in/mohamed-e-6a99a0224/)
- Email: mohammed.ezzatt00@gmail.com
