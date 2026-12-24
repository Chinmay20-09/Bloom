# BLOOM

BLOOM is a calm, responsive personal wellness and journaling application starter built with React, Vite, and TypeScript.

## Included setup

- React + Vite + TypeScript
- Tailwind CSS
- React Router DOM
- Lucide React
- Framer Motion
- Desktop sidebar and mobile bottom navigation
- Placeholder pages for Home, Journal, Mood, Habits, Wellness, Insights, Profile, Login, and Register

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite.

The frontend connects to the FastAPI backend at `http://localhost:8000` by default. Set `VITE_API_URL` in a frontend `.env` file to use a different backend URL.

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — type-check and create a production build
- `npm run lint` — run Oxlint
- `npm run preview` — preview the production build

## Project structure

Main source files are organized under `src/`: shared components, layouts, routes, pages, hooks, context, services, types, utilities, assets, and styles.
