# Jose Sanchez — Personal Site

Portfolio site built with [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com). Dark editorial theme, scroll-reveal motion, no stock photos.

## Structure

- `src/pages/index.astro` — the whole single-page site (Hero, About, Projects, Research, Skills, Contact)
- `src/components/Nav.astro` — sticky nav + mobile menu + scroll-spy
- `src/components/ProjectMotif.astro` — inline SVG icon system used on project cards (swap for real screenshots later)
- `src/data/projects.ts` — project content (edit here to update project copy/tags/status)
- `src/layouts/BaseLayout.astro` — `<head>`, fonts, meta
- `src/styles/global.css` — theme tokens, grain/glow background, base styles

## Local dev

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs static site to dist/
npm run preview   # preview the production build
```

## Before you go live

- [ ] Update `site:` in `astro.config.mjs` from the placeholder `josedsanchezn.dev` to your real domain
- [ ] Drop real project screenshots into `public/images/` and swap them in where `<!-- TODO: replace -->` comments mark the spot in `src/pages/index.astro`
- [ ] Add a real favicon if you want something other than the current placeholder SVG

## Deploying

**Vercel (recommended, zero config):**
```bash
npm i -g vercel
vercel
```

**GitHub Pages:**
Keep `output: 'static'` (already default) and set `site`/`base` in `astro.config.mjs` to match your Pages URL, then follow the [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github-pages/) to add a deploy workflow.
