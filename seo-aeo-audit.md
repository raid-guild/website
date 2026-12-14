# Request #5057 — combined SEO/AEO implementation audit

2026-12-11 UTC. Codegen Agent (codegen-agent, version 3).

Audited implementation: **f921cf6e68965bc978934c5ab2c60ee7b04d6449** on `radiant/ai-workflow-service`. Consolidates [PR #113](https://github.com/raid-guild/website/pull/113), retaining its AI service content, link, sitemap and FAQ schema. Authorized clean main baseline: `5509724977b16701cb3824097330dc438b74a808`; prior PR head: `dcf341692314db7e0dadc813528024a081a94898`. Per-file source hashes are in seo-aeo-audit.json.

## Result

Local implementation and checks pass. Push is held: the connected Vercel integration previously deployed this PR, while the operator forbids all deployments. A branch-only suppression setting is prepared outside the repository and awaits explicit authorization because AGENTS.md protects deployment configuration. No merge, deploy, migration or secondary-property edit. Independent Site verification/code-review and final human review remain pending.

## Changes and evidence

- **approved-definition — pass:** Exact approved paragraph is the first #top paragraph in initial HTML and visible with JavaScript disabled at 1440/390, light/dark. Editorial id clients.hero.dek preserved.
- **visible-gaming-faq — pass:** Exact approved question/answer is always visible without clicking or hydration. Existing six FAQ ids retained; new question appended as item 6. Other disclosure keyboard behavior unchanged.
- **shared-organization-in-head — pass:** One Organization and WebSite in initial head of /, /community and /services/ai-workflows. Page graphs reference stable ids; six homepage Service providers preserved. Approved aliases, description, foundingDate, knowsAbout, sameAs and contactPoint verified.
- **faq-consistency — pass:** All seven FAQPage entries equal the same published FAQ data. Browser confirms matching headings/answers, unit tests cover formatting and safe script escaping.
- **project-evidence — pass:** All nine existing approved descriptions and destination links match narrative data exactly in the visible initial-HTML project list. No new client, result or metric claims. Existing carousel retained; independent preliminary review checked rotation and keyboard focus pause.
- **hire-compatibility — pass:** Production recheck confirmed 404. Candidate returns 308 to /?utm_source=aeo#project-inquiry, preserving query and existing form behavior. Browser follows to visible anchor; no real inquiry submitted.
- **metadata-indexing-discovery — pass:** One H1, canonical URLs and noindex on local candidate routes; preview sitemap empty. Explicit fresh-process production indexing tests include only /, /community, /services/ai-workflows. Existing robots crawler policy preserved, chat remains excluded/noindex. AI service content, homepage link and sitemap entry from PR #113 preserved.
- **official-links-and-history — pass:** Fresh production HTTP: approved four sameAs and existing SVG logo all 200. Official handbook social links confirm account identity. Contemporary 2019 MetaCartel founder interview plus 2020 ecosystem update support formation/network wording; public launch in 2020 is distinct.
- **responsive-and-baseline — pass:** 11 browser scenarios: baseline/candidate / at 1440x1000 and 390x1000, light/dark, Hire audience, JavaScript disabled; hydrated /, /community and AI service at 390x844. No horizontal overflow, one H1, no hydrated page errors. Screenshots reviewed against clean main; longer hero copy moves heading upward as intended. Mobile project list stacks; FAQ answer readable.
- **images-and-robots-recheck — pass:** Both existing OG images return 200 with correct 1731x909 dimensions. Representative hero PNG 1819874 bytes optimizes to 229614-byte WebP at w1920 and 86674 at w750; service PNG 2291482 optimizes to 93716 bytes. No confirmed image/robots fault requiring source changes. No artwork or hosting cache policy changed.
- **technical — pass:** Bun 1.4.5 frozen install, bun run test 156/156, explicit SEO+routes 18/18 after /hire addition, tsc --noEmit --incremental false exit 0, lint 0 errors/1 pre-existing HeaderJoin ThemeAnchor warning, production build 19/19, diff --check clean.
- **claims-review — review-required:** bun run review:claims exit 0: homepage 43 claims/51 wording, community 49/90, shared 0/6. Existing unresolved narrative claims are unchanged; new identity/gaming copy uses operator-approved text.

## Source verification

- https://handbook.raidguild.org/docs/overview/social-media
- https://medium.com/metacartel/meet-odyssy-the-dao-launchers-d25fea4e169f
- https://medium.com/metacartel/metacartel-ecosystem-update-2020-90713dbf8f01
- https://medium.com/metacartel/metacartel-2020-recap-1980524ad8da
- https://vercel.com/docs/project-configuration/git-configuration

Contemporary source evidence supports formation in 2019 within MetaCartel; the early-2020 public launch is a separate event. No conflicting evidence established. All project descriptions are existing owner-approved narrative copy, exposed verbatim rather than newly authored claims.

## Comparisons and limitations

- Site verify and local-code-review workflow steps have not run for this revision; preliminary subagent review is not a substitute.
- October 23 visual/editorial parity: not verified; current main explicitly authorized as comparison baseline. No pixel identity claim.
- Static screenshot capture blocked video requests; loading controls and fixed overlays are capture limitations. JavaScript-disabled theme applied by browser evaluation.
- Initial baseline build with out-of-root node_modules symlink failed; independent frozen install and rebuild passed. First browser networkidle wait timed out; DOM-ready/static capture rerun passed.
- No exhaustive all-image audit, Lighthouse, public Rich Results Test or AI/ranking/result inclusion claims. Large existing poster PNGs and generic noindex chat sharing metadata remain review opportunities, not speculative fixes.

Local servers used: http://127.0.0.1:3107 (clean main) and http://127.0.0.1:3108 (candidate); stopped at close. No hosted preview. Root publication blockers from the earlier PR remain: delivery-owner review of the AI offer, layout approval, and post-release live verification. The implementation review found no blocking defects but does not replace the independent workflow steps.
