# MVP delivery plan

1. Inspect repository and docs, identify conflicts and missing data; record assumptions. Scaffold Astro static TypeScript strict, npm lockfile, scripts, .gitignore, CI check and Pages deploy workflow. Do not wait for branding or CMS decisions.
2. Implement validated content collections and shared helpers. Populate seven services using inventory; GTO and airgun-service remain drafts. Preserve first-visit conditions and frequency discounts. Single source for prices, contacts and schedules. Do not fabricate missing data.
3. Implement shared CSS tokens, layout, header/footer, accessible navigation, provisional SVG brand, service card, price row, facts and FAQ. Use graphic placeholders when photos lack rights. Keep design restrained; do not copy reference sites.
4. Implement 13 routes (home, catalog, seven service details, prices, competitions, about, contacts) plus 404; use docs/06-sitemap.md. Provide real legacy links, visible unofficial-demo notice, noindex everywhere. No fake forms or active booking. Verify tariff anchors and mobile menu.
5. Validate content, build, internal links, responsive layouts, keyboard, contrast, missing assets and metadata. Test in browser when possible. Report actual results and limitations. Update README and record deviations.
6. Prepare PR for review. After owner merges and configures Pages/DNS, verify GitHub Actions and HTTPS target. Never modify legacy website or domain. No CMS, Google Sheets, archive migration, backend or payments.

## Acceptance
All planned routes render; seven public services, two excluded drafts; shared data renders consistent tariffs; first-visit and discount conditions clear; no broken internal links; static build succeeds; usable from 320px; official resources linked; demo identity and data caveats visible; deploy workflow present. No claim of live deployment until verified.
