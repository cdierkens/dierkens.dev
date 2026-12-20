---
title: Complete post discovery metadata
status: active
date: 2026-12-20
---

# Complete post discovery metadata

## Source

- Spec: `docs/specs/2026-12-20-post-discovery-metadata.md` (status active after H2 approval on 2026-12-20)
- Brief: `docs/briefs/2026-12-20-post-discovery-metadata.md` (status active)
- Challenge: `docs/reports/challenge-artifact-spec-2026-12-20-post-discovery-metadata-round-2.report.json` (pass)
- Plan challenge: `docs/reports/challenge-artifact-plan-2026-12-20-post-discovery-metadata-round-3.report.json` (pass after human-approved resolution of round 2 findings)

## Approach and decisions

Deliver in three vertical slices: sitemap endpoints with published posts, a shared RSS autodiscovery link, and post-specific article metadata with BlogPosting JSON-LD.

- **Sitemap endpoints:** remove the stock `@astrojs/sitemap` integration from `astro.config.mjs` and add `apps/dierkens.dev/src/pages/sitemap-0.xml.ts` and `apps/dierkens.dev/src/pages/sitemap-index.xml.ts`. `sitemap-0.xml.ts` uses `getCollection("blog")` with `getPublishedBlogs(blogs, new Date())`, sorts ties by slug for deterministic order, and emits the four static routes first followed by published posts. Preserve `/sitemap-index.xml` and `/sitemap-0.xml` paths. Use `context.site` as the origin source; config supplies `https://dierkens.dev`. If `context.site` is absent or its origin is not `https://dierkens.dev`, stop as a configuration error rather than hardcoding a fallback. Use XML escaping for generated text, `Content-Type: application/xml; charset=utf-8`, post-only `<lastmod>` from `updated.toISOString().slice(0, 10)`, and an index file referencing only `https://dierkens.dev/sitemap-0.xml`.
- **RSS autodiscovery:** import `SITE_TITLE` in `BaseHead.astro`; always emit `<link rel="alternate" type="application/rss+xml" title={SITE_TITLE} href={new URL("/rss.xml", Astro.site).toString()} />`. The site config supplies `https://dierkens.dev`, giving the exact required absolute URL and title on every page.
- **Article metadata:** extend `BaseHead.astro` with optional `article` props containing `headline` (frontmatter title), `published`, optional `updated`, and `tags`. `BlogPost.astro` passes `article={{ headline: title, published, updated, tags }}` while keeping its suffixed document `title`. `BaseHead` sets `og:type` to `article` only when `article` is present, emits `article:published_time`, conditional `article:modified_time`, `article:author` resolved to `https://dierkens.dev/about/`, and one `article:tag` per tag in frontmatter order. It adds a separate `BlogPosting` JSON-LD script after the preserved Person script with the fields required by the spec. Static pages pass no `article` prop and remain `website` with no article metadata.
- **Preservation:** leave Person JSON-LD, canonical, author meta, `og:site_name`, Open Graph/Twitter title and description tags, preview image resolution, content, `consts.ts`, `rss.xml.js`, and existing pages untouched. `image` resolves through `new URL(image, Astro.site).toString()` for BlogPosting `image` and matches existing `og:image` behaviour.
- **Verification:** Astro build parses timezone-less frontmatter `updated` values into Date instants and bakes them into the generated Cloudflare worker, so an EST build of current source yields shifted post timestamps (`2024-11-10T23:35:00.000Z` and `2024-12-03T20:37:00.000Z`) instead of the spec UTC values. Run every clean `check`, `build`, dev server, and Wrangler check used for verification with `TZ=UTC`, require the production build environment to build with `TZ=UTC`, and assert article/JSON-LD timestamps and sitemap `lastmod` against both `astro dev` and the Wrangler-served `dist` worker. `astro preview` is unsupported by the Cloudflare adapter, so use `astro dev` for rendered HTML and XML responses, clean build for output checks, and the installed Wrangler binary for production-like worker checks. No new test framework or package script is added; an optional single script may live at `apps/dierkens.dev/scripts/verify-post-discovery-metadata.mjs`.

## Rejected alternatives

- **Keep `@astrojs/sitemap` with `customPages`:** rejected because published post routes come from a content collection and would require duplicating slug and frontmatter parsing in config. Endpoint routes reuse `getPublishedBlogs` and `isPublishedBlog`.
- **Generate posts into the sitemap at build time with a generated JSON file:** rejected as extra build orchestration for no benefit over request-time endpoint routes.
- **Add `/sitemap.xml` and retire `/sitemap-index.xml` or `/sitemap-0.xml`:** rejected because existing URLs are already live and the spec preserves them.
- **Pass the document `<title>` (with site suffix) into `BlogPosting.headline`:** rejected because Schema.org headline should match the frontmatter title, and the spec requires exact values.
- **Add `article` metadata by guessing post type from URL in `BaseHead`:** rejected because `BlogPost.astro` already owns the post-specific props and static pages should remain `website`.
- **Add a new dependency or test framework:** rejected because the app has no test script and clean check/build plus scripted rendered assertions cover the spec.

## Repo facts

- Current main is `5a8390d` ("Extract Spanilla packages into separate repo"); cited site source is unchanged from `d5a1685`.
- `apps/dierkens.dev/astro.config.mjs:5,15-23` imports `sitemap` and registers `mdx(), sitemap(), tailwind()` with `site: "https://dierkens.dev"`, `output: "server"`, Cloudflare adapter, and remark plugins. No sitemap options are passed.
- Live `https://dierkens.dev/sitemap-0.xml` on 2026-12-20 returns 522 bytes with only `/`, `/about/`, `/blog/`, and `/work/`; `sitemap-index.xml` points to `https://dierkens.dev/sitemap-0.xml`. Four published posts return 200 and appear in RSS.
- `apps/dierkens.dev/src/components/blog.lib.ts:9-21` provides `isPublishedBlog` and `getPublishedBlogs`; `getPublishedBlogs` filters and sorts by `published` descending. It does not tiebreak equal dates by slug.
- `apps/dierkens.dev/src/content/config.ts:3-13` defines required `title`, `description`, `created`, `updated`; optional `published`, `hero`; `tags` defaulting to `[]`. Four published posts: `pokedojo-card-search` (published/updated 2026-11-10), `unix-principles-for-ai-agents` (2026-11-03), `pulumi-interpolate` (published 2024-07-17, updated 2024-11-10, hero image), `success-job` (2024-12-03). Draft `options-object-pattern.md` has no `published`.
- `apps/dierkens.dev/src/pages/blog/[...slug].astro:6-23` loads all posts, finds by slug, redirects missing or draft routes to `/404` outside dev, and passes `published={page.data.published ?? page.data.created}` and spread `page.data` to `BlogPost`.
- `apps/dierkens.dev/src/components/BaseHead.astro:5,13-19,53-81` imports only `SITE_AUTHOR`, builds canonical from `Astro.site`, accepts title/description/image only, emits Person JSON-LD, and hardcodes `og:type=website` and standard Open Graph/Twitter tags. It does not import `SITE_TITLE` or reference RSS.
- `apps/dierkens.dev/src/layouts/BlogPost.astro:13-31,37-41,57-95` receives `title`, `description`, `published`, `hero`, optional `updated`, `tags`, and `readingTime`, passes only document title, description, and hero to `BaseHead`, and renders byline, tags, dates, and reading time visibly.
- `apps/dierkens.dev/src/pages/blog/index.astro:17-20,27` and Home/Work/About render `BaseHead` without an article prop. `src/pages/rss.xml.js:6-34` already returns four published items with apex links; no RSS change is needed.
- `apps/dierkens.dev/package.json:5-11` has `dev`, `start`, `check`, `build`, and `astro` scripts with no test script. `apps/dierkens.dev/dist` is present in the checkout; `IDEAS.md:16` records `astro check` OOMs when `dist/` exists, so remove `dist` before check.
- `apps/dierkens.dev/public/images/og-default.png` and `/images/pulumi-interpolate-hero.png` exist. `BaseHead.astro:18` defaults `image` to `/images/og-default.png`; Pulumi frontmatter sets `hero: /images/pulumi-interpolate-hero.png`.
- Prior canonical spec `docs/specs/2026-12-19-canonical-domain-link-previews.md` protects apex canonical, identity metadata, and preview images. This track intentionally changes `og:type` on posts only; `IDEAS.md:17` records that current generic behaviour and is not modified in implementation.
- Installed `@astrojs/sitemap` 3.2.1 remains in `package.json`; removing the package dependency and lockfile churn are non-goals. No other source imports it.

## Slices

### Slice 1: Sitemap endpoints include static routes and published posts

- **Value:** `/sitemap-index.xml` and `/sitemap-0.xml` serve valid XML listing all four published posts alongside the four static routes, with no drafts and deterministic dates, replacing the four-route stock sitemap.
- **Scope:** Remove `sitemap` import and `sitemap()` call from `astro.config.mjs`; add `src/pages/sitemap-0.xml.ts` and `src/pages/sitemap-index.xml.ts` with XML responses, published post enumeration, deterministic sort, `lastmod`, and apex origin. Excludes RSS alternate link and post article metadata.
- **Touches:** `apps/dierkens.dev/astro.config.mjs`, `apps/dierkens.dev/src/pages/sitemap-0.xml.ts`, `apps/dierkens.dev/src/pages/sitemap-index.xml.ts`. Revalidate paths before editing.
- **Acceptance criteria:** Spec requirements 1-7 and acceptance criteria covering clean check/build, sitemap-0 entries, lastmods, sitemap-index, draft exclusion, shared filter/future-date exclusion, and config diff. `/sitemap-0.xml` has exactly eight `<url>` entries with exact post `lastmod` values, static entries with zero `<lastmod>` elements, no draft, no duplicates, and apex `<loc>` values; XML root is `urlset` with `xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"`; `/sitemap-index.xml` has `sitemapindex` root and references only `https://dierkens.dev/sitemap-0.xml`; `astro.config.mjs` differs only by removing the sitemap import and call; future-dated and unpublished posts are excluded through shared filter helpers.
- **Verification:**
  - Run `rm -rf apps/dierkens.dev/dist && TZ=UTC pnpm --filter @dierkens.dev/dierkens.dev check && TZ=UTC pnpm --filter @dierkens.dev/dierkens.dev build`; expect exit 0. Confirm `git diff -- apps/dierkens.dev/astro.config.mjs` shows only sitemap import/call removal and preserved `site`, `mdx()`, `tailwind()`, `output`, `adapter`, and remark plugins.
  - Start dev server with `TZ=UTC pnpm --dir apps/dierkens.dev exec astro dev --host 127.0.0.1 --port 4321` in background. Fetch `/sitemap-0.xml` and `/sitemap-index.xml`; assert HTTP 200, XML content type, parseable XML, root `urlset` with namespace `http://www.sitemaps.org/schemas/sitemap/0.9`, root `sitemapindex` with namespace `http://www.sitemaps.org/schemas/sitemap/0.9`, exact static and post URL order (`/`, `/about/`, `/blog/`, `/work/`, `/blog/pokedojo-card-search/`, `/blog/unix-principles-for-ai-agents/`, `/blog/success-job/`, `/blog/pulumi-interpolate/`), exact lastmods (`2026-11-10`, `2026-11-03`, `2024-12-03`, `2024-11-10` in corresponding post entries), zero `<lastmod>` children on the four static entries, all locs on `https://dierkens.dev`, no `options-object-pattern`, and sitemap-index single loc `https://dierkens.dev/sitemap-0.xml`.
  - Run a one-off Node helper check importing `blog.lib.ts` with `TZ=UTC`: a published post in the past is included, a post with no `published` date is excluded, and a post with a future `published` date is excluded. Also inspect the sitemap route source to confirm it calls `getPublishedBlogs` or `isPublishedBlog` with `new Date()` and reads `context.site` without a fallback.
  - Use the installed Wrangler binary from the pnpm store (`TZ=UTC node node_modules/.pnpm/wrangler@*/node_modules/wrangler/bin/wrangler.js pages dev apps/dierkens.dev/dist --port 8788`) after the UTC build; confirm both sitemap routes return 200 XML with the same namespace, entries, exact `lastmod` values, and no draft; confirm the draft route still redirects 302 to `/404`.
- **Docs updates:** None.
- **Depends on:** None.
- **Rollback or stop:** Revert the slice commit to restore the stock sitemap integration and delete the two route files. Stop if Astro endpoint routing conflicts with generated static sitemap files, if `context.site` is absent or its origin is not `https://dierkens.dev`, or if the production build environment cannot run with `TZ=UTC`.

### Slice 2: Every page advertises the RSS feed

- **Value:** Every HTML page head contains one RSS autodiscovery link pointing to the existing feed on `https://dierkens.dev`, so browsers and feed readers can discover `/rss.xml`.
- **Scope:** Import `SITE_TITLE` and add one RSS alternate link in `BaseHead.astro`. Excludes sitemap endpoints and post article metadata.
- **Touches:** `apps/dierkens.dev/src/components/BaseHead.astro`. Revalidate path before editing.
- **Acceptance criteria:** Spec requirement 8 and acceptance criteria covering clean check/build and the RSS alternate link. Exact element: `<link rel="alternate" type="application/rss+xml" title="dierkens.dev" href="https://dierkens.dev/rss.xml">`. No duplicate links, no RSS content change.
- **Verification:**
  - Run `rm -rf apps/dierkens.dev/dist && TZ=UTC pnpm --filter @dierkens.dev/dierkens.dev check && TZ=UTC pnpm --filter @dierkens.dev/dierkens.dev build` as above; expect exit 0.
  - With the `TZ=UTC` dev server running, fetch all eight public routes and assert each HTML document contains exactly one matching RSS alternate link, with exact `rel`, `type`, `title`, and absolute `href` attributes. Also fetch at least one static and one post route from the `TZ=UTC` Wrangler-served `dist` and assert the same link.
  - Fetch `/rss.xml` and confirm HTTP 200 with the same four items and order as baseline.
- **Docs updates:** None.
- **Depends on:** None. Independent of Slice 1; can be developed in parallel.
- **Rollback or stop:** Revert the `BaseHead.astro` hunk. Stop if a page does not use `BaseHead.astro` or if the link would duplicate on a route.

### Slice 3: Published posts carry article metadata and BlogPosting JSON-LD

- **Value:** Published posts expose `og:type=article`, article published/modified dates, author URL, exact tag meta, and a valid BlogPosting JSON-LD object while static pages stay `website` and existing identity metadata and previews remain intact.
- **Scope:** Extend `BaseHead.astro` props and head markup; pass article data from `BlogPost.astro`; add RSS link remains in head from Slice 2; preserve Person JSON-LD and static page output. Excludes sitemap endpoints and RSS content changes.
- **Touches:** `apps/dierkens.dev/src/components/BaseHead.astro`, `apps/dierkens.dev/src/layouts/BlogPost.astro`. Revalidate paths before editing.
- **Acceptance criteria:** Spec requirements 9-18 and acceptance criteria covering clean check/build, static page metadata, post article metadata, exact BlogPosting values, preserved route metadata, preview images, escaping, API/RSS/draft checks, copy scan, and scope. Exact post-specific values, `article:author`, `article:tag` order/text, BlogPosting fields and image paths, Person JSON-LD unchanged, static pages free of article tags, and valid rendering of `Pokémon`, apostrophes, and `CI/CD`.
- **Verification:**
  - Run `rm -rf apps/dierkens.dev/dist && TZ=UTC pnpm --filter @dierkens.dev/dierkens.dev check && TZ=UTC pnpm --filter @dierkens.dev/dierkens.dev build`; expect exit 0 and no generated errors.
  - Start dev server with `TZ=UTC`; fetch `/`, `/work/`, `/about/`, `/blog/`, and four post routes. For Home, Work, About, and blog index assert `og:type=website`, zero `article:*` tags, zero BlogPosting scripts, expected `og:image`/`twitter:image` `/images/og-default.png`, preserved Person JSON-LD, and baseline values for canonical, `og:url`, `og:title`, `og:description`, `twitter:url`, `twitter:title`, and `twitter:description`.
  - For each post route parse HTML: assert `og:type=article`, no `og:type=website`; assert `article:published_time` and `article:modified_time` use the exact UTC values in the spec acceptance criteria (`2026-11-10T00:00:00.000Z`, `2026-11-03T00:00:00.000Z`, `2024-07-17T00:00:00.000Z` / `2024-11-10T18:35:00.000Z`, `2024-12-03T00:00:00.000Z` / `2024-12-03T15:37:00.000Z`); assert `article:author` is `https://dierkens.dev/about/`; assert one `article:tag` per frontmatter tag in order including `CI/CD`, `TypeScript`, `JavaScript`; parse every `application/ld+json` script and assert exact BlogPosting values and unchanged Person fields; assert Pulumi `image` is `https://dierkens.dev/images/pulumi-interpolate-hero.png` and the other three use `https://dierkens.dev/images/og-default.png`; assert `og:image`, `twitter:image`, canonical, `og:url`, `og:title`, `og:description`, `twitter:url`, `twitter:title`, `twitter:description` are present and correct.
  - Repeat the four post metadata, JSON-LD timestamp, and sitemap `lastmod` assertions against the `TZ=UTC` Wrangler-served `dist` worker, confirming baked Pulumi `dateModified` is `2024-11-10T18:35:00.000Z`, success-job `dateModified` is `2024-12-03T15:37:00.000Z`, and sitemap lastmods match the UTC build.
  - Exercise the `updated`-absent fallback with a temporary dev-only route `apps/dierkens.dev/src/pages/verify-no-updated.astro` that mounts `BaseHead` with required `title` and `description` props plus `article={{ headline: "Verify", published: new Date("2026-01-02T03:04:05.000Z"), tags: ["test"] }}` and no `updated`. Fetch `/verify-no-updated/` under `TZ=UTC`; assert no `article:modified_time` tag exists and BlogPosting `dateModified` equals `datePublished` `2026-01-02T03:04:05.000Z`. Delete the temporary file, assert it is absent, and confirm `git status` shows no leftover verification route before scope checks.
  - Assert all eight routes retain `<meta name="author" content="Christopher Dierkens">`, `og:site_name` `Christopher Dierkens`, baseline Person JSON-LD values, and apex canonical URLs. Parse rendered values containing `Pokémon`, apostrophes, and `CI/CD` with no malformed HTML or JSON.
  - Confirm RSS output `/rss.xml` is byte-identical in item set/order/fields to baseline; confirm the draft preview in `astro dev` still shows one H1 and production-like worker redirect remains 302 to `/404`; confirm `/sitemap-0.xml` still has eight entries and no draft.
  - Run a source/rendered copy scan over changed files for em dash, `Spanilla`, private job-search terms, and analytics/UTM; expect zero matches. Record the base commit before editing (`BASE=5a8390d` at plan time or the branch base commit), then build the changed-path set scoped to implementation paths from `git diff --name-only "$BASE"..HEAD -- apps/dierkens.dev package.json pnpm-lock.yaml` plus `git status --porcelain --untracked-files=all -- apps/dierkens.dev package.json pnpm-lock.yaml`; assert the union contains only paths allowed by requirement 22 (including optional `apps/dierkens.dev/scripts/verify-post-discovery-metadata.mjs`), assert no manifests or lockfile changed, and exclude pre-existing untracked lifecycle records under `docs/` from this scope assertion.
  - After merging sibling tracks, re-run the full clean check/build and metadata assertions to catch rebase conflicts.
- **Docs updates:** None. After implementation lands, `IDEAS.md:17` can be moved to Done in a separate docs cleanup, not part of this track.
- **Depends on:** Slice 1 and Slice 2 for final cross-surface checks; can develop in parallel before integration.
- **Rollback or stop:** Revert the BaseHead/BlogPost changes to restore generic metadata while retaining sitemap and RSS link if desired. Stop if Person JSON-LD values change, any static page emits article metadata, date values diverge from spec, or shared-file merge conflicts cannot preserve sibling acceptance criteria.

## Risks and stop points

- Old generated `apps/dierkens.dev/dist/sitemap-*.xml` files can mask endpoint output. Always remove `dist` before check and confirm build output and fresh dev/worker responses.
- Astro build parses time-zone-less `updated` timestamps in Pulumi and success-job frontmatter and bakes the resulting instants into the generated worker. Existing EST-built `dist` chunks contain `2024-11-10T23:35:00.000Z` and `2024-12-03T20:37:00.000Z` instead of the spec UTC values. Run every clean check/build/dev/Wrangler verification with `TZ=UTC`, assert worker-served metadata and sitemap lastmod, require the production build environment to build with `TZ=UTC`, and do not alter content files to normalize timestamps.
- Shared `BaseHead.astro`, `BlogPost.astro`, and `astro.config.mjs` overlap sibling candidates 2, 4, and 5. Rebase sequentially and run both tracks' checks after each merge.
- No site test script exists. Verification uses clean check/build and scripted route/XML/HTML assertions; do not add a test framework or edit package manifests.
- Stop and ask if `context.site` is absent or its origin is not `https://dierkens.dev`, if Article metadata requires changing Person JSON-LD, or if draft filtering differs from `getPublishedBlogs`/`isPublishedBlog`.

## Out of scope

- RSS content, ordering, dates, descriptions, or channel copy.
- Blog index copy/layout or tag routes, theme/dark mode, 404 page, skip link, image-weight changes, analytics, or deployment settings.
- Removing `@astrojs/sitemap` from `package.json` or updating `pnpm-lock.yaml`.
- Editing generated `dist/` artifacts or prior dated docs/specs.
