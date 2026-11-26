# AGENTS.md — Ten Yards

## Mission
Build a working Russian-language demonstration MVP of the archery club website, not another prototype. Repository: evdeev/tenyards. Demo: https://tenyards.evdeev.tech/. Legacy: https://10yards-club.ru/; never modify it.

## Read first
Read TASKS.md, docs/10-architecture.md, docs/08a-brand-identity.md, then docs/01-project-brief.md, 04-content-inventory.md, 05-content-model.md, 06-sitemap.md, 07-user-flows.md, 08-art-direction.md, 09-design-system.md and 09a-high-fidelity-prototype.md (all under docs). HTML prototypes are illustrative, not production source. Latest decisions in this file, TASKS and 10-architecture override older contradictory proposals (CMS deferred, demo domain, provisional new logo, noindex).

## Non-negotiable
- Astro static output + TypeScript strict, native CSS, semantic HTML. No backend, VPS, database, React, Tailwind, paid hosting, CMS or Google Sheets integration for this MVP.
- Content collections and structured data are the single source for tariffs, services, contacts and schedules. Validate schema and cross-references. Drafts excluded. Never invent facts, coaches, photos, availability, price or conditions. Unverified source data visibly marked; unknowns omitted or explicitly unknown. Keep sources and an unresolved verification list.
- Design: Precision & Craft — Sports Edition; editorial layout, monochrome, Onest if licensed local files available (otherwise system fallback), no stock imagery or unauthorized assets. Logo reads 10 ЯРДОВ, descriptor СТРЕЛКОВЫЙ КЛУБ, zero is target; no duplicate ДЕСЯТЬ. Provisional identity, not official.
- Clearly label site as unofficial demo; noindex on every page, no sitemap submission, no collection of user data, no active booking or payment forms. Show public contacts as reference and direct users to legacy site for current information. No secrets or personal data in public git.
- Keep competition archive and registration on existing club resources. No changes to legacy DNS/domain.
- Work in small coherent changes. Preserve existing docs; record implementation deviations. Use npm lockfile and reproducible CI. Run npm ci, npm run check, npm run build; test links/anchors and responsive pages (320, 390, 768, 1024, 1440 px), keyboard and reduced motion; report any unavailable tests honestly. Do not claim deployment before verified. Never merge or push without user authorization.
