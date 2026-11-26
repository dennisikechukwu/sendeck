# Sendeck frontend

The Next.js app for Sendeck: the marketing site now, then sign-up, onboarding and the vendor dashboard. Until the backend exists, all data comes from mock data behind `lib/api/`.

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command                | What it does                                |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Development server with hot reload          |
| `npm run build`        | Production build                            |
| `npm run start`        | Serve the production build                  |
| `npm run lint`         | ESLint, fails on any warning                |
| `npm run typecheck`    | Generates route types, then runs TypeScript |
| `npm run format`       | Formats everything with Prettier            |
| `npm run format:check` | Checks formatting without changing files    |

## Stack

Next.js (App Router), TypeScript (strict), Tailwind CSS v4, shadcn/ui, Lucide icons, React Hook Form with Zod, TanStack Query.

## Folders

| Folder        | What's in it                                                  |
| ------------- | ------------------------------------------------------------- |
| `app/`        | Routes. Route files stay thin and compose sections.           |
| `components/` | UI, grouped by area: `ui/`, `brand/`, `marketing/`, `orders/` |
| `content/`    | Page copy, kept out of components                             |
| `lib/`        | Helpers, types and (soon) the API layer                       |
| `public/`     | Static files such as the hero photo                           |
| `types/`      | Global TypeScript declarations                                |
