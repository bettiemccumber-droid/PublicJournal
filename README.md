# PublicJournal

English editorial blog for honest product reviews, platform comparisons, and buying guides.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Unsplash images

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |

## Site structure

- `/` — Landing page with hero background switcher
- `/blog` — Article list with search, categories, and pagination
- `/blog/[slug]` — Article detail page
- `/products` — Product reviews catalog
- `/products/[slug]` — Product detail with pros/cons/verdict
- `/about` — Mission and team
- `/contact` — Contact form

## Deploy

Push to GitHub and connect the repo to Vercel, or build locally:

```bash
npm run build && npm run start
```
