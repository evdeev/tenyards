# Technical architecture — MVP handoff v0.1

## Target
Repository https://github.com/evdeev/tenyards.git, main, public. Demo URL https://tenyards.evdeev.tech/. Legacy site remains unchanged. Use Astro static output, strict TypeScript, npm, supported Node LTS compatible with chosen Astro version; pin Node and dependencies with lockfile. No server adapter.

## Layout
`src/content/` collections per 05-content-model; `src/content.config.ts` schemas; `src/data/` shared settings; `src/components/{ui,layout,sections}/`; `src/layouts/`; `src/pages/`; `src/styles/`; `public/brand/`. Use getStaticPaths for seven service detail pages. Use stable ids and trailing slashes; validate cross-references and draft exclusion; keep sources. Keep docs/prototype as reference only, not deploy artifact.

## Deployment
Astro config site `https://tenyards.evdeev.tech`, base `/`, output `static`. Deploy only dist/. Use official GitHub Pages Actions workflow (checkout, setup-node, npm ci, check/build, configure-pages, upload-pages-artifact, deploy-pages); select supported versions at implementation. PR checks without deployment; deploy on main push and manual dispatch; least privilege contents:read, pages:write and id-token:write only where needed; github-pages environment, concurrency. No personal token. Owner sets Settings → Pages → Source: GitHub Actions, Custom domain `tenyards.evdeev.tech`, and HTTPS when available. DNS expected CNAME `tenyards` → `evdeev.github.io.` (DNS-only if proxy in use); verify actual DNS and domain ownership, avoid conflicting records. With custom Actions deployment, configure custom domain in Pages settings; do not rely on CNAME file. Do not change DNS for other domains. Check current GitHub Pages terms before permanent commercial use; demo is an informational concept, no transactions.

## Demo policy
Visible unofficial demo notice, noindex meta on every route (including 404); do not block crawl via robots.txt if relying on noindex. No analytics, form submission, payment, private data. Prices/conditions from inventory marked subject to confirmation; official site for current information. No copied copyrighted photos. Provisional logo until approval. CMS deferred: edits directly in git. Google Sheets and archive untouched.

## Quality
npm scripts dev/check/build/preview, content validation in check/build. CI fails on invalid data. Verify link integrity, responsive rendering, keyboard access, focus contrast, no horizontal overflow and no runtime errors. Document tests and actual deployment status, never assume DNS or settings are already correct.
