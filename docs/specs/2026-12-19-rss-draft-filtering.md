---
title: Keep unpublished drafts out of the RSS feed
status: active
date: 2026-12-19
---

# Keep unpublished drafts out of the RSS feed

## Problem

The public feed at `/rss.xml` lists every entry in the `blog` collection, including the unfinished draft "The Options Object Pattern". That draft has no `published` date, the live post route `/blog/options-object-pattern/` redirects to `/404` for non-dev requests, and Home, the blog index, `BlogList`, and the post route all exclude it through `isPublishedBlog`. Feed readers and subscribers see an unfinished post and a dead link.

The feed also has no deliberate item order and no item dates. `rss.xml.js` maps the collection directly, so items appear in collection slug order instead of the newest-first order used by the blog index and Home, and `@astrojs/rss` emits no `<pubDate>` because the route never maps one. The live feed checked on 2026-12-19 and again on 2026-12-20 UTC had five items with the draft first and no `<pubDate>` on any item.

Channel and item links resolve through `context.site`. Commit `7913958` sets `astro.config.mjs` `site` to `https://dierkens.dev`, and the live feed, canonical tags, and sitemap already use that host. Feed host correctness is in place. `rss.xml.js` already passes `site: context.site` with relative item links, so this work retains that behavior and does not edit site configuration. The remaining feed defects are the unpublished draft, the non-chronological order, and the missing `pubDate`.

## Goals and success signals

- `/rss.xml` lists only entries that are published at request time under the existing `isPublishedBlog` rule. Unpublished drafts such as "The Options Object Pattern" and future-dated entries produce no feed item or link.
- Feed items are ordered newest first by `published`, matching the blog index and Home order, with a deterministic tie-breaker.
- Every feed item carries a `<pubDate>` derived from its `published` date, not its `updated` or `created` date.
- Item links stay site-relative and resolve through `context.site`, so channel links, item links, and GUIDs use the configured `https://dierkens.dev/...` host and each published item link resolves instead of redirecting to `/404`.
- Existing channel metadata and the settled feed behavior work in both `astro dev` and production builds, and the Astro type check and build pass.

## Users and use cases

- **Primary:** feed readers and subscribers who fetch `/rss.xml` to follow new writing. Today they receive an unpublished draft with a dead route, no publication dates, and an order that does not match the site.
- **Secondary:** Chris and future maintainers relying on RSS to reflect the same published set as the blog surfaces. The current workaround is to inspect the blog index instead of the feed, and the feed has no shared publication rule.
- **Current host state:** `astro.config.mjs` sets `site` to `https://dierkens.dev` at main `7913958`, and live feed and page links already use that host. This track keeps relative link resolution intact and leaves host configuration unchanged.

## Requirements

1. The RSS route includes an item only for each `blog` collection entry that satisfies `isPublishedBlog(entry, now)` for one request-time `now` value, and excludes entries with a missing `published` date or a `published` date at or after `now`.
2. The published-only filter applies in every environment, including `astro dev`, with no dev-only draft bypass in the feed.
3. Feed items are sorted newest first by `published` date descending, matching the blog index and Home ordering.
4. Equal `published` dates are ordered by slug ascending so feed order is deterministic.
5. Every emitted item includes a `pubDate` mapped from the post's `published` date, and `updated` or `created` dates are not substituted for it.
6. Each item link is passed as the site-relative path `/blog/<slug>/` with `site: context.site`, resolving through the configured `https://dierkens.dev` host, and `rss.xml.js` contains no hardcoded host literal.
7. The feed preserves the existing RSS route and channel metadata from `SITE_TITLE`, `SITE_DESCRIPTION`, and `context.site` without copy changes.
8. Each emitted item preserves its `title` and `description` from the post frontmatter without rewriting or stripping them.
9. Changes are limited to `apps/dierkens.dev/src/pages/rss.xml.js` and feed-specific tests or fixtures; site configuration, canonical metadata, preview art, blog index, Home, `BlogList`, `BlogPost`, content frontmatter, and post routes are not changed.
10. The `/rss.xml` route returns HTTP 200 with well-formed RSS 2.0 XML.
11. The Astro type check and production build pass.

## Acceptance criteria

- [ ] `/rss.xml` contains no item for `options-object-pattern`, and no item link or GUID points to `/blog/options-object-pattern/`.
- [ ] `/rss.xml` contains exactly the currently published posts: Pokedojo card search, Unix principles for AI agents, Who decides your build is green?, and Pulumi in Python, matching the blog index and Home published set.
- [ ] Entries with a missing or future `published` date are excluded by the shared `isPublishedBlog` check, and no dev-only bypass exists in the feed route.
- [ ] Feed items appear in this order: Pokedojo (2026-11-10), Unix principles (2026-11-03), Who decides your build is green? (2024-12-03), Pulumi (2024-07-17).
- [ ] Equal `published` dates order by slug ascending.
- [ ] Every item contains a `<pubDate>` equal in UTC to its `published` date; Pulumi's item date is 2024-07-17 and not its `updated` date of 2024-11-10, and no item uses `created` or `updated` as `pubDate`.
- [ ] `rss.xml.js` keeps relative `/blog/<slug>/` item links, passes `site: context.site`, and contains no hardcoded `example.com` or `dierkens.dev` host literal; emitted channel link, item links, and GUIDs use the host configured by Astro `site`.
- [ ] Deployed `/rss.xml` channel link, item links, and GUIDs use `https://dierkens.dev/...` and each published item link returns HTTP 200 instead of a 302 to `/404`.
- [ ] Channel `<title>` remains `dierkens.dev` and channel `<description>` remains the role-targeted `SITE_DESCRIPTION` copy from `apps/dierkens.dev/src/consts.ts`.
- [ ] Each item `<title>` and `<description>` matches its post frontmatter exactly for all four published posts:
  - Pokedojo: `<title>` "Searching Pokémon cards by what they do" and `<description>` "How PokeDojo labels every Standard-legal Pokémon TCG card with what it does, then searches them with an LLM query parser, embeddings, keywords, and real deck data. Plus the bugs that shaped it."
  - Unix principles: `<title>` "Unix principles for AI agents" and `<description>` "The Unix philosophy (do one thing well, compose through text) maps almost one-for-one onto the design of AI skills, and onto the audit-to-review pipeline they run."
  - Who decides your build is green?: `<title>` "Who decides your build is green?" and `<description>` "Who decides your build is green? Your CI config or the settings in your repo? I think it's better to have the config be the source of truth, and here's a quick tip on how."
  - Pulumi: `<title>` "Pulumi in Python: Translating Interpolation" and `<description>` "Pulumi is a powerful tool for managing infrastructure as code, and its flexibility across different languages makes it a popular choice among developers. While Pulumi's TypeScript syntax offers a clean and convenient way to handle Outputs and Inputs\`, translating these features to Python can be challenging. This article explores the nuances of using \`pulumi.interpolate\` in TypeScript and how to achieve similar functionality in Python."
- [ ] `GET /rss.xml` returns HTTP 200, `application/xml`, and well-formed RSS 2.0 XML with the channel and four items.
- [ ] The changed-file list stays within `apps/dierkens.dev/src/pages/rss.xml.js` and feed tests or fixtures; no edits touch `astro.config.mjs`, canonical metadata, preview art, blog UI components, content frontmatter, or post routes.
- [ ] `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build` pass.

## Non-goals

- Changing `apps/dierkens.dev/astro.config.mjs` `site`, canonical URLs, the sitemap, or feed host configuration; main `7913958` already sets `site` to `https://dierkens.dev` and those surfaces are outside this track.
- Replacing preview images, the Pulumi hero, or any link-preview art.
- Blog index copy, tag pages or filters, or author and hiring links on posts. That remains a separate track.
- A Work or Projects page or case studies. That remains a separate track.
- Finishing, editing, or publishing `options-object-pattern.md`.
- Changing channel title or description copy, rewriting item titles or descriptions away from frontmatter, styling, or the RSS format away from RSS 2.0.
- Adding author, categories, full-content, or analytics metadata to feed items.
- Changing `isPublishedBlog` behavior or the dev-only draft preview behavior of the blog post route.
- Adding subscriber analytics or tracking.

## Decisions

- Reuse the shared `isPublishedBlog(blog, now)` predicate with one request-time `Date` instead of duplicating publication date logic. This keeps the feed item set consistent with Home, the blog index, `BlogList`, and the post route.
- Apply the published-only filter in all environments, including `astro dev`. The blog index and Home already filter in every environment; only the post route has a dev draft preview exception, and the feed has no such exception today. This resolves the dev-feed unknown conservatively.
- Order by `published` descending, matching `blog/index.astro` and `index.astro`, and break ties by slug ascending for deterministic output that matches the existing alphabetical collection fallback.
- Use `published` for RSS `pubDate`. The brief leaves the frontmatter date field for RSS items unsettled, and this spec confirms the choice in favor of `published`: it is the blog sort key, it matches the meaning of publication date, and the discovery records `published` versus `updated` as an open choice. `updated` remains visible in the blog list and post pages where it already appears.
- Keep relative item links and `site: context.site`. Main `7913958` already sets `site` to `https://dierkens.dev`, so relative links resolve channel, item, and GUID URLs on the correct host without hardcoding it. Do not edit `astro.config.mjs`.
- Preserve channel metadata from `SITE_TITLE` and `SITE_DESCRIPTION`, preserve each item's frontmatter `title` and `description`, and keep the route at `/rss.xml`.
- Limit code changes to the RSS route plus feed tests or fixtures if added, avoiding config, metadata, and blog UI edits owned by other work.

## Open questions

None.

## Risks and rollback

- **Risk:** a mistaken filter or date comparison could drop all posts or keep the draft. Mitigation: reuse `isPublishedBlog`, assert the feed set matches the four published posts on the blog index, and check missing and future dates. Rollback: revert the `rss.xml.js` change.
- **Risk:** readers or maintainers might expect `updated` as `<pubDate>` because the blog list displays `updated` when present. Mitigation: the spec records `published` as the deliberate choice and verifies Pulumi's feed date stays 2024-07-17 while its updated date remains visible on the site. Rollback: change only the date mapping later if the decision changes.
- **Risk:** replacing relative item links or hardcoding a host could regress the already-correct `https://dierkens.dev` feed links. Mitigation: keep relative links through `context.site`, do not hardcode a host, leave `astro.config.mjs` unchanged, and verify deployed item links return HTTP 200 on `dierkens.dev`. Rollback: revert the route change.
- **Risk:** `astro check` scans generated `dist/` and can run out of memory when `dist/` exists, a pre-existing repo issue noted in `IDEAS.md`. Mitigation: verify check in a clean state and do not change tsconfig as part of this feed work. Rollback: revert the route change if verification cannot run.
- **Risk:** other tracks are editing blog UI and metadata. Mitigation: keep the diff to `rss.xml.js` and feed tests only.
- **Rollback overall:** the change is confined to feed generation with no data migration. Revert the implementation commit to restore the previous feed behavior.
