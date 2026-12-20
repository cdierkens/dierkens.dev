---
title: Keep unpublished drafts out of the RSS feed
status: active
date: 2026-12-19
---

# Keep unpublished drafts out of the RSS feed

## Source

- Spec: `docs/specs/2026-12-19-rss-draft-filtering.md` (active after H2 approval on 2026-12-19)
- Brief: `docs/briefs/2026-12-19-rss-draft-filtering.md` (active)
- Challenge: `docs/reports/challenge-artifact-plan-2026-12-19-rss-draft-filtering-round-2.report.json` (pass)
- Discovery: `docs/discoveries/2026-12-19-hiring-surface-followups.md` (active, H1 selected candidate 2)

## Approach and decisions

Deliver the fix in two vertical slices. Slice 1 removes unpublished entries from the served feed through the shared publication rule. Slice 2 adds the published-date order, deterministic slug tie-breaker, and `<pubDate>` mapping while preserving channel metadata, item text, and relative links. Each slice leaves `/rss.xml` valid and shippable.

- **Shared publication check:** import `isPublishedBlog` from `apps/dierkens.dev/src/components/blog.lib.ts` and filter with one request-time `new Date()` per `GET` call. The feed must not duplicate the date comparison and must not add a dev-only bypass. The shared predicate already excludes a missing `published` date and any `published` date at or after `now`, including future dates.
- **Ordering:** after filtering, sort by `published` descending using `valueOf()`, matching `blog/index.astro:15-17` and `index.astro:16-19`. Break equal dates by slug ascending with a locale-independent plain string comparison so output is deterministic across environments. Keep the tie-breaker local to the feed instead of changing blog index or Home.
- **Item date:** map RSS `pubDate` from `post.data.published` only. Do not fall back to `updated` or `created`. The filtered predicate narrows entries to `PublishedBlog`, so `published` is present. `@astrojs/rss` 4.0.9 validates `pubDate` as a string, number, or date and emits `<pubDate>` with `toUTCString()`.
- **Item fields and links:** map item fields explicitly to `title`, `description`, `pubDate`, and `link: /blog/${post.slug}/`. Preserve each item's frontmatter `title` and `description` unchanged. Keep `title: SITE_TITLE`, `description: SITE_DESCRIPTION`, and `site: context.site` on the `rss()` call unchanged, and keep no host literal in `rss.xml.js`. `@astrojs/rss` resolves relative item links and GUIDs through the configured Astro `site`, which main `7913958` sets to `https://dierkens.dev`.
- **Verification approach:** the app has no test script, and `astro check` scans generated `dist/` JS and can run out of memory when `dist/` exists (`IDEAS.md:16`). Run checks in the app with generated `dist/` removed, before `build`, without changing `tsconfig`. Verify live route behavior through `astro dev` and XML parsing, and use temporary feed fixtures during verification for future-date exclusion and equal-date tie-breaking. Use the deployed `https://dierkens.dev/rss.xml` check after deploy for the live host and item link criteria.

## Rejected alternatives

- **Hardcoding `https://dierkens.dev` or absolute item links:** rejected because Requirement 6 keeps relative `/blog/<slug>/` links through `context.site` and forbids host literals in `rss.xml.js`. The configured `site` already fixes the host.
- **Using `updated` or `created` for `<pubDate>`:** rejected because the spec fixes `published` as the date source. A fallback would emit 2024-11-10 for Pulumi instead of its 2024-07-17 publication date and would hide missing publication dates.
- **Duplicating the publication date comparison in the feed:** rejected because `isPublishedBlog` is the shared rule used by Home, the blog index, `BlogList`, and the post route. Reusing it keeps the published set consistent.
- **Adding a dev-only draft preview to `/rss.xml`:** rejected by Requirement 2. Home and the blog index filter in every environment; only the post route has a dev preview exception.
- **Changing blog index, Home, or `BlogList` sorting for the slug tie-breaker:** rejected because Requirement 9 limits changes to the RSS route and feed tests or fixtures.
- **Adding a test framework or package script:** rejected because `apps/dierkens.dev/package.json` has no test script, package scripts are outside the allowed file scope, and served-route checks with temporary fixtures cover the acceptance edges.
- **Editing `tsconfig.json` to exclude `dist/` for `astro check`:** rejected because that is a pre-existing repo tooling issue out of scope for the feed change. Remove generated `dist/` before running `check` instead.

## Repo facts

- `apps/dierkens.dev/src/pages/rss.xml.js:1-16` imports `@astrojs/rss`, `getCollection`, `SITE_TITLE`, and `SITE_DESCRIPTION`; `GET` loads every `blog` entry, passes `site: context.site`, and maps `{...post.data, link: /blog/${post.slug}/}` with no `isPublishedBlog` filter, no sort, and no `pubDate`.
- `apps/dierkens.dev/src/components/blog.lib.ts:5-14` exports `PublishedBlog` and `isPublishedBlog(blog, now)`, which requires `published` to be defined and `now.getTime() > published.getTime()`.
- `apps/dierkens.dev/src/content/config.ts:8-10` makes `published` optional and requires `updated` and `created`.
- `apps/dierkens.dev/src/content/blog/options-object-pattern.md:1-7` has `created`, `updated`, `id`, `title`, and `description`, with no `published` field. The four published posts have `published` values 2026-11-10 (`pokedojo-card-search.md`), 2026-11-03 (`unix-principles-for-ai-agents.md`), 2024-12-03 (`success-job.md`), and 2024-07-17 (`pulumi-interpolate.md`). `pulumi-interpolate.md` has `updated: 2024-11-10T18:35`; `success-job.md` has `updated: 2024-12-03T15:37`.
- `apps/dierkens.dev/src/pages/blog/index.astro:13-17` and `apps/dierkens.dev/src/pages/index.astro:14-19` compute one `now`, filter through `isPublishedBlog(blog, now)`, and sort by `published` descending with no tie-breaker. `BlogList.astro:10-11` filters again defensively and lines 20-26 display `updated` when present, otherwise `published`. `blog/[...slug].astro:10-12` has the only dev-only draft preview exception and redirects unpublished posts outside dev.
- `apps/dierkens.dev/src/consts.ts:4-6` holds `SITE_TITLE` (`dierkens.dev`) and the role-targeted `SITE_DESCRIPTION`.
- `apps/dierkens.dev/astro.config.mjs:15-19` sets `site: "https://dierkens.dev"`, `output: "server"`, and `adapter: cloudflare()`. The site config is already correct for this work and must not be edited.
- `apps/dierkens.dev/package.json:5-10` defines `dev`, `start`, `check` (`astro check`), `build` (`astro build`), and `astro`, with no test script. Dependencies include `@astrojs/rss` `^4.0.9` and `astro` `^4.16.8`.
- Installed `@astrojs/rss` 4.0.9 at `node_modules/.pnpm/@astrojs+rss@4.0.9/node_modules/@astrojs/rss/dist/schema.js:2-18` recognizes `title`, `description`, `pubDate`, and `link` and has no `published`, `updated`, or `created` field. `dist/index.js:27-34` returns `application/xml`; `dist/index.js:127,139-149` resolves relative links through `site` and emits `<pubDate>` with `toUTCString()` only when `pubDate` exists.
- `apps/dierkens.dev/dist/` exists locally as stale ignored build output (`.gitignore:129`), including `dist/_worker.js/pages/rss.xml.astro.mjs`, and has no static `dist/rss.xml`. `apps/dierkens.dev/tsconfig.json` extends `astro/tsconfigs/strict`, whose `base.json` enables `allowJs` with no `dist` exclusion. `IDEAS.md:16` records the resulting `astro check` OOM when generated `dist/` exists.
- The active spec and brief both have no blocking open questions. No existing plan covers this spec; `docs/plans/2026-12-19-staff-backend-platform-interviews.md` is for a different track.

## Slices

### Slice 1: Published-only feed excludes the draft and future posts

- **Value:** Feed readers fetching `/rss.xml` receive only posts that are published at request time, with no item, link, or GUID for "The Options Object Pattern", in both `astro dev` and production builds.
- **Scope:** Import `isPublishedBlog` into `apps/dierkens.dev/src/pages/rss.xml.js`, create one request-time `now` in `GET`, and filter the `blog` collection through `isPublishedBlog(post, now)` before mapping items. Excludes the ordering, tie-breaker, and `pubDate` mapping in Slice 2.
- **Touches:** `apps/dierkens.dev/src/pages/rss.xml.js` only. Revalidate the path and current `blog.lib.ts` export before editing.
- **Acceptance criteria:**
  - `/rss.xml` contains no item for `options-object-pattern`, and no item link or GUID points to `/blog/options-object-pattern/`.
  - `/rss.xml` contains items only for the four currently published posts: Pokedojo card search, Unix principles for AI agents, Who decides your build is green?, and Pulumi in Python.
  - A missing `published` date and a `published` date at or after `now` are excluded through the shared `isPublishedBlog` check.
  - The feed route contains no `import.meta.env.DEV` bypass or dev-only filter exception.
  - Existing `/rss.xml` route, HTTP 200 response, channel metadata, relative item links, and `site: context.site` remain intact.
- **Verification:**
  - Clean generated output, run type check, then build:
    - `rm -rf apps/dierkens.dev/dist` (generated, gitignored build output only).
    - `pnpm --filter @dierkens.dev/dierkens.dev check`: passes with no errors. If it still runs out of memory with `dist/` absent, stop and escalate rather than editing `tsconfig`.
    - `pnpm --filter @dierkens.dev/dierkens.dev build`: passes and regenerates `apps/dierkens.dev/dist`.
  - Source check: confirm `rss.xml.js` imports `isPublishedBlog`, creates one `new Date()` in `GET`, passes it to the shared predicate, and contains no `DEV` conditional or duplicated date comparison. Confirm the `rss()` call keeps `title: SITE_TITLE`, `description: SITE_DESCRIPTION`, and `site: context.site`, and item links stay relative as `/blog/${post.slug}/`.
  - Run `pnpm --filter @dierkens.dev/dierkens.dev dev --host 127.0.0.1 --port 4321`, wait for `/` to respond, then fetch `curl -sS -D /tmp/rss.headers -o /tmp/rss.xml http://127.0.0.1:4321/rss.xml`. Confirm HTTP 200 and `Content-Type: application/xml`.
  - Parse `/tmp/rss.xml` with Python `xml.etree.ElementTree` and assert it is well-formed RSS 2.0 with exactly the four published item links. Assert channel `<title>` is `dierkens.dev`, channel `<description>` equals the exact `SITE_DESCRIPTION` from `apps/dierkens.dev/src/consts.ts`, channel link is `https://dierkens.dev/`, every item link and GUID uses `https://dierkens.dev/blog/<slug>/`, and `options-object-pattern` is absent from all item titles, links, GUIDs, and raw XML.
  - Fetch `/blog/` and `/` from the same dev server and confirm the feed item slug set matches the four published post links on the blog index and the four recent posts on Home. Confirm both surfaces use the same `isPublishedBlog` filter path as the feed.
  - Edge and failure checks: temporarily add a feed-only fixture `apps/dierkens.dev/src/content/blog/future-rss-fixture.md` with required `title`, `description`, `created`, `updated`, and `published: 2099-01-01`; restart or refresh the dev server; confirm the fixture is absent from `/rss.xml` and later remove it. Confirm the existing `options-object-pattern.md` with no `published` date remains absent without editing its frontmatter. After removal verify cleanup with `test ! -e apps/dierkens.dev/src/content/blog/future-rss-fixture.md` and confirm `git status --short apps/dierkens.dev/src/content/blog` is empty.
- **Docs updates:** None.
- **Depends on:** None.
- **Rollback or stop:** Revert the `rss.xml.js` change to restore the prior unfiltered feed. Stop if the feed drops any of the four published posts, if `isPublishedBlog` import resolution fails in Astro, if any environment requires a dev bypass to match the spec, or if `astro check` cannot pass in a clean state.

### Slice 2: Feed items are newest first, dated from `published`, and keep metadata and site-relative links

- **Value:** Feed readers see posts in the same newest-first order as the blog index and Home, with deterministic ordering for equal dates, a real publication date on every item, unchanged frontmatter titles and descriptions, and working links and GUIDs on the configured host.
- **Scope:** Sort filtered posts by `published` descending with slug ascending tie-breaker, map each item's `pubDate` from `published`, and map item fields without rewriting title or description. Keeps `SITE_TITLE`, `SITE_DESCRIPTION`, `site: context.site`, and relative `/blog/<slug>/` links unchanged. Excludes channel copy changes, extra feed metadata, and changes to `published` versus `updated` display elsewhere on the site.
- **Touches:** `apps/dierkens.dev/src/pages/rss.xml.js` only. No config, content, or component edits.
- **Acceptance criteria:**
  - Item order is Pokedojo card search (2026-11-10), Unix principles for AI agents (2026-11-03), Who decides your build is green? (2024-12-03), Pulumi in Python (2024-07-17).
  - Equal `published` dates order by slug ascending.
  - Every item has a `<pubDate>` whose UTC date equals its `published` date. Pulumi's item date is 2024-07-17, not its `updated` date of 2024-11-10, and no item uses `created` or `updated` as `pubDate`.
  - Each item's `<title>` and `<description>` matches its post frontmatter exactly for all four published posts, including Pokémon and Pulumi's backtick text, as listed in the spec acceptance criteria.
  - Channel `<title>` is `dierkens.dev`, channel `<description>` matches `SITE_DESCRIPTION` from `consts.ts`, and channel link is `https://dierkens.dev/`.
  - Item links are passed as relative `/blog/<slug>/` with `site: context.site`; `rss.xml.js` contains no `example.com` or `dierkens.dev` host literal; emitted channel link is `https://dierkens.dev/`, and emitted item links and GUIDs use `https://dierkens.dev/blog/<slug>/`.
  - `GET /rss.xml` returns HTTP 200, `application/xml`, and well-formed RSS 2.0 XML with channel metadata and four items.
  - The changed-file list stays within `apps/dierkens.dev/src/pages/rss.xml.js` and any feed tests or fixtures.
- **Verification:**
  - Clean generated output, run type check, then build:
    - `rm -rf apps/dierkens.dev/dist`.
    - `pnpm --filter @dierkens.dev/dierkens.dev check`: passes with no errors.
    - `pnpm --filter @dierkens.dev/dierkens.dev build`: passes; confirm `apps/dierkens.dev/dist/_worker.js/pages/rss.xml.astro.mjs` exists and no `tsconfig` or config file changed.
  - Run the dev server and fetch `/rss.xml` as in Slice 1. Parse the XML with Python `xml.etree.ElementTree` and assert:
    - HTTP 200, `Content-Type: application/xml`, well-formed `<rss version="2.0">`.
    - Channel `<title>` is `dierkens.dev` and channel `<description>` equals the exact `SITE_DESCRIPTION` string from `apps/dierkens.dev/src/consts.ts`.
    - Exactly four items in the order `pokedojo-card-search`, `unix-principles-for-ai-agents`, `success-job`, `pulumi-interpolate`.
    - Each item's `<pubDate>` parsed as UTC matches `published` (Pokedojo 2026-11-10, Unix 2026-11-03, success-job 2024-12-03, Pulumi 2024-07-17) and Pulumi's date is not 2024-11-10.
    - Each item's `<title>` and `<description>` match the exact strings from its frontmatter and the spec acceptance criteria.
    - Channel link is `https://dierkens.dev/`; every item `<link>` and `<guid>` is `https://dierkens.dev/blog/<slug>/`; no item link or GUID contains `options-object-pattern`.
  - Source check: `grep -nE 'example\.com|dierkens\.dev' apps/dierkens.dev/src/pages/rss.xml.js` returns no matches; confirm links remain `/blog/${post.slug}/` and `site: context.site` remains on the `rss()` call.
  - Edge checks with temporary feed fixtures, created and removed within verification so the final diff stays clean:
    - Add two valid posts, `aaa-rss-tie-fixture.md` and `zzz-rss-tie-fixture.md`, both with `published: 2026-10-01`, plus `future-rss-fixture.md` with `published: 2099-01-01`. Restart or refresh the dev server, fetch `/rss.xml`, and assert the future fixture is absent, both tie fixtures appear between Unix principles (2026-11-03) and Who decides your build is green? (2024-12-03), and `aaa-rss-tie-fixture` appears before `zzz-rss-tie-fixture`. Remove the fixture files, refetch, and confirm the feed returns to the exact four-item order.
    - Confirm the feed still returns HTTP 200 with the four expected items after fixture cleanup. Verify cleanup with `test ! -e apps/dierkens.dev/src/content/blog/aaa-rss-tie-fixture.md`, `test ! -e apps/dierkens.dev/src/content/blog/zzz-rss-tie-fixture.md`, `test ! -e apps/dierkens.dev/src/content/blog/future-rss-fixture.md`, and confirm `git status --short apps/dierkens.dev/src/content/blog` is empty before the scope check.
  - Scope check: `git diff --name-only` and `git status --short` show only `apps/dierkens.dev/src/pages/rss.xml.js` (or feed-only test/fixture files if added) with no leftover temporary fixtures. Confirm no changes to `astro.config.mjs`, canonical metadata, preview art, blog UI components, content frontmatter, or post routes.
  - Post-deploy check on `https://dierkens.dev/rss.xml`: fetch and parse XML, confirm the four-item order and dates, no draft item or link, channel and item links and GUIDs use `https://dierkens.dev/...`, channel and item copy match the accepted values, and each published item link returns HTTP 200 instead of a 302 to `/404`.
- **Docs updates:** None.
- **Depends on:** Slice 1: Published-only feed excludes the draft and future posts.
- **Rollback or stop:** Revert the Slice 2 changes to restore the filtered but unsorted, undated feed. Stop if any expected item date or text differs from frontmatter, if a link or GUID uses a host other than the configured `site`, if temporary fixtures cannot be cleanly removed, if the build output lacks the RSS route, or if the deployed feed does not match local output.

## Risks and stop points

- **Filter regression:** a wrong filter or `now` comparison could drop published posts or keep the draft. Verification asserts the exact four-post set and a future fixture, and keeps the shared `isPublishedBlog` rule unchanged.
- **Date source confusion:** readers or maintainers may expect `updated` because `BlogList.astro` displays `updated`. The spec selects `published`; verification asserts Pulumi emits 2024-07-17 while its updated date stays visible on site pages.
- **Link host regression:** replacing relative links or adding a host literal would break the configured `context.site` behavior. Verification checks source for host literals and checks resolved channel, item, and GUID hosts locally and after deploy.
- **Type check OOM:** `astro check` scans generated `dist/` JS and can run out of memory, as recorded in `IDEAS.md:16`. Always remove gitignored `apps/dierkens.dev/dist` before running check, run check before build, and do not edit `tsconfig`. If check still fails in a clean state, stop and escalate as a tooling blocker.
- **No automated test script:** verification depends on dev server requests, XML parsing, temporary fixtures, and post-deploy checks. Stop before integration if any of those steps cannot be run or a fixture cannot be removed cleanly.
- **Parallel tracks:** other tracks edit blog UI, metadata, and site docs. Keep the diff to `rss.xml.js` and feed tests or fixtures only, and stop if unrelated files appear in the change.
- **Overall rollback:** the change is confined to feed generation with no data migration. Revert the implementation commits to restore the previous feed behavior.

## Out of scope

- Editing `apps/dierkens.dev/astro.config.mjs`, canonical URLs, sitemap, preview art, or feed host configuration.
- Changing Home, blog index, `BlogList`, `BlogPost`, post routes, content frontmatter, or publishing `options-object-pattern.md`.
- Changing `isPublishedBlog` behavior or the post route's dev-only draft preview.
- Changing channel copy, rewriting item titles or descriptions, moving off RSS 2.0, or adding author, category, full-content, analytics, or tracking metadata.
- Fixing the pre-existing `astro check` dist scan by editing `tsconfig` or other tooling configuration.
- Creating tickets, tracker state, code, or configuration changes in this planning stage.
