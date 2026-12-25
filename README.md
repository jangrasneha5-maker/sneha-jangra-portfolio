# Sneha Jangra — Personal Portfolio Website

A creative editorial personal portfolio built for **Sneha Jangra** (B.Tech Computer Science & Engineering, BML Munjal University, Class of 2029, CGPA 8.7).

Designed with a warm ivory, cobalt blue, peach, and lime green editorial visual system — expressive typography (`Fraunces` + `Space Grotesk` + `JetBrains Mono`), photo-free art-directed project posters, honest skill proficiency tags, editable experience/activities data files, a playable mini Number Guessing Game, resume PDF drop-in support, and an optional secure Express contact API.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 6, Lucide React, modular CSS custom properties
- **Backend (optional, for email form delivery):** Node.js, Express 4, Helmet, CORS, Express Rate Limit, Nodemailer / Resend HTTP API
- **Testing:** TypeScript strict check (`tsc --noEmit`), Vite production build, Node built-in test runner (`node --test`) for the contact API

## Project Structure

```text
sneha-jangra-portfolio/
├── index.html                  # SEO meta tags, Open Graph, Google Fonts, favicon
├── public/
│   ├── favicon.svg             # Geometric cobalt/lime/peach favicon
│   ├── og-card.svg             # Social sharing card
│   ├── _redirects              # Netlify SPA fallback
│   └── resume/
│       └── README.md           # Drop Sneha-Jangra-Resume.pdf here
├── src/
│   ├── data/                   # Edit content here without touching components!
│   │   ├── profile.ts          # Bio, email, social links, resume flag, education
│   │   ├── skills.ts           # Categorized skills with honest proficiency tags
│   │   ├── projects.ts         # Verified GitHub projects (Task Raid excluded)
│   │   ├── experience.ts       # InternMo, Hacked 5.0, PromptWars × OUTLIER'26, SATA Club
│   │   └── activities.ts       # Campus activities & open editable slot
│   ├── components/             # Modular UI sections, posters, modals & mini game
│   ├── styles/                 # Design tokens, global rules, components & sections CSS
│   ├── App.tsx
│   └── main.tsx
├── server/                     # Lightweight secure contact API
│   ├── controllers/
│   ├── middleware/             # Rate limiting & input validation / honeypot trap
│   ├── routes/
│   ├── services/               # Resend API or SMTP (Nodemailer) delivery
│   ├── tests/contact.test.js   # API integration tests
│   ├── .env.example
│   ├── app.js
│   └── index.js
├── vercel.json                 # Vercel SPA routing + security headers
├── render.yaml                 # Render backend deployment blueprint
├── .env.example                # Optional frontend environment variables
├── DEPLOYMENT.md               # Step-by-step self-deployment guide
└── README.md
```

## Quick Local Setup

### 1. Frontend

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

### 2. Backend Contact API (optional for local form testing)

```bash
cd server
npm install
cp .env.example .env
# Add your Resend API key OR SMTP credentials in server/.env
npm run dev
```

The API runs on `http://localhost:5000` (Vite automatically proxies `/api/*` during local development).

> **Note:** If mail credentials are not yet set in `server/.env`, the API honestly responds with HTTP `503` instead of pretending the message was sent, and the UI displays a direct `mailto:` fallback.

## Running Checks & Tests

```bash
# Type check & production build (from root)
npm run typecheck
npm run build

# Backend API tests (from server/)
cd server
npm test
```

## Easy Content Updates

All personal content lives in `src/data/`:

- **Add your real resume PDF:** Place it at `public/resume/Sneha-Jangra-Resume.pdf`, then set `hasResumePdf: true` in `src/data/profile.ts`.
- **Update InternMo / Hacked 5.0 / campus roles:** Edit `src/data/experience.ts` and add verified bullets to `highlights: []`.
- **Add new activities, workshops, or awards:** Edit `src/data/activities.ts`.
- **Add or update projects:** Edit `src/data/projects.ts`.

## Deployment

See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for a beginner-friendly guide to deploying this portfolio yourself (Vercel/Netlify for the frontend, plus Render or Formspree for the contact form).
