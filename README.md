# Sleeper Stream Scribe (Sleeper Scout)

Frontend for the **Available Players Tracker** for Sleeper fantasy football leagues. Dashboard, settings, and filters; consumes a separate backend for NFL data, injury reports, and recommendations.

## Tech stack

- Vite, TypeScript, React, shadcn-ui, Tailwind CSS  
- TanStack Query, react-hook-form, zod, recharts  

## Local development

Requirements: Node.js and npm ([nvm](https://github.com/nvm-sh/nvm#installing-and-updating) recommended).

```sh
git clone <YOUR_GIT_URL>
cd sleeper-stream-scribe
npm i
npm run dev
```

## Scripts

- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run preview` — Preview production build
- `npm run lint` — Run ESLint
- `npm run test` — Run tests (add Vitest; see PLAN.md)

## Deploy (Vercel)

Deploy this repo via [Vercel](https://vercel.com): connect the GitHub repo and use the default Vite build settings (build command: `npm run build`, output directory: `dist`). Custom domain can be configured in the Vercel project settings.

## Docs

- [TECH_SPEC.md](TECH_SPEC.md) — Intent, requirements, testing standards  
- [PLAN.md](PLAN.md) — Roadmap and Backend Repo Spec  
