# Nikhil Kaintura — Developer Portfolio

A full-stack developer portfolio designed as a sharp, editorial engineering dossier with **Matte Graphite Dark Mode** (default) and **Warm Editorial Light Mode** toggle. Built with React 19, Vite 8, Tailwind CSS v4, and Framer Motion.

## Live Demo

[nikhilkaintura.vercel.app](https://nikhilkaintura.vercel.app/)

## Highlights

- **Dual Theme System**: Matte Graphite dark mode (`#0F0F11`, Cobalt `#60A5FA`) by default and Warm Editorial light mode (`#F5F2EB`, Cobalt `#1E3A8A`), persisted in `localStorage` with zero flash on load
- **Editorial Typography & Layout**: `Instrument Serif`, `Inter`, and `JetBrains Mono` paired with crisp `1px` hairline dividers and `max-w-6xl` alignment — zero blurry glows, drop shadows, or decorative bloat
- **Navigation**: Fixed header with `NK` square monogram, scroll-spy active links (`home`, `about`, `skills`, `projects`, `lab`, `contact`), theme toggle, Resume button, and accessible slide-down mobile drawer
- **Hero & Selected Work Index**: Preserves the `"Turning Ideas Into Web Solutions."` tagline alongside a quick-jump index for main web apps and experiments
- **About & Technical Spec Ledger**: Concise intro, verified spec sheet, core focus rows, and a 3-row technical stack ledger (`Frontend`, `Backend`, `Databases & Tools`)
- **Projects (Interactive Case-Study Ledger)**: Full-width rows for **ShopEase**, **VibeSoul**, and **RewiredCV** with matte-framed WebP previews and `Overview | Architecture | Trade-offs` tabs featuring theme-aware SVG flow diagrams
- **Lab & Experiments**: Side builds including **ORCA** (custom Python interpreter), **PartyBox 2-3-4** (27-game React Native/Expo arcade hub with WebSocket multiplayer), and **Desktop Companion** (code-rendered preview)
- **Contact Form**: EmailJS v4 integration with honeypot spam check, trim validation, one-click copy-email button, clear missing-env fallback, and themed toast notifications
- **Performance & Accessibility**: Optimized WebP previews, smooth scrolling via Lenis with `prefers-reduced-motion` support, semantic landmarks, and Open Graph / Twitter metadata

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS v4
- Framer Motion
- Lenis
- React Icons
- EmailJS (`@emailjs/browser`)
- React Toastify

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm
- Git

### Installation

```bash
git clone https://github.com/KAINNIKHIL/portfolio_new.git
cd portfolio_new
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and fill in your EmailJS credentials:

```bash
cp .env.example .env
```

```env
VITE_APP_EMAILJS_SERVICE_ID=your_service_id
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

> Never commit `.env` or `.env.local` — both are excluded by `.gitignore`.

### Run Locally

```bash
npm run dev
```

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run lint` — run ESLint across the repository
- `npm run build` — build for production into `dist/`
- `npm run preview` — preview the production build locally

## Project Structure

```text
portfolio_new/
├── public/
│   ├── Developer.lottie
│   ├── favicon.svg
│   └── resume.pdf
├── src/
│   ├── assets/
│   │   ├── partybox.webp
│   │   ├── rewiredcv.webp
│   │   ├── shopease.webp
│   │   └── vibesoul.webp
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Lab.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   ├── lab.js
│   │   └── projects.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Deployment

Deployed with [Vercel](https://vercel.com/). Configure `VITE_APP_EMAILJS_SERVICE_ID`, `VITE_APP_EMAILJS_TEMPLATE_ID`, and `VITE_APP_EMAILJS_PUBLIC_KEY` in Vercel Project Settings → Environment Variables so the contact form works in production.

## Author

**Nikhil Singh Kaintura**

- GitHub: [KAINNIKHIL](https://github.com/KAINNIKHIL)
- LinkedIn: [Nikhil Singh Kaintura](https://www.linkedin.com/in/nikhil-singh-kaintura)
- Portfolio: [nikhilkaintura.vercel.app](https://nikhilkaintura.vercel.app/)
