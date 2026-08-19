# Brewista Coffee & Eatery

A React clone of the Brewista café website, built with React 19, TanStack Start/Router, Vite 7, Tailwind CSS v4 and shadcn/ui.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Then open http://localhost:8080

## Other commands

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # lint
```

## Pages

- `/` – Home (hero, specials, story, testimonials, Instagram, newsletter)
- `/menu` – Full menu
- `/menu/:slug` – Item detail
- `/about`, `/blog`, `/visit`, `/contact`, `/reservation`

## Structure

```
src/
  routes/      file-based routes (TanStack Router)
  components/  SiteHeader, SiteFooter, PageHeader, ui/ (shadcn)
  data/cafe.ts shared site content
  assets/      generated images
  styles.css   design tokens + Tailwind theme
```
