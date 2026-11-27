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

To publish manually for the first time:

```bash
# 1. Create the repository Yusyer174/Yusyer174.github.io on GitHub

# 2. Initialize and push from this directory
git init
git add .
git commit -m "Initial portfolio build"
git remote add origin https://github.com/Yusyer174/Yusyer174.github.io.git
git branch -M main
git push -u origin main

# 3. In GitHub repository settings:
#    Settings → Pages → Source → GitHub Actions
#    The workflow will run automatically on the next push.
```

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
