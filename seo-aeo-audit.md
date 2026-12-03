# Scoped AEO implementation audit · 2026-12-03

Outcome: **blocked for publication, prepared as a draft PR**. Baseline: upstream main `5509724977b16701cb3824097330dc438b74a808`, explicitly approved by the owner instead of the unavailable October 23 checkout. No claim of historical visual parity.

## Changes

- New server-rendered `/services/ai-workflows`, distinguishing Bootstrap enablement from scoped engineering, linked from the homepage and included in production-only sitemap routes.
- Page metadata and Service JSON-LD; uses existing approved share artwork and inquiry form. No new pricing, timelines, client metrics, form fields or recipient routing.
- Homepage FAQPage generated from the visible accordion's data, not the unlocated November 12 block. FAQ copy remains unchanged.
- HTTP redirect already works: live apex returned 308 to HTTPS. No redirect configuration changed. Chat stays noindex.

## Evidence

Frozen Bun dependency install, 146/146 repository tests, explicit SEO suite 6/6, TypeScript, lint (one existing ThemeAnchor warning), and optimized build (19 pages) passed. Initial test invocation lacked Bun for editorial subprocesses; the successful rerun used Bun on PATH. Lockfiles unchanged.

Runtime Chromium: service page 200 at 390px and 1440px, one H1, canonical correct, no horizontal overflow. Homepage returned 200 with FAQPage. Browser closed and local preview stopped. Bootstrap offerings and existing homepage CTA destination returned 200. No real forms submitted.

## Remaining approval and verification

Review the exact copy and layout before merging; deployment remains an owner action. Verify live canonical, indexability, sitemap inclusion and JSON-LD after release. No AI visibility, Google/Bing rank or Lighthouse claims. The new page has a deliberately simple layout; historic design parity not verified. Outreach pitches and publisher-rule research remain separate unfinished work, with no messages sent.

Content SHA256: `91dc5523eff793b5c2957fe7a46f83c256bdaa302862f12a79e3c4584e96d9e2` for `src/app/services/ai-workflows/page.tsx`.
