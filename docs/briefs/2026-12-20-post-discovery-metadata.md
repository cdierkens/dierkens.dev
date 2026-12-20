---
title: Complete post discovery metadata
status: active
date: 2026-12-20
---

# Complete post discovery metadata

## Selected discovery

Selected discovery: `docs/discoveries/2026-12-20-post-discovery-and-theme-polish.md`, `status: active` (line 3). Under `## Selection` (lines 228-230), H1 selected all five candidates on 2026-12-20 for parallel tracks: complete post discovery metadata; system light and dark mode; dossier 404 recovery page; skip link; and reduced hero and share image weight. This brief owns candidate 1, "Complete post discovery metadata" (lines 130-140), which the discovery ranked first (lines 192-196).

## Problem and current state

Published posts are live and readable, but search engines, feed readers, and social consumers do not receive complete discovery signals for them.

- The live sitemap at `https://dierkens.dev/sitemap-0.xml` returns HTTP 200 with four `<loc>` entries: `/`, `/about/`, `/blog/`, and `/work/`. None of the four published post routes is listed, even though each post returns HTTP 200 and appears in `/rss.xml` (live checks 2026-12-20).
- Pages do not advertise the existing RSS feed. There is no `<link rel="alternate" type="application/rss+xml">` in live HTML or source, and no source reference to `rss.xml` outside the endpoint itself.
- Post pages use generic social metadata. `BaseHead.astro:69` hardcodes `<meta property="og:type" content="website" />` for every page, and `BaseHead.astro:62-66` emits only the Person JSON-LD from lines 21-44. Live post HTML for `/blog/pokedojo-card-search/` has `og:type=website`, no `Article` or `BlogPosting` JSON-LD, and no `article:published_time`, `article:modified_time`, `article:author`, or `article:tag` metadata.
- The needed post facts already exist. Four published posts carry `title`, `description`, `created`, `updated`, `tags`, and optional `published` and `hero` in frontmatter (`src/content/config.ts:3-13`). The unpublished draft `options-object-pattern.md` has no `published` date and is excluded from the blog index, Recent Writing, and RSS through `isPublishedBlog` (`src/components/blog.lib.ts:9-21`).

Readers affected are hiring managers, recruiters, referrers, and peers who find or share posts through search or social, feed-reader users, and search engines that rely on sitemap and structured metadata. The repo has no analytics, Search Console, or conversion data, so impact is inferred from live output and comparable sites (discovery lines 17-19). The live site is at `https://dierkens.dev`; local `main` is synced at `d5a1685` with only untracked lifecycle docs.

## Verified evidence

- `apps/dierkens.dev/astro.config.mjs:15-19`: config sets `site: "https://dierkens.dev"`, `integrations: [mdx(), sitemap(), tailwind()]`, `output: "server"`, and `adapter: cloudflare()`. No sitemap options are passed.
- `apps/dierkens.dev/src/pages/blog/[...slug].astro:6-23`: blog routes resolve `getCollection("blog")`, filter published posts through `isPublishedBlog` outside dev, redirect missing or draft pages to `/404`, and render `BlogPost`. Posts are not static page files, so the stock sitemap integration does not enumerate them.
- Live `https://dierkens.dev/sitemap-0.xml` (fetched 2026-12-20) returns 522 bytes containing exactly `https://dierkens.dev/`, `https://dierkens.dev/about/`, `https://dierkens.dev/blog/`, and `https://dierkens.dev/work/`. `https://dierkens.dev/sitemap-index.xml` points only to `https://dierkens.dev/sitemap-0.xml`.
- Live post routes `/blog/pokedojo-card-search/`, `/blog/unix-principles-for-ai-agents/`, `/blog/pulumi-interpolate/`, and `/blog/success-job/` all return HTTP 200 and appear in `/rss.xml` (fetched 2026-12-20).
- `apps/dierkens.dev/src/components/BaseHead.astro:7-11`: the component accepts only `title`, `description`, and optional `image`. It has no post-specific props for dates, tags, author, or article type.
- `apps/dierkens.dev/src/components/BaseHead.astro:13,53-54`: canonical URL is built from `Astro.url.pathname` and `Astro.site` and emitted on the live apex host.
- `apps/dierkens.dev/src/components/BaseHead.astro:21-44,62-66`: Person JSON-LD is the only structured data script and is emitted on every page, including posts.
- `apps/dierkens.dev/src/components/BaseHead.astro:68-81`: Open Graph and Twitter tags use `og:type=website`, `Astro.url` for URLs, and `new URL(image, Astro.site)` for images. No article-specific tags exist.
- Live post head HTML for `https://dierkens.dev/blog/pokedojo-card-search/` (fetched 2026-12-20) contains canonical `https://dierkens.dev/blog/pokedojo-card-search/`, author meta, Person JSON-LD, `og:type=website`, `og:image` `https://dierkens.dev/images/og-default.png`, and no Article metadata.
- `apps/dierkens.dev/src/layouts/BlogPost.astro:13-31,37-41`: the layout already receives `title`, `description`, `published`, `hero`, optional `updated`, `tags`, and `readingTime`, and passes title, description, and hero to `BaseHead`.
- `apps/dierkens.dev/src/layouts/BlogPost.astro:57-95`: the layout renders the post title, byline to `SITE_AUTHOR`, tags, published date, optional updated date, and reading time. The same post facts can feed head metadata without changing visible copy.
- `apps/dierkens.dev/src/content/config.ts:3-13`: blog frontmatter schema defines required `title`, `description`, `updated`, and `created`; optional `published` and `hero`; and `tags` defaulting to `[]`.
- `apps/dierkens.dev/src/content/blog/pokedojo-card-search.md:1-7`: published 2026-11-10 with updated 2026-11-10 and five tags. `unix-principles-for-ai-agents.md:1-7`: published 2026-11-03 with three tags. `pulumi-interpolate.md:1-14`: published 2024-07-17, updated 2024-11-10, hero `/images/pulumi-interpolate-hero.png`, five tags. `success-job.md:1-10`: published 2024-12-03, updated 2024-12-03, two tags. `options-object-pattern.md:1-7`: draft with no `published` date.
- `apps/dierkens.dev/src/components/blog.lib.ts:9-21`: `isPublishedBlog` requires a `published` date before `now`, and `getPublishedBlogs` filters then sorts by `published` descending. `src/components/blog.lib.ts:23-36`: unique tags preserve first-appearance order.
- `apps/dierkens.dev/src/pages/rss.xml.js:6-34`: `/rss.xml` filters through `isPublishedBlog`, sorts newest first, and emits title, description, pubDate, and `/blog/${slug}/` link. The live feed has four items and no draft.
- `apps/dierkens.dev/src/pages/blog/index.astro:17-20,27`: blog index uses `getPublishedBlogs` and renders through `BaseHead` without any feed alternate link. Home, Work, and About also render `BaseHead` directly (`index.astro:68-71`, `work.astro:47`, `about.astro:14-17`).
- No source or built asset advertises the RSS feed: `grep -rn 'rss.xml' apps/dierkens.dev/src apps/dierkens.dev/public apps/dierkens.dev/astro.config.mjs` returned no matches, and live Home and blog HTML have no `rel="alternate"` feed link.
- Installed `@astrojs/sitemap` is 3.2.1 (`apps/dierkens.dev/package.json` dependency `^3.2.1`). Its type definitions expose `filter`, `customPages`, and `serialize` options, and its build integration merges static route URLs with `customPages` before serializing entries. This is an implementation option, not a required approach.
- Read-only tracker scan on 2026-12-20 through `docs/agents/issue-tracker.md`: only open issue is #2 "Automatic light/dark mode", which is candidate 2 and unrelated. `gh pr list --state open` returned no open pull requests. PR #14 (`7913958`) previously set the apex `site`, author meta, `og:site_name`, and Person JSON-LD.
- Comparable checks on 2026-12-20: `https://jvns.ca/` exposes canonical, an Atom alternate link, and a sitemap with 769 URLs; `https://lethain.com/` has a sitemap with 1,169 URLs including posts and tags; `https://simonwillison.net/` exposes canonical and an Atom alternate link. The discovery records these observations at lines 72-127.

## Callers, dependencies, and prior art

- `BaseHead.astro` is the shared head for every HTML page through Home, Work, About, blog index, and `BlogPost.astro`. Changes must keep canonical URLs, author meta, `og:site_name`, Person JSON-LD, and Twitter tags correct on all routes.
- `BlogPost.astro` is the only caller that knows post-specific dates, tags, and hero. It forwards to `BaseHead.astro`; the post route passes frontmatter and reading time through (`src/pages/blog/[...slug].astro:17-23`).
- The sitemap is generated by `@astrojs/sitemap` during build from page routes. Blog posts are dynamic `[...slug]` routes backed by the content collection, so listing them requires explicit enumeration or a custom sitemap route. Any implementation must filter through `isPublishedBlog` and keep the apex origin.
- `rss.xml.js` already exposes the feed at `/rss.xml` with four published items. Page-head autodiscovery only adds a link to it; no feed behavior changes are required by this candidate.
- Other parallel candidates touch overlapping files: candidate 2 (system theme) likely changes `BaseHead.astro`, `global.css`, `MermaidLoader.astro`, and possibly `BlogPost.astro`; candidate 4 (skip link) changes shared shell; candidate 5 (image weight) changes post image markup and assets. Coordinate merges and preserve each track's acceptance criteria.
- Prior accepted records: the canonical-domain spec `docs/specs/2026-12-19-canonical-domain-link-previews.md` keeps `site` and canonical host on `https://dierkens.dev` and treats `og:type` change as out of scope for that track only. The design spec `docs/specs/2026-12-19-site-design-direction.md` requirement 56 kept metadata files unchanged during that visual track only. Neither is a durable architecture rule blocking this newly selected metadata work.
- `IDEAS.md:17` still records that `BaseHead.astro` always emits `og:type=website` on posts as out-of-scope maintenance. It becomes stale after implementation and should move to Done then.

## Constraints and accepted decisions

- Public output must stay on the apex host `https://dierkens.dev`; canonical URLs, sitemap URLs, and RSS links must use that origin (prior spec `2026-12-19-canonical-domain-link-previews.md` requirements 1-4; `astro.config.mjs:16`).
- Preserve the existing head metadata contract. The prior canonical-domain spec protects the apex canonical URL (requirement 2), `#14` author meta, `og:site_name`, and Person JSON-LD (requirement 5), and preview image behavior (requirements 8-10). `BaseHead.astro:53-81` owns canonical, author meta, Person JSON-LD, Open Graph, and Twitter tags, and all must remain correct.
- Draft filtering must remain consistent everywhere: unpublished drafts stay out of sitemap, feed, blog index, Home Recent Writing, and production post routes. `isPublishedBlog` is the shared rule (`blog.lib.ts:9-15`; `[...slug].astro:11-13`; `rss.xml.js:9-10`).
- Public copy follows the discovery line 17 constraints: approved positioning and Rise claims, Spanilla exclusion, no em dashes, and link safety. Private job-search details stay out (`docs/specs/2026-12-19-blog-hiring-paths.md:40`, `docs/specs/2026-12-19-work-projects-page.md:50`, `docs/specs/2026-12-19-staff-backend-platform-interviews.md:42`). Metadata descriptions and tags reuse approved frontmatter copy, not new claims.
- No analytics, UTM tracking, or conversion instrumentation is in scope.
- Verification uses clean `pnpm --filter @dierkens.dev/dierkens.dev check` with generated `apps/dierkens.dev/dist` removed first, then `pnpm --filter @dierkens.dev/dierkens.dev build` and build/output assertions unless new test tooling is added. `apps/dierkens.dev/package.json:5-11` has no test script and defines only dev, start, check, build, and astro scripts. `IDEAS.md:16` records that `astro check` scans generated `dist/` and OOMs when it exists, and `apps/dierkens.dev/dist` is present in the current checkout.
- No code, configuration, specs, plans, tickets, or existing dated records are changed in this document run. Only this brief and its report are written.
- Metadata HTML escapes correctly: titles and descriptions include characters such as `Pokémon`, ampersands, and quotes, so generated JSON-LD and meta attributes must be serialized safely.

## Unknowns and unverified claims

- Search and social benefit is unmeasured. There is no Search Console, analytics, or share-debugger history, so ranking impact relies on live gaps and comparable site patterns (discovery lines 17-19). Validation: inspect search and share previews after deployment if access exists.
- The best sitemap generation approach is unresolved. Options include configuring `@astrojs/sitemap` with enumerated published routes, generating a custom sitemap endpoint from the content collection, or another build-time method. Validation: spec and build/output verification must prove all four published posts appear, drafts stay absent, and static routes remain present.
- Whether `lastmod` should use `updated` or `published`, and whether a sitemap index remains appropriate, are non-blocking decisions for the spec.
- Whether the RSS autodiscovery link should appear on every page or only blog-related pages is non-blocking. Most comparable sites put it in the shared head; the spec can choose.
- Whether Article JSON-LD should inline the Person author object or reference the existing Person entity, and whether to include `image`, `keywords`, `wordCount`, or `mainEntityOfPage`, are non-blocking schema choices. Existing post data supports title, description, dates, tags, hero, and author.
- `og:type=article` on posts changes the scoped non-goal from the earlier canonical-domain track, but not a durable repo rule. The spec should record the intentional metadata contract.
- Cloudflare caches and preview platforms may keep old metadata briefly after deploy. Post-deploy confirmation is operational and outside this repo.

## Current-state doc updates

None applied. No ADR, glossary, or current-state architecture doc exists. `IDEAS.md:17` accurately states the current gap today and is proposed to move to Done after implementation. Prior dated specs and briefs remain unchanged.

## Durable changes (H5)

None. Adding sitemap entries, feed autodiscovery, and article metadata fills a missing public contract and corrects scoped gaps; no accepted architecture rule, ADR, or glossary term changes. The prior track scoping decisions are dated records, not durable rules.

## Open questions

None blocking. Sitemap implementation approach, `lastmod` policy, feed link placement, and JSON-LD field choices are non-blocking spec decisions recorded above.
