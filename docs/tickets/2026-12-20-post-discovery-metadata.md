# Ticket drafts: Complete post discovery metadata

Source spec: `docs/specs/2026-12-20-post-discovery-metadata.md`
Source plan: `docs/plans/2026-12-20-post-discovery-metadata.md`
Status: approved at H3 and created as `cdierkens/dierkens.dev#53`, `cdierkens/dierkens.dev#54`, and `cdierkens/dierkens.dev#55`. Draft text preserved below with created issue references.

## 1. Feature Request: Publish every published post in the sitemap

**Spec and plan:** `docs/specs/2026-12-20-post-discovery-metadata.md`; `docs/plans/2026-12-20-post-discovery-metadata.md` (Slice 1: Sitemap endpoints include static routes and published posts)

**What to build:** `/sitemap-index.xml` and `/sitemap-0.xml` serve valid XML listing all four static routes and all four published posts on `https://dierkens.dev`, with exact post `lastmod` values, no drafts, no duplicates, and no fallback origin.

**Blocked by:** None.

### Summary

Search engines and other site consumers get a complete, deterministic sitemap for the public dossier, including every published staff-level post and excluding the unpublished draft.

### Problem Statement

The live sitemap currently lists only `/`, `/about/`, `/blog/`, and `/work/` and omits all four published post routes. Posts are well-indexed by the blog and RSS feed but remain absent from the sitemap, and the stock sitemap integration cannot enumerate dynamic content routes.

### Proposed Solution

Replace the stock sitemap integration with sitemap route handlers using the configured apex site origin and the shared published-post filter. Emit the same `/sitemap-index.xml` and `/sitemap-0.xml` paths with XML declarations, standard sitemap namespaces, four static routes in existing order, then published posts ordered by published date descending with slug tiebreak. Include frontmatter `updated` dates as UTC `YYYY-MM-DD` `lastmod` only on post entries. Keep the rest of the site config, including `site`, integrations, adapter, output, and markdown plugins, unchanged.

### Use Cases

- Search engine crawlers discover all four published posts from the sitemap on the apex host.
- A reader or tool requesting `/sitemap-index.xml` or `/sitemap-0.xml` receives valid XML with deterministic entries.
- The unpublished draft remains absent from sitemap output and production draft routing continues to redirect.

### Acceptance Criteria

- [ ] `/sitemap-0.xml` returns HTTP 200 with XML content type and parses as a `<urlset>` with `xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"`. (Spec Requirements 1 and 2; Plan Slice 1)
- [ ] `/sitemap-0.xml` contains exactly eight `<url>` entries: the four static routes `/`, `/about/`, `/blog/`, `/work/` and the four published post routes `/blog/pokedojo-card-search/`, `/blog/unix-principles-for-ai-agents/`, `/blog/success-job/`, `/blog/pulumi-interpolate/`, with no duplicates and every `<loc>` on `https://dierkens.dev`. (Spec Requirements 2 and 3; Plan Slice 1)
- [ ] Post entries carry `<lastmod>` values `2026-11-10`, `2026-11-03`, `2024-12-03`, and `2024-11-10` respectively, and the four static entries have zero `<lastmod>` elements. (Spec Requirement 5; Plan Slice 1)
- [ ] `/sitemap-0.xml` excludes `options-object-pattern` and any post with a missing or future `published` date through the shared published filter. (Spec Requirements 4; Plan Slice 1)
- [ ] `/sitemap-index.xml` returns HTTP 200 XML with a `<sitemapindex>` root using `http://www.sitemaps.org/schemas/sitemap/0.9`, containing only `https://dierkens.dev/sitemap-0.xml` as a sitemap `<loc>`. (Spec Requirement 6; Plan Slice 1)
- [ ] The sitemap integration is removed from site config while `site: "https://dierkens.dev"`, `mdx()`, `tailwind()`, `output: "server"`, `cloudflare()`, and the remark plugins remain unchanged. (Spec Requirement 7; Plan Slice 1)
- [ ] Missing or non-apex `context.site` is treated as a configuration error rather than masked by a hardcoded fallback. (Spec Decisions and Risks; Plan Slice 1)
- [ ] A production-like request to `/blog/options-object-pattern/` still returns 302 to `/404`. (Spec Requirement 19; Plan Slice 1)
- [ ] Clean `TZ=UTC` check and build pass, and the fresh Wrangler-served `dist` worker returns both sitemap routes with the same namespace, entries, lastmod values, and no draft. (Spec Acceptance criteria: clean check/build and sitemap assertions; Plan Slice 1)

### Verification

- Remove generated app build output, then run `TZ=UTC pnpm --filter @dierkens.dev/dierkens.dev check` and `TZ=UTC pnpm --filter @dierkens.dev/dierkens.dev build`; both exit 0.
- Inspect the site config diff: only the sitemap import and integration call are removed; `site`, `mdx()`, `tailwind()`, `output`, `adapter`, and remark plugins match the base commit.
- Start the dev server under `TZ=UTC` and fetch `/sitemap-0.xml` and `/sitemap-index.xml`. Assert HTTP 200, XML content type, valid XML, required root and namespace, exact eight URL order and values, exact post lastmods, zero static lastmods, apex-only locs, no `options-object-pattern`, and single sitemap-index loc.
- Run a one-off Node helper check under `TZ=UTC` against the shared published filter: a past-dated published post is included, a post without `published` is excluded, and a future-dated post is excluded. Inspect the sitemap route source to confirm it calls the shared filter with `new Date()` and reads `context.site` without fallback. Confirm the origin guard rejects a missing or non-apex `context.site` through source inspection or a temporary configuration check.
- Start the installed Wrangler Pages worker over the UTC fresh build and confirm both sitemap routes return 200 XML with the same assertions, and `/blog/options-object-pattern/` returns 302 to `/404`.
- Confirm the changed-file set stays within this slice's allowed files.

### Additional Context

The live sitemap is `https://dierkens.dev/sitemap-0.xml` and currently lists only four static routes. The sitemap index already points at that path. Four published posts return 200 and appear in RSS; the draft has no `published` date and is excluded by the shared filter. No sitemap dependency or lockfile change is part of this work.

### Potential Challenges

Astro build parses timezone-less `updated` timestamps and bakes them into the worker, so every clean build and verification step must run with `TZ=UTC`; an EST build shifts post instants. Old generated sitemap files can mask endpoint output, so remove generated build output before building. Removing the stock integration must not disturb the site origin or other integrations. If `context.site` is absent or not on the apex host, stop rather than hardcode a fallback.

### Out of Scope

RSS autodiscovery, post article metadata and JSON-LD, RSS content changes, visual or copy changes, theme or 404 work, analytics, deployment configuration, removing the unused sitemap package dependency, and editing generated build output or dated lifecycle records.

---

Priority: High
Estimated Impact: Significant
Related Issues: None

---

## 2. Feature Request: Add RSS feed autodiscovery to every page head

**Spec and plan:** `docs/specs/2026-12-20-post-discovery-metadata.md`; `docs/plans/2026-12-20-post-discovery-metadata.md` (Slice 2: Every page advertises the RSS feed)

**What to build:** Every public HTML page head contains one RSS autodiscovery link to `https://dierkens.dev/rss.xml` with exact attributes, while the existing RSS feed output stays unchanged.

**Blocked by:** None.

### Summary

Browsers and feed readers can discover the existing published-post RSS feed directly from every page head.

### Problem Statement

The site publishes a valid `/rss.xml` feed with four items, but no page advertises it through a head alternate link. Readers and feed-reader extensions must know the feed URL in advance, and comparable sites expose feed autodiscovery from their pages.

### Proposed Solution

Add one RSS alternate link with title `dierkens.dev` to the shared page head so every page rendered through that head emits `<link rel="alternate" type="application/rss+xml" title="dierkens.dev" href="https://dierkens.dev/rss.xml">`. Do not change feed generation, items, ordering, dates, links, or descriptions.

### Use Cases

- A reader on any page uses a browser or extension to subscribe to the site's RSS feed.
- A crawler or feed reader follows the head link to the existing published feed.
- A reviewer confirms every page has exactly one feed link and RSS behavior is unchanged.

### Acceptance Criteria

- [ ] Each of the eight public routes (`/`, `/work/`, `/about/`, `/blog/`, and the four published post routes) has exactly one `<link rel="alternate" type="application/rss+xml" title="dierkens.dev" href="https://dierkens.dev/rss.xml">` in the HTML head. (Spec Requirement 8; Plan Slice 2)
- [ ] The same single autodiscovery link appears in the Wrangler-served build output for at least one static and one post route. (Spec Requirement 8; Plan Slice 2)
- [ ] No page contains duplicate RSS alternate links. (Spec Requirement 8; Plan Slice 2)
- [ ] `/rss.xml` keeps HTTP 200, its existing four published items in the same order, and the same titles, descriptions, links, GUIDs, pubDate values, channel title, and channel description. (Spec Requirement 20; Plan Slice 2)
- [ ] Clean `TZ=UTC` check and build pass. (Spec Acceptance criteria: clean check/build; Plan Slice 2)

### Verification

- Remove generated app build output, then run `TZ=UTC pnpm --filter @dierkens.dev/dierkens.dev check` and `TZ=UTC pnpm --filter @dierkens.dev/dierkens.dev build`; both exit 0.
- Under a `TZ=UTC` dev server, fetch all eight public routes and assert each document has exactly one matching RSS alternate link with exact `rel`, `type`, `title`, and absolute `href` attributes.
- Fetch `/rss.xml` and confirm HTTP 200 with the same item set, order, and fields as baseline.
- Serve the fresh UTC build with the installed Wrangler Pages worker and assert the same RSS alternate link on one static route and one post route.
- Confirm the changed-file set stays within the shared page head only.

### Additional Context

The feed endpoint already returns four published items and excludes the draft. This ticket only adds page-head discovery. The shared head is used by all public pages, so one change covers every route.

### Potential Challenges

The link must be absolute on `https://dierkens.dev` rather than relative or local-origin. Adding it on a page that already has a head link could duplicate it, so every route gets a uniqueness check. This file is also touched by the article metadata ticket, so coordinate merges and re-run both checks.

### Out of Scope

Changing `/rss.xml` content, membership, order, or dates; adding feed categories; article metadata or JSON-LD; sitemap endpoints; page design or copy changes; analytics; deployment settings; and editing dated lifecycle records.

---

Priority: Medium
Estimated Impact: Moderate
Related Issues: None

---

## 3. Feature Request: Add article metadata and BlogPosting JSON-LD to published posts

**Spec and plan:** `docs/specs/2026-12-20-post-discovery-metadata.md`; `docs/plans/2026-12-20-post-discovery-metadata.md` (Slice 3: Published posts carry article metadata and BlogPosting JSON-LD)

**What to build:** Published posts expose `og:type=article`, article published and modified dates, article author and tag metadata, and a parseable BlogPosting JSON-LD object while static pages stay `website`, existing identity metadata and preview images stay intact, and all cross-surface checks pass.

**Blocked by:** cdierkens/dierkens.dev#53; cdierkens/dierkens.dev#54.

### Summary

Search and social consumers get accurate article metadata for every published post while Home, Work, About, and the blog index remain generic website pages with their existing identity metadata, preview images, and clean head tags.

### Problem Statement

Published post pages currently emit `og:type=website`, only Person JSON-LD, and no article date, author, or tag metadata. Post frontmatter already carries the needed title, description, published and updated dates, tags, and optional hero. Shared head changes must preserve canonical URLs, author meta, `og:site_name`, Person JSON-LD, Open Graph and Twitter tags, and preview image resolution on all routes.

### Proposed Solution

Extend the shared head with optional article data containing headline, published date, optional updated date, and tags. Post pages pass their frontmatter title as headline, exact published and updated dates, and tags in order while keeping the suffixed document title. When article data is present, emit `og:type=article`, article published time, conditional modified time, author URL `https://dierkens.dev/about/`, one `article:tag` per tag in order, and a separate BlogPosting JSON-LD script alongside the unchanged Person JSON-LD. Static pages pass no article data and remain `og:type=website` with no article tags or BlogPosting object. Preserve all existing metadata and preview image resolution.

### Use Cases

- Search and social platforms classify and preview each post with its own headline, description, dates, author, tags, and image.
- Hiring readers share a post and see accurate article metadata while Home, Work, About, and the blog index keep their existing website cards.
- A reviewer confirms exact per-post JSON-LD values, escaping, preserved identity tags, and unchanged RSS and draft behavior.

### Acceptance Criteria

- [ ] Home, Work, About, and `/blog/` keep `<meta property="og:type" content="website">`, contain no `article:*` tags and no BlogPosting JSON-LD, and preserve baseline `og:url`, `og:title`, `og:description`, `twitter:url`, `twitter:title`, and `twitter:description`. (Spec Requirement 9 and 16; Plan Slice 3)
- [ ] Each of the four published post pages emits `<meta property="og:type" content="article">`, never `website`, with `article:published_time`, `article:modified_time`, `article:author` equal to `https://dierkens.dev/about/`, and one `article:tag` per frontmatter tag in order using exact display text including `CI/CD`, `TypeScript`, and `JavaScript`. (Spec Requirements 10-14; Plan Slice 3)
- [ ] Under `TZ=UTC` route verification, article timestamps and BlogPosting `datePublished`/`dateModified` use the exact UTC values: pokedojo-card-search `2026-11-10T00:00:00.000Z` both; unix-principles-for-ai-agents `2026-11-03T00:00:00.000Z` both; pulumi-interpolate `2024-07-17T00:00:00.000Z` and `2024-11-10T18:35:00.000Z`; success-job `2024-12-03T00:00:00.000Z` and `2024-12-03T15:37:00.000Z`. (Spec Requirements 11, 12, 15; Plan Slice 3)
- [ ] Each post emits a parseable BlogPosting JSON-LD object alongside the unchanged Person JSON-LD with `@context` `https://schema.org`, `@type` `BlogPosting`, exact frontmatter `headline` and `description`, post canonical `url` and `mainEntityOfPage`, required dates, author Person name `Christopher Dierkens` and url `https://dierkens.dev/about/`, resolved absolute `image`, and `keywords` joined by `, ` in frontmatter order. (Spec Requirement 15; Plan Slice 3)
- [ ] Pulumi uses `https://dierkens.dev/images/pulumi-interpolate-hero.png` and the other three posts and all static pages use `https://dierkens.dev/images/og-default.png` in the applicable preview and BlogPosting image fields. (Spec Requirement 17; Plan Slice 3)
- [ ] All eight routes keep `<meta name="author" content="Christopher Dierkens">`, `og:site_name` `Christopher Dierkens`, baseline Person JSON-LD values, apex canonical URLs, and existing Open Graph and Twitter title, description, URL, and image tags. (Spec Requirement 16; Plan Slice 3)
- [ ] A post article without `updated` emits no `article:modified_time` and sets BlogPosting `dateModified` equal to `datePublished`. (Spec Requirement 15; Plan Slice 3)
- [ ] Rendered meta attributes and JSON-LD parse without error for actual titles, descriptions, and tags including `Pokémon`, apostrophes, and `CI/CD`. (Spec Requirement 18; Plan Slice 3)
- [ ] The draft preview in dev still has one post title, production `/blog/options-object-pattern/` still returns 302 to `/404`, `/rss.xml` is unchanged, and `/sitemap-0.xml` still has eight entries and no draft. (Spec Requirements 19 and 20; Plan Slice 3)
- [ ] Changed output contains no em dash, Spanilla, private job-search detail, or analytics/UTM code; changed files stay within the allowed paths with no package or lockfile changes. (Spec Requirements 21 and 22; Plan Slice 3)
- [ ] Clean `TZ=UTC` check and build pass. (Spec Acceptance criteria: clean check/build; Plan Slice 3)

### Verification

- Remove generated app build output, then run `TZ=UTC pnpm --filter @dierkens.dev/dierkens.dev check` and `TZ=UTC pnpm --filter @dierkens.dev/dierkens.dev build`; both exit 0 under `TZ=UTC`.
- Under a `TZ=UTC` dev server, fetch `/`, `/work/`, `/about/`, `/blog/`, and the four post routes. Assert static page metadata stays `website` with no article tags or BlogPosting JSON-LD, preserved baseline Open Graph and Twitter title/description/URL tags, and default preview images.
- Parse each post's HTML and JSON-LD. Assert exact `og:type`, article timestamps, author URL, ordered tag meta, exact BlogPosting values and unchanged Person fields, preview image paths, canonical, and all preserved meta tags. Assert rendered values containing `Pokémon`, apostrophes, and `CI/CD` parse cleanly.
- Exercise the updated-absent fallback with a temporary dev-only route under `TZ=UTC` that renders the shared head with an article object lacking `updated`; assert no `article:modified_time` tag and BlogPosting `dateModified` equals `datePublished`, then delete the temporary route and confirm it is absent.
- Repeat post metadata, JSON-LD timestamp, and sitemap lastmod assertions against the `TZ=UTC` Wrangler-served fresh build worker.
- Confirm `/rss.xml` matches baseline, the dev draft preview shows one heading, production draft route returns 302 to `/404`, and `/sitemap-0.xml` still has eight entries with no draft.
- Scan changed source and rendered copy for em dash, Spanilla, private job-search terms, and analytics/UTM; expect zero matches. Compare the changed-path union against the base commit and untracked paths scoped to the app and root manifests, confirming only allowed files changed and no manifest or lockfile changes.
- Re-run all checks after merging sibling tracks to catch conflicts in shared head or layout files.

### Additional Context

This ticket builds on the sitemap endpoints and shared RSS autodiscovery link from the first two tickets for final cross-surface verification. All four published posts have `published` and `updated` values; the fallback check covers the optional `updated` path required by the head contract. Person JSON-LD is preserved as a separate script from the new BlogPosting object.

### Potential Challenges

The document title includes a site suffix while BlogPosting headline must use the exact frontmatter title; passing the wrong value breaks metadata. Timezone-less `updated` timestamps in Pulumi and success-job require `TZ=UTC` for deterministic values in both dev and built worker output. Shared head and layout files overlap sibling theme, skip-link, and image candidates, so rebase and rerun both tracks' checks. Do not alter content to normalize dates or change Person JSON-LD.

### Out of Scope

Sitemap endpoint implementation beyond verification, RSS feed content changes, visual design or copy changes, system theming, 404 page, skip links, image-weight changes, analytics, deployment changes, and editing dated lifecycle records.

---

Priority: High
Estimated Impact: Significant
Related Issues: Blocked by cdierkens/dierkens.dev#53; cdierkens/dierkens.dev#54.
