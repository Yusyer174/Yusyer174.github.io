# Yus-Builds Portfolio

Professional portfolio for [Yus-Builds](https://github.com/Yusyer174) — technology student exploring Python, machine learning and AI-agent evaluation.

**Live site:** https://yusyer174.github.io/

## Stack

- [Astro](https://astro.build/) (static output)
- TypeScript
- CSS custom properties (no CSS framework)
- SVG icons and graphics (no external image CDN)
- GitHub Actions for CI/CD
- GitHub Pages for hosting

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # generates static output in dist/
npm run preview    # preview the built site locally
```

## Type check

```bash
npx astro check
```

## Deployment

The site deploys automatically via GitHub Actions when a commit is pushed to `main`.

The existing repository is configured for a user-site deployment. In repository Settings → Pages, use **GitHub Actions** as the publishing source. Push changes to `main` or manually dispatch the existing workflow; do not recreate the repository. The build publishes `dist/`.

After publishing, verify the live URL, internal navigation and the browser layout. `public/robots.txt` and `public/sitemap.xml` are included in the static output.

## Content updates

All site data is centralised in [`src/data/site.ts`](src/data/site.ts).  
Edit projects, contributors and toolkit there without touching components.

## Project structure

```
src/
  components/
    Nav.astro         # Sticky nav with theme toggle and mobile menu
    Hero.astro        # Landing section with SVG evaluation graphic
    Projects.astro    # NEXUS featured card + CA Housing card
    OpenSource.astro  # Contributors and my external PRs
    About.astro       # Bio + technical toolkit
    Collaborate.astro # Collaboration links
    Footer.astro      # Footer with project links
  data/
    site.ts           # All content data (projects, contributors, toolkit)
  layouts/
    Layout.astro      # HTML shell, SEO meta, theme init
  pages/
    index.astro       # Main page (composes all sections)
  styles/
    global.css        # CSS variables, reset, shared utilities
public/
  favicon.svg
  og-image.svg
.github/
  workflows/
    deploy.yml        # Build + deploy to GitHub Pages
```

## License

MIT
