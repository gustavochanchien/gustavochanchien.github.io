# gustavochanchien.github.io

Personal developer & data-analyst portfolio hosted on GitHub Pages at **[gustavochanchien.github.io](https://gustavochanchien.github.io/)**.

## Architecture

A zero-build static site using plain HTML, CSS, ES modules, and Three.js:

- [`index.html`](index.html) — Editorial monochrome layout (`DM Serif Display`, `EB Garamond`, `JetBrains Mono`), light/dark theme toggle, Featured Highlights showcase, filterable Project Index, and keyboard-accessible image lightbox.
- [`projects.js`](projects.js) — Single data source powering both the Featured grid and domain-filtered catalog (while remaining backward-compatible with `index_old.html`).
- [`simulation.js`](simulation.js) — Interactive Three.js hot-air balloon simulation with light/dark toon shading and pause control.
- [`images/`](images/) — WebP-optimized project previews and site assets.
- [`robots.txt`](robots.txt) & [`sitemap.xml`](sitemap.xml) — Search indexing configuration for the portfolio and GitHub Pages project demos.

## Local Preview

Serve the repository root with any static HTTP server (needed for ES module loading of `simulation.js`):

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
