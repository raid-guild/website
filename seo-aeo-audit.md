# Request #5214 SEO/AEO implementation audit

Source revision: `92dd010957b6c590354746eb56ce9365ba3f1379`; base: `57debe2`; branch: `codex/cr-5214-raidguild-seo-aeo-follow-up-consolidate-`. Following documentation-only commit records evidence; durable handoff pins final PR/head. Canonical scope and conditional authorization are request artifacts.

- **repository — pass:** Bun frozen install; 157/157 tests; TypeScript noEmit; lint 0 errors/1 pre-existing ThemeAnchor warning; production and preview builds each 20/20 static pages; git diff --check.
- **onchain — pass-local:** 200, self canonical https://www.raidguild.org/onchain, ZERO rendered Organization nodes, one WebSite, five visible-service nodes. No mercenaries or Smart Contract Auditing copy. Static source artwork/typography/palette and linked fragment ids preserved through scoped adaptation; existing inquiry route reused.
- **shared-identity — pass:** Exact owner-attested description in homepage metadata, shared Organization and llms. One Organization remains on home/community/AI/error routes. SSR route-aware head component updates correctly during hydrated home/onchain/home navigation; static generation retained.
- **faq — pass:** Exactly three changed/new FAQs: gaming replacement always visible; new agency and audits entries. Nine total homepage entries, generated from visible data; existing IDs and six older answers retained. Ownership/start-time addition absent.
- **404 — pass:** Genuine 404, error-specific title/description, no canonical or marketing OG; Next noindex plus explicit noindex,follow agree. Root no longer inherits positive index on errors. PR110 overlap documented.
- **preservation — pass-local:** All nine homepage project summaries remain SSR; existing AI route/link, inquiry and /hire308 with query survive. No dead Suns GitHub link; person retained using existing Portal-directory fallback.
- **discovery — pass-local:** Home/community link /onchain using same-tab internal Link, llms canonical link updated. Production sitemap contains four canonical 200 routes; no priority/changefreq or fabricated lastmod. Preview sitemap empty, all tested pages noindex. Robots Host removed, existing crawler/Sitemap policy retained.
- **image — pass:** Actual home/AI/onchain share image is 274320-byte image/webp, 1731x909. Sharp quality88 effort6; typography/art checked at original and 600px social scale. Original 2413092-byte PNG retained for existing direct links. Palette PNG trial rejected for visible degradation.
- **browser — pass:** 20 JavaScript-disabled cases: five routes ×1440/390×Day/Night; status/H1/canonical/schema/overflow checks. Plus hydrated FAQ and home/onchain/home navigation, no page errors. Browser contexts closed in finally.
- **redirects — pass-existing-only:** Local /hire, /join, /agency and /clients preserve tested queries; app responds without redirect loops under apex/www/Railway/preview Host headers. Provider apex307 and old-host migration NOT changed.
- **old-host-inventory — complete-with-coverage-limits:** 324 pinned public files HEAD200, source page/API route map, 189 browser resource URLs and31 outgoing URLs. No live writes. Unknown inbound backlinks/logs/unvisited chunks explicitly excluded. Exact-host staged per-route301 plan saved separately; no activation.
- **public-safety — pass-scoped:** Six public responses and38 compiled JS/CSS assets contain no supplied credential/context values or exposed review IDs. Reused selected public artwork has unchanged hashes. No invented client quotes, prices, dates, ownership/start promises or new security guarantees.

## Scope coverage

- Item 1: provider-follow-up. Vercel apex permanent redirect needs exact separately authorized owning-edge change.
- Item 2: implemented-local-release-gated. /onchain + discovery + sitemap atomic release; old host301 separately gated after live verification.
- Item 3: separate-handbook-v2-follow-up.
- Item 4: implemented. Exact approved identity and error-specific404.
- Item 5: not-added-condition-unproven. Related practice is not established same entity; official handbook supports omission.
- Item 6: implemented. Agency FAQ.
- Item 7: implemented. One senior team contract/frontend delivery sentence.
- Item 8: implemented-three-only. Ownership/start-time FAQ held.
- Item 9: implemented. Dead profile removed, member kept.
- Item 10: implemented-with-dates-omitted. No reviewed per-route publication/revision map for this atomic candidate; shared commit/build times are not used as all-page dates.
- Item 11: implemented.
- Item 12: separate-handbook-follow-up.
- Item 13: implemented-format-change. Actual OG now274320-byte WebP; legacy PNG retained.
- Item 14: separate-origins-follow-up.
- Item 15: separate-portal-follow-up.
- Item 16: separate-ai-site-follow-up.

## Comparisons and limits

- Home / Hire390 light versus main baseline, unchanged hero layout aside from variable video controls/loading
- Community / Join1440 dark versus main baseline, unchanged hero layout aside from video loading
- Onchain1440/390 light versus live old-host hero/source: original artwork/palette/type, intentionally static compact navigation and nonrotating imagery, isolated CSS, shorter approved copy and native links
- Optimized OG full-size and600px social scale

Captured broader1440/390 Day/Night matrix for home/community/AI/onchain/error; automated layout/status checks pass. Pixel parity with old source is not claimed. October23 visual/editorial parity: **not verified**, superseded by approved current-main baseline. Onchain uses fixed source palette.

- Independent Site verification and code review remain pending; these implementation checks do not satisfy independent approval.
- No live main-site release acceptance; current www /onchain was404 during inventory.
- No production merge/deploy, provider/DNS/old-host redirects, secondary-property changes or real form submissions.
- Safari/Firefox/physical devices/screen readers and full inbound backlink analytics not verified.
- Existing review:claims backlog remains: home41 claims/51 wording, community48/90, shared0/6.
- Historical STATUS log was sampled beyond current sections; full historical line-by-line reread not completed.

## Failures and repair history

- Initial shell lacked curl/python/Bun. Bun obtained through Node fetch/extraction in /tmp; no dependency manifest or lockfile change.
- First focused tests without Bun PATH failed subprocess checks. Full runs then exposed stale editorial counts (155/157 then156/157); corrected, final157/157.
- First hydrated navigation test waited on current tab while original shared link opened new tab. Internal route rendering corrected, final21 browser cases pass.
- First preview build was invoked before archive/install completed and lacked next; rerun after frozen install passed.

## Handoff

Normal workflow verify -> independent code review/repair loop -> final review gate. Hand off immutable PR/head to root for conditional merge orchestration; workflow agent must not merge.

Local test URLs were http://localhost:3214 (main baseline), http://localhost:3215 (production candidate), and http://localhost:3216 (preview build); servers stopped. Durable request artifacts carry browser/HTTP/preview receipts, screenshots, source-asset hashes and staged provider plans. There is no manually deployed preview URL.
