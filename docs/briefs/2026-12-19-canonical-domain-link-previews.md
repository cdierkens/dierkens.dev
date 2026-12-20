---
title: Fix canonical domain and link previews
status: active
date: 2026-12-19
---

# Fix canonical domain and link previews

## Selected discovery

Selected discovery: `docs/discoveries/2026-12-19-hiring-surface-followups.md`, which has `status: active` (line 3). Under `## Selection` (lines 168-170), H1 selected all four candidates on 2026-12-19 for parallel tracks: canonical domain and link previews; RSS draft filtering; blog index and post hiring paths; and a Work or Projects page. This brief owns candidate 1, "Fix canonical domain and link previews" (lines 88-98), which the discovery ranked first (lines 136-138).

## Problem and current state

Every shared `https://dierkens.dev/...` URL declares its canonical URL on `https://example.com`. The Astro config still has the starter `site` value, and `BaseHead.astro` builds the canonical link from `Astro.site` (`apps/dierkens.dev/astro.config.mjs:16`; `apps/dierkens.dev/src/components/BaseHead.astro:12,28`). Live Home, About, blog index, and Pulumi post pages all returned `<link rel="canonical" href="https://example.com/...">` while their `og:url` used the real request URL; `BaseHead.astro:36-47` builds both `og:url` and `twitter:url` from `Astro.url`.

The sitemap and RSS feed inherit the same wrong host. The built sitemap index points at `https://example.com/sitemap-0.xml`, and the built and live `sitemap-0.xml` list only `https://example.com/`, `/about/`, and `/blog/` (`apps/dierkens.dev/dist/sitemap-index.xml`; `apps/dierkens.dev/dist/sitemap-0.xml`; live `https://dierkens.dev/sitemap-index.xml` and `/sitemap-0.xml` fetched 2026-12-19). The RSS channel link and every item link and `guid` use `https://example.com/...` because `rss.xml.js` passes `context.site` from Astro config (`apps/dierkens.dev/src/pages/rss.xml.js:5-15`; live `/rss.xml` fetched 2026-12-19). The feed also includes the unpublished Options Object Pattern draft as its first item, but filtering drafts is candidate 2 and out of scope here.

Shared links show starter art instead of a real preview. `BaseHead.astro` defaults `image` to `/placeholder-link-preview.png` (`BaseHead.astro:14-18`), Home, the blog index, and About pass no image (`index.astro:25`; `blog/index.astro:23`; `about.astro:5-10`), so they all emit that placeholder for `og:image` and `twitter:image`. `BlogPost.astro` passes each post's `hero` as the preview image and renders the same hero visibly (`BlogPost.astro:36-40,48-50`). Only the Pulumi post sets a hero, and it is `/blog-placeholder-3.jpg` (`src/content/blog/pulumi-interpolate.md:5`); the other four posts, including the draft, have no hero. Live responses confirm Home, About, and blog index use `/placeholder-link-preview.png`, and the Pulumi post uses `/blog-placeholder-3.jpg` for both its preview tags and its visible hero. Both current assets are 960x480 starter placeholders (`public/placeholder-link-preview.png`; `public/blog-placeholder-3.jpg`; discovery line 26).

The people affected are anyone who shares or receives a `dierkens.dev` link (hiring managers, referrers, recruiters, peers), search engines reading canonical and sitemap signals, feed readers, and readers of the Pulumi post who see placeholder hero art. The site has no analytics or conversion data, so the ranking impact is inferred from public page evidence (discovery line 17). `https://dierkens.dev` is live over Cloudflare, and `www.dierkens.dev` does not resolve, so the apex host is the only live canonical host (discovery line 27; live checks below).

## Verified evidence

- `apps/dierkens.dev/astro.config.mjs:15-19`: `site: "https://example.com"` with `mdx()`, `sitemap()`, `tailwind()`, `output: "server"`, and `cloudflare()` adapter. This is the starter host feeding canonical, sitemap, and RSS links.
- `apps/dierkens.dev/src/components/BaseHead.astro:12,28`: `canonicalURL = new URL(Astro.url.pathname, Astro.site)` is emitted as `<link rel="canonical" href={canonicalURL} />`. It strips query strings and uses configured site origin, not the request origin.
- `apps/dierkens.dev/src/components/BaseHead.astro:14-18`: default `image = "/placeholder-link-preview.png"`.
- `apps/dierkens.dev/src/components/BaseHead.astro:36-47`: `og:type` is always `website`; `og:url` and `twitter:url` use `Astro.url`; `og:image` and `twitter:image` use `new URL(image, Astro.url)`.
- `apps/dierkens.dev/src/pages/index.astro:25`, `apps/dierkens.dev/src/pages/blog/index.astro:23`, and `apps/dierkens.dev/src/pages/about.astro:5-10`: Home, blog index, and About mount `BaseHead` or `BlogPost` without an `image` or `hero`, so they inherit the placeholder preview.
- `apps/dierkens.dev/src/layouts/BlogPost.astro:36-40,48-50`: the layout passes `hero` as `BaseHead` `image` and renders `<img src={hero}>` when set.
- `apps/dierkens.dev/src/content/blog/pulumi-interpolate.md:5`: `hero: /blog-placeholder-3.jpg`. The other four posts (`options-object-pattern.md`, `pokedojo-card-search.md`, `success-job.md`, `unix-principles-for-ai-agents.md`, frontmatter lines 1-11) set no hero.
- `apps/dierkens.dev/src/pages/rss.xml.js:5-15`: RSS reads `getCollection('blog')`, sets `site: context.site`, and maps every post to `/blog/${post.slug}/` without `isPublishedBlog` filtering. The host link is this candidate; draft filtering is candidate 2.
- Live `curl` checks on 2026-12-19 returned HTTP 200 for `https://dierkens.dev/`, `/about/`, `/blog/`, and `/blog/pulumi-interpolate/`. All four returned canonical `https://example.com/...` and `og:url` on `https://dierkens.dev/...`.
- The same live checks returned `og:image` and `twitter:image` `https://dierkens.dev/placeholder-link-preview.png` on Home, About, and blog index. The Pulumi post returned `https://dierkens.dev/blog-placeholder-3.jpg` for both preview tags and `<img src="/blog-placeholder-3.jpg">`.
- Live `https://dierkens.dev/placeholder-link-preview.png` and `https://dierkens.dev/blog-placeholder-3.jpg` both return HTTP 200 with `image/png` and `image/jpeg`. Local `sips` and `file` report both assets as 960x480.
- `apps/dierkens.dev/dist/sitemap-index.xml` points at `https://example.com/sitemap-0.xml`; `apps/dierkens.dev/dist/sitemap-0.xml` lists three URLs, all on `https://example.com/`. `apps/dierkens.dev/dist` is gitignored (`git check-ignore apps/dierkens.dev/dist/sitemap-0.xml` exits 0), so these are generated build artifacts, and live `/sitemap-index.xml` and `/sitemap-0.xml` serve the same `example.com` values.
- Live `https://dierkens.dev/rss.xml` returns HTTP 200 `application/xml` with channel link `https://example.com/` and five item links and `guid` values on `https://example.com/blog/...`. The first item is `The Options Object Pattern`, an unpublished draft (`src/content/blog/options-object-pattern.md:1-7` has no `published` date).
- DNS checks on 2026-12-19: `dig +short dierkens.dev A` returned Cloudflare addresses `172.67.188.109` and `104.21.8.107`, plus IPv6 `2606:4700:3032::6815:86b` and `2606:4700:3032::ac43:bc6d`. `dig +short www.dierkens.dev A`, `AAAA`, and `CNAME` returned nothing. `curl https://www.dierkens.dev/` failed with exit 6, "Could not resolve host: www.dierkens.dev". `curl -I https://dierkens.dev/` returned HTTP 200 with `server: cloudflare`.
- Commit `e98c843` ("feat: better link previews") changed the default share image from `/blog-placeholder-1.jpg` to `/placeholder-link-preview.png` and wired `hero` through `BlogPost.astro`, but left `site: "https://example.com"` and the starter placeholder art in place. The Open Graph and Twitter tags already existed in its parent commit `4ea101c` (`4ea101c:apps/dierkens.dev/src/components/BaseHead.astro:35-47`).
- The tracker doc (`docs/agents/issue-tracker.md:42,48,54-55`) defines `gh` operations, and the scan used read-only `gh issue list` and `gh pr list` commands per that doc. On 2026-12-19, `gh issue list --state open` returned only issue #2, "Automatic light/dark mode" (created 2024-11-10, `https://github.com/cdierkens/dierkens.dev/issues/2`), which is unrelated. `gh pr list --state open` returned `[]`.
- `IDEAS.md:8-9` tracks the `example.com` `site` fix and the placeholder replacement as open items. `IDEAS.md:17` records `og:type=website` on blog posts as out-of-scope maintenance that could ride along if small.

## Callers, dependencies, and prior art

- `BaseHead.astro` is the single metadata entry point for every HTML page. It is imported only by Home (`src/pages/index.astro:3`), blog index (`src/pages/blog/index.astro:3`), and `BlogPost.astro` (`src/layouts/BlogPost.astro:2`), which serves About and every blog post. Changing `astro.config.mjs` `site` fixes canonical links across all of them, plus the sitemap and RSS host.
- `src/pages/rss.xml.js:10-14` shares `context.site` with the canonical fix. Candidate 2 also edits this file to filter drafts and handle dates, so those changes should be coordinated when planned and merged, but candidate 1 only needs the host correction.
- The sitemap is generated by `@astrojs/sitemap()` (`astro.config.mjs:17`) into gitignored `dist/` files. The repository has no deployment workflow; `.github` contains only issue templates. The fix reaches production only after a rebuild and deploy, and no code should hand-edit `dist/`.
- Preview art has two consumers: `BaseHead` for `og:image` and `twitter:image` on all pages, and `BlogPost.astro:48-50` for the visible Pulumi hero. A site-wide preview image replaces the default for Home, blog index, About, and any post without a hero; the Pulumi post needs its own real hero path.
- Comparable sites audited in the active discovery serve live-host canonical or `og:url` with real preview art: Brittany Chiang uses `og:url https://brittanychiang.com/` and `og:image https://brittanychiang.com/og.png` (discovery line 44), Simon Willison matches `og:url` to the live URL (line 54), Lee Robinson declares canonical `https://leerob.com` and a generated `opengraph-image.png` (line 74), and the synthesis lists live-host share metadata with a real preview image as table stakes (line 81).
- Prior commit `e98c843` changed the default share image and post hero wiring without fixing the host and kept starter art; the Open Graph and Twitter tags already existed since `4ea101c` (`4ea101c:apps/dierkens.dev/src/components/BaseHead.astro:35-47`). Later commits `304226b` (reading time), `b8290d0`, `bed2c24`, and `ff99131` (hiring copy and site description) left `astro.config.mjs` `site`, the preview default, and the Pulumi hero unchanged. Current branch `main` is at `ff99131`.

## Constraints and accepted decisions

- The app is Astro 4 with server output and the Cloudflare adapter (`apps/dierkens.dev/astro.config.mjs:18-19`; `apps/dierkens.dev/package.json:12-21`). `site` must be an absolute URL matching the production host for canonical, RSS, and sitemap output.
- Confirmed live host: `https://dierkens.dev` serves the site over Cloudflare and `www.dierkens.dev` does not resolve. The apex host is the confirmed canonical host, matching the discovery assumption and selection (discovery lines 27, 91, 163). Cloudflare custom-domain settings are not in the repo, so dashboard confirmation before deployment remains a non-blocking validation step.
- Public copy avoids em dashes (discovery line 19). Approved role wording is in `apps/dierkens.dev/src/consts.ts:4-6` and Home (`src/pages/index.astro:32-37`): Staff Software Engineer, full-stack with backend and platform depth, payments infrastructure, and AI developer tooling, remote in the US and authorized without sponsorship. Any generated preview art should align with that wording (discovery line 95).
- Scope is candidate 1 only: canonical host on pages, sitemap, and feed; real preview art replacing `/placeholder-link-preview.png`; real Pulumi hero and preview replacing `/blog-placeholder-3.jpg`. Draft filtering in RSS belongs to candidate 2, and tag pages, post hiring blocks, and a Work page belong to candidates 3 and 4.
- Optional cleanup explicitly left out of the core outcome: `og:type=article` on posts and unused starter placeholder images (`BaseHead.astro:36`; discovery line 154; `IDEAS.md:17`). They can ride along only if the implementation stays small.
- No analytics, traffic logs, or conversion data exist in the repo (discovery line 17). Impact cannot be measured from repo data.
- This document run may write only this brief and its report. No code, config, existing docs, specs, plans, tickets, branches, commits, or tracker state are changed.

## Unknowns and unverified claims

- Preview art direction is not chosen. The candidate outcome requires a real preview image instead of a placeholder and real art for the Pulumi post, but not a specific visual, file format, or count. Non-blocking assumption: one branded site-wide preview image using approved name and role wording is enough for Home, blog index, About, and posts without a hero, and the Pulumi post gets a dedicated real hero and preview image. Per-post preview images for all posts are optional and can be deferred. Validation: review the art and copy in the spec or implementation, then check fresh link previews after deploy.
- Current placeholder assets are 960x480. Target dimensions for the replacement art are not specified in the repo or discovery. Validation: choose dimensions in the spec to fit the `summary_large_image` card and the 1020x510 hero box (`BlogPost.astro:49`).
- Cloudflare custom-domain, redirect, and build settings are not in the repo. Live DNS and HTTP confirm the current apex-only behavior, but not whether a dashboard setting or redirect rule should be adjusted. Validation: inspect Cloudflare settings before deploy if the spec touches deployment config.
- The repository has no deployment workflow, so how production builds are triggered is unverified. A config fix only reaches live pages, sitemap, and feed after the next deployment.
- Social platforms and browsers may cache old canonical or preview values for previously shared URLs after deploy. Validation: re-fetch previews with a platform debugger or fresh URL after deployment. This is operational and non-blocking.
- Whether any feed readers subscribe today is unknown (discovery line 109); it does not change the host fix here.
- The discovery cited `BaseHead.astro:8` for the canonical URL, while the current file builds it at line 12 and emits it at line 28. The brief uses the current line numbers; the claim is unchanged.
- Whether to include `og:type=article` for posts is undecided and non-blocking. The discovery lists it as optional ride-along maintenance, and `BaseHead.astro:36` currently hardcodes `website` for all pages.

## Current-state doc updates

None applied. There are no ADRs, glossary entries, or current-state architecture docs in the repo; only dated discovery, brief, spec, plan, ticket, and report records plus `IDEAS.md`. This run is restricted to writing this brief and its report, so no existing doc was edited. Proposed later cleanup, not applied and not part of candidate 1: `IDEAS.md` still has stale lines 6 (About and Home rework is shipped in #7 and #8), 10 (LinkedIn and email are in `SocialLinks.astro` and hiring surfaces), 14 (`docs/agents/issue-tracker.md` now exists), and 24 (the About and Home work is shipped). `IDEAS.md:8-9` remains accurate today for this candidate and would move to Done after implementation.

## Durable changes (H5)

None. Setting `site` to the live apex and replacing placeholder preview art corrects starter configuration and assets; no accepted decision, architecture rule, or glossary term exists or changes. The confirmed live apex host is recorded as a deployment constraint above, not as a new architecture rule.

## Open questions

None blocking. Preview art direction, dimensions, and whether to add per-post images are recorded as non-blocking unknowns above and should be settled in the spec or implementation. `og:type=article` on posts is an optional non-blocking cleanup.
