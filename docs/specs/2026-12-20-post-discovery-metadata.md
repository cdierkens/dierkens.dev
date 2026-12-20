---
title: Complete post discovery metadata
status: active
date: 2026-12-20
---

# Complete post discovery metadata

## Problem

Published posts are live, but machine consumers do not get complete discovery signals for them. The live `https://dierkens.dev/sitemap-0.xml` contains only `/`, `/about/`, `/blog/`, and `/work/` and omits all four published post routes. No page advertises the existing `/rss.xml` feed through a head alternate link. Post pages emit `og:type=website`, only Person JSON-LD, and no article date, author, or tag metadata.

Hiring managers, recruiters, referrers, peers, feed-reader users, and search or social crawlers all rely on these signals to find, preview, and classify Chris's staff-level writing. The repo has no analytics or Search Console data, so success is judged from rendered metadata and live behavior rather than traffic measurements.

## Goals and success signals

- `/sitemap-index.xml` and `/sitemap-0.xml` remain valid XML on `https://dierkens.dev`, and `sitemap-0.xml` lists every published post alongside the four static routes with no drafts or duplicates.
- Every HTML page advertises `https://dierkens.dev/rss.xml` through a single RSS autodiscovery link.
- Published post pages carry `og:type=article`, article date, author, and tag metadata, and a valid BlogPosting JSON-LD object.
- Home, Work, About, and the blog index keep `og:type=website` and their existing metadata, with no article metadata leaked onto them.
- Existing canonical URLs, Person JSON-LD, author meta, `og:site_name`, Open Graph and Twitter tags, preview images, RSS output, draft redirects, and public copy stay correct.
- Fresh `check` and `build` pass, and rendered metadata assertions cover all eight public routes, the draft route, the sitemap endpoints, and RSS.

## Users and use cases

- **Primary:** hiring managers, recruiters, referrers, and peers who find or share posts through search, social previews, or a feed reader. They should see accurate post titles, descriptions, dates, tags, author, and preview images.
- **Secondary:** readers who discover the existing RSS feed from a browser or feed-reader extension through page-head autodiscovery.
- **Crawlers and consumers:** search engines reading the sitemap with last-modified dates and structured data, and social platforms reading article Open Graph tags.
- **Current workaround:** posts are reachable only through internal links, blog index navigation, and the RSS feed file itself; posts are absent from the sitemap and carry only generic website metadata.

## Requirements

1. `/sitemap-0.xml` returns HTTP 200 with an XML content type and a valid `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` document.
2. `/sitemap-0.xml` contains exactly one `<url>` entry for each static route: `/`, `/about/`, `/blog/`, and `/work/`, each with an absolute `<loc>` on `https://dierkens.dev`.
3. `/sitemap-0.xml` contains exactly one `<url>` entry for each published post route: `/blog/pokedojo-card-search/`, `/blog/unix-principles-for-ai-agents/`, `/blog/pulumi-interpolate/`, and `/blog/success-job/`, each with an absolute `<loc>` on `https://dierkens.dev`.
4. `/sitemap-0.xml` excludes `options-object-pattern` and any future post without a `published` date before the current time, using the shared `isPublishedBlog` rule.
5. Every post `<url>` entry in `/sitemap-0.xml` includes a `<lastmod>` value equal to the post frontmatter `updated` date in UTC `YYYY-MM-DD` form, and static route entries omit `<lastmod>`.
6. `/sitemap-index.xml` returns HTTP 200 with an XML content type and references only `https://dierkens.dev/sitemap-0.xml` inside a valid `<sitemapindex>`.
7. `apps/dierkens.dev/astro.config.mjs` no longer registers the stock `@astrojs/sitemap` integration, keeps `site: "https://dierkens.dev"`, and leaves the other integrations and markdown plugins unchanged.
8. Every HTML page rendered through `BaseHead.astro` contains exactly one `<link rel="alternate" type="application/rss+xml" title="dierkens.dev" href="https://dierkens.dev/rss.xml">` element in the head.
9. Home, Work, About, and the blog index keep `<meta property="og:type" content="website">` and contain no `article:*` Open Graph tags and no BlogPosting JSON-LD.
10. Every published post page emits `<meta property="og:type" content="article">` and does not emit `website` for `og:type`.
11. Every published post page emits `<meta property="article:published_time">` with the post `published` date in ISO 8601 UTC form from `toISOString()`.
12. Every published post page with an `updated` value emits `<meta property="article:modified_time">` with the post `updated` date in ISO 8601 UTC form from `toISOString()`.
13. Every published post page emits `<meta property="article:author" content="https://dierkens.dev/about/">`.
14. Every published post page emits one `<meta property="article:tag">` per frontmatter tag, in frontmatter order, with the exact display text including capitalization and punctuation.
15. Every published post page emits a parseable JSON-LD `<script>` that includes a `BlogPosting` object alongside the preserved Person JSON-LD, with `@context` `https://schema.org`, `@type` `BlogPosting`, `headline` equal to the frontmatter `title` (not the document `<title>` with site suffix), `description` equal to the frontmatter `description`, `url` and `mainEntityOfPage` equal to the post canonical URL, `datePublished` from `published.toISOString()`, `dateModified` from `updated.toISOString()` when present or `published.toISOString()` otherwise, `author` Person with name `Christopher Dierkens` and url `https://dierkens.dev/about/`, `image` equal to the absolute resolved preview image URL, and `keywords` equal to frontmatter tags joined by `, ` in order.
16. Every page keeps the existing Person JSON-LD fields and values from `BaseHead.astro:21-44`, plus canonical, author meta, `og:site_name`, `og:url`, `og:title`, `og:description`, `og:image`, and Twitter title, description, URL, and image tags.
17. Preview image resolution is preserved: posts without a hero and static pages use `https://dierkens.dev/images/og-default.png`, while the Pulumi post uses `https://dierkens.dev/images/pulumi-interpolate-hero.png` in `og:image`, `twitter:image`, and BlogPosting `image`.
18. Meta attributes and JSON-LD serialize safely so the actual post titles, descriptions, and tags, including apostrophes, `Pokémon`, and `CI/CD`, parse without malformed HTML or JSON.
19. The unpublished draft preview in `astro dev` still renders with one post title, while production `/blog/options-object-pattern/` still returns 302 to `/404` and the draft is absent from the sitemap and RSS.
20. `/rss.xml` keeps HTTP 200, its four published items in date-descending order, and the same titles, descriptions, links, GUIDs, pubDate values, channel title, and channel description as before.
21. Changed public output contains no em dashes, no Spanilla name or link, no private job-search details, and no analytics, UTM, or tracking code; metadata reuses existing frontmatter and `consts.ts` copy.
22. Implementation changes stay within these exact paths: `apps/dierkens.dev/astro.config.mjs`, `apps/dierkens.dev/src/components/BaseHead.astro`, `apps/dierkens.dev/src/layouts/BlogPost.astro`, `apps/dierkens.dev/src/pages/sitemap-index.xml.js` or `apps/dierkens.dev/src/pages/sitemap-index.xml.ts`, `apps/dierkens.dev/src/pages/sitemap-0.xml.js` or `apps/dierkens.dev/src/pages/sitemap-0.xml.ts`, optional helper `apps/dierkens.dev/src/components/sitemap.lib.ts`, and optional verification script `apps/dierkens.dev/scripts/verify-post-discovery-metadata.mjs`. Existing content, `consts.ts`, `rss.xml.js`, existing pages, styles, and package manifest stay unchanged.

## Acceptance criteria

- [ ] `rm -rf apps/dierkens.dev/dist && pnpm --filter @dierkens.dev/dierkens.dev check && pnpm --filter @dierkens.dev/dierkens.dev build` exits 0.
- [ ] A fresh route response for `/sitemap-0.xml` returns HTTP 200 with an XML content type and parses as a valid `urlset` with exactly 8 `<url>` entries: the four static routes and four published posts, with no duplicates and all `<loc>` values on `https://dierkens.dev`.
- [ ] The `/sitemap-0.xml` entries include post `lastmod` values `2026-11-10`, `2026-11-03`, `2024-11-10`, and `2024-12-03` for `pokedojo-card-search`, `unix-principles-for-ai-agents`, `pulumi-interpolate`, and `success-job`, and no static entry has `<lastmod>`.
- [ ] `/sitemap-index.xml` returns HTTP 200 XML containing only `https://dierkens.dev/sitemap-0.xml` as a sitemap `<loc>`.
- [ ] `/sitemap-0.xml`, `/sitemap-index.xml`, and `/rss.xml` contain no `options-object-pattern` reference, and a production request to `/blog/options-object-pattern/` returns 302 to `/404`.
- [ ] The sitemap route imports and calls `getPublishedBlogs` or `isPublishedBlog` with `new Date()`, and a source or helper check confirms the shared filter excludes a synthetic post whose `published` date is in the future.
- [ ] `astro.config.mjs` diff only removes the `@astrojs/sitemap` import and `sitemap()` integration call; `site: "https://dierkens.dev"`, `mdx()`, `tailwind()`, `output: "server"`, `adapter: cloudflare()`, and the `remarkPlugins: [remarkReadingTime, remarkMermaid]` array match the baseline.
- [ ] Every one of the eight public routes (`/`, `/work/`, `/about/`, `/blog/`, and the four published posts) has exactly one `<link rel="alternate" type="application/rss+xml" title="dierkens.dev" href="https://dierkens.dev/rss.xml">`.
- [ ] Home, Work, About, and `/blog/` each have `<meta property="og:type" content="website">`, no `article:*` meta tags, and no `BlogPosting` JSON-LD.
- [ ] Each of the four published post pages has `<meta property="og:type" content="article">`, no `og:type` value of `website`, `article:published_time`, `article:modified_time`, `article:author` equal to `https://dierkens.dev/about/`, and one `article:tag` per frontmatter tag in order with exact display text, including `CI/CD`, `TypeScript`, and `JavaScript`.
- [ ] With route verification run under `TZ=UTC`, each post page has parseable JSON-LD containing a `BlogPosting` object and retains the existing Person JSON-LD object unchanged. For each post, the BlogPosting object matches these exact values: `pokedojo-card-search` has `headline` `Searching Pokémon cards by what they do`, `url` and `mainEntityOfPage` `https://dierkens.dev/blog/pokedojo-card-search/`, `datePublished` and `dateModified` `2026-11-10T00:00:00.000Z`, `image` `https://dierkens.dev/images/og-default.png`, `keywords` `ai, search, embeddings, pokemon, TypeScript`; `unix-principles-for-ai-agents` has `headline` `Unix principles for AI agents`, `url` and `mainEntityOfPage` `https://dierkens.dev/blog/unix-principles-for-ai-agents/`, `datePublished` and `dateModified` `2026-11-03T00:00:00.000Z`, `image` `https://dierkens.dev/images/og-default.png`, `keywords` `ai, agents, unix`; `pulumi-interpolate` has `headline` `Pulumi in Python: Translating Interpolation`, `url` and `mainEntityOfPage` `https://dierkens.dev/blog/pulumi-interpolate/`, `datePublished` `2024-07-17T00:00:00.000Z`, `dateModified` `2024-11-10T18:35:00.000Z`, `image` `https://dierkens.dev/images/pulumi-interpolate-hero.png`, `keywords` `pulumi, iac, python, TypeScript, JavaScript`; `success-job` has `headline` `Who decides your build is green?`, `url` and `mainEntityOfPage` `https://dierkens.dev/blog/success-job/`, `datePublished` `2024-12-03T00:00:00.000Z`, `dateModified` `2024-12-03T15:37:00.000Z`, `image` `https://dierkens.dev/images/og-default.png`, `keywords` `CI/CD, quick-tip`. Each has `@context` `https://schema.org`, `@type` `BlogPosting`, author Person name `Christopher Dierkens` and url `https://dierkens.dev/about/`, and `description` equal to its exact frontmatter description. The corresponding `article:published_time` and `article:modified_time` meta values use the same four published and modified timestamps.
- [ ] All eight public routes keep `<meta name="author" content="Christopher Dierkens">`, `og:site_name` `Christopher Dierkens`, the baseline Person JSON-LD fields and values, and canonical URLs on `https://dierkens.dev`; each post also keeps `og:url`, `og:title`, `og:description`, `twitter:url`, `twitter:title`, and `twitter:description`.
- [ ] Home, Work, About, and `/blog/` each use `https://dierkens.dev/images/og-default.png` in `og:image` and `twitter:image`; each post keeps `og:image` and `twitter:image` correct, with Pulumi using `https://dierkens.dev/images/pulumi-interpolate-hero.png` and the other posts using `https://dierkens.dev/images/og-default.png`.
- [ ] Rendered meta attributes and JSON-LD parse without errors for all actual post titles, descriptions, and tags, including `Pokémon`, apostrophes, and `CI/CD`.
- [ ] `astro dev` still shows the single post title heading for the draft preview, and `/rss.xml` still has the same four published items in the same order with the same links, GUIDs, dates, titles, and descriptions.
- [ ] A source and rendered-copy scan finds no em dash, Spanilla, private job-search detail, or analytics/UTM code in changed files.
- [ ] The changed-file diff is limited to the exact allowed paths in requirement 22; `astro.config.mjs` has no `sitemap()` integration while keeping its other settings, and `package.json` and `pnpm-lock.yaml` are unchanged.

## Non-goals

- Changing RSS item membership, ordering, dates, links, descriptions, or channel copy.
- Blog index layout, copy, tags, featured post, or post page visual design.
- Adding tag routes, site search, per-post share art, or new hero images.
- System light or dark mode, the 404 page, skip links, or image-weight changes; those are sibling candidates.
- Changing `og:type` on non-post pages, Person JSON-LD identity fields, canonical host, or preview image paths.
- Removing the unused `@astrojs/sitemap` package dependency or updating the lockfile.
- Analytics, Search Console, UTM, Cloudflare settings, redirects, or deployment pipeline changes.
- Editing generated `dist/` files by hand or rewriting prior dated records.

## Decisions

- Replace the stock sitemap integration with Astro route endpoints preserving the current `/sitemap-index.xml` and `/sitemap-0.xml` URLs. Dynamic post routes come from the content collection, so endpoint handlers can use `getPublishedBlogs` and `isPublishedBlog` directly without duplicating slug or frontmatter parsing in config.
- Keep the sitemap index with one child sitemap for continuity with the URLs already served. Its `<loc>` uses the configured `site` origin.
- Order sitemap URLs as the four static routes in their current order, then published posts newest first with slug tiebreaking. This is deterministic and matches the site's date-descending blog ordering.
- Include `<lastmod>` only for post URLs, using frontmatter `updated` in UTC `YYYY-MM-DD` form. Static routes have no updated date and omit it.
- Leave the `@astrojs/sitemap` package in `package.json` untouched for this track to avoid lockfile churn; it is unused after config removal and can be cleaned separately.
- Add the RSS autodiscovery link in shared `BaseHead.astro` with the absolute URL `https://dierkens.dev/rss.xml` and title from `SITE_TITLE` (`dierkens.dev`). Every page already uses `BaseHead`, so every landing surface advertises the feed.
- Use `og:type=article` and article Open Graph tags on post pages only. `article:author` points to `https://dierkens.dev/about/`, matching the visible byline destination and keeping identity self-hosted.
- Emit a separate `BlogPosting` JSON-LD script on posts alongside the existing Person JSON-LD. `BlogPosting` is more specific than `Article`, and separate scripts avoid restructuring the preserved Person object. `dateModified` falls back to `published` when `updated` is absent.
- Use ISO 8601 strings from `toISOString()` for article dates and JSON-LD, and date-only UTC for sitemap `lastmod`, matching the existing date values parsed by the content schema. Run route verification with `TZ=UTC` so timezone-less frontmatter timestamps `2024-11-10T18:35` and `2024-12-03T15:37` parse deterministically to `2024-11-10T18:35:00.000Z` and `2024-12-03T15:37:00.000Z`, matching the UTC production runtime.
- Verify with clean `check`, `build`, and rendered route assertions because the app has no test script and no new test framework is introduced. An optional single verification script may live at `apps/dierkens.dev/scripts/verify-post-discovery-metadata.mjs`.

## Open questions

None.

## Risks and rollback

- **Risk:** removing the sitemap integration while an old generated `dist/sitemap-index.xml` or `sitemap-0.xml` exists could mask route output or produce stale files. Mitigation: remove `apps/dierkens.dev/dist` before `check` and `build`, then inspect fresh output. Rollback: revert the implementation commit.
- **Risk:** a sitemap endpoint could leak drafts or scheduled posts if it reads the full collection without the shared time-aware filter. Mitigation: use `getPublishedBlogs` and `isPublishedBlog` with the current time and assert the draft is absent. Rollback: revert the endpoint route.
- **Risk:** metadata attributes or JSON-LD could break on titles, descriptions, or tags with quotes, ampersands, or unicode. Mitigation: serialize through safe helpers and parse rendered HTML and JSON-LD in verification. Rollback: revert the `BaseHead.astro` and `BlogPost.astro` changes.
- **Risk:** `BaseHead.astro` and `BlogPost.astro` are shared with sibling candidates for theming, skip links, or images, causing merge conflicts. Mitigation: keep edits minimal and rebase sequentially during integration, re-running all metadata checks after each merge. Rollback: revert the affected commit.
- **Risk:** changing `og:type` could regress static page share cards or existing canonical and image tags. Mitigation: assert exact head tags on all eight routes and preserve Person JSON-LD. Rollback: revert the metadata changes while keeping the sitemap and feed discovery endpoints if desired.
- **Rollback overall:** all changes are code and generated XML responses with no data migration; revert the implementation commit to restore the prior sitemap integration and generic metadata.
