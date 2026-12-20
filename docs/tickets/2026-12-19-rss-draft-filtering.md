# Ticket drafts: Keep unpublished drafts out of the RSS feed

Source spec: `docs/specs/2026-12-19-rss-draft-filtering.md`
Source plan: `docs/plans/2026-12-19-rss-draft-filtering.md`
Stable artifact key: `2026-12-19-rss-draft-filtering`
Status: approved at H3 and created as `cdierkens/dierkens.dev#17` and `cdierkens/dierkens.dev#18`. Draft text preserved below for traceability.

## 1. Feature Request: Filter the RSS feed to published posts only

**Spec and plan:** `docs/specs/2026-12-19-rss-draft-filtering.md`; `docs/plans/2026-12-19-rss-draft-filtering.md` (Slice 1: Published-only feed excludes the draft and future posts)

**What to build:** `/rss.xml` lists only blog entries that are published at request time under the same shared publication rule used by Home and the blog index, in both local development and production builds. The unfinished draft and any entry with a missing or future published date produce no feed item, link, or GUID, while the existing route, response type, channel metadata, relative item links, and configured-site resolution remain intact.

**Blocked by:** None.

### Summary

Feed readers fetching `/rss.xml` receive only posts that are published at request time. "The Options Object Pattern" draft and any future-dated entry disappear from the feed without changing the blog post route's dev preview or any other blog surface.

### Problem Statement

The feed currently lists every entry in the blog collection, including the unfinished draft "The Options Object Pattern" with no published date. The draft has a dead public route, so subscribers see unfinished work and a link that redirects to the 404 page. The other blog surfaces already share a publication rule that excludes missing and future published dates, but the feed does not apply it.

### Proposed Solution

Apply the shared publication rule used by Home and the blog index to the feed in every environment, including local development, using one request-time current date per feed request. Do not duplicate the date comparison and do not add a dev-only draft bypass. Keep the existing feed route, channel metadata, configured-site link resolution, and site-relative item links unchanged. Leave ordering, tie-breaking, and publication date mapping to the next ticket.

### Use Cases

- A subscriber or feed reader refreshes `/rss.xml` and sees only published posts, with no draft item or link.
- A future-dated post stays out of the feed until its publication time passes.
- A developer running the site locally sees the same published item set in the feed as on Home and the blog index.
- A maintainer relies on one shared publication rule instead of a second date check inside the feed.

### Acceptance Criteria

- [ ] `/rss.xml` contains no item for `options-object-pattern`, and no item title, link, or GUID points to the draft or `/blog/options-object-pattern/`. (Spec requirement 1; acceptance criteria 1 and 3)
- [ ] `/rss.xml` contains items only for the four currently published posts: Pokedojo card search, Unix principles for AI agents, Who decides your build is green?, and Pulumi in Python, matching the blog index and Home published set. (Spec requirement 1; acceptance criterion 2)
- [ ] Entries with a missing published date or a published date at or after the request-time current date are excluded through the shared publication rule used by Home and the blog index, with no duplicated date comparison and no dev-only bypass in the feed route. (Spec requirements 1 and 2; acceptance criterion 3; plan slice 1)
- [ ] The existing feed route returns HTTP 200, `application/xml`, and well-formed RSS 2.0 XML with the existing channel metadata. (Spec requirement 10; plan slice 1)
- [ ] Existing channel metadata remains intact: channel title is `dierkens.dev`, channel description matches the existing site description copy, channel link is `https://dierkens.dev/`, and emitted item links and GUIDs resolve through the configured site host while item links stay site-relative. (Spec requirements 6, 7, and 8; plan slice 1)
- [ ] The feed route reuses the shared publication rule with one request-time current date, contains no dev conditional, and leaves the existing channel metadata, site context, and relative item links unchanged. (Plan slice 1 source check)

### Verification

- Remove generated, gitignored build output (`apps/dierkens.dev/dist`) before type checking, then run:
  - `pnpm --filter @dierkens.dev/dierkens.dev check`: passes with no errors. If it still runs out of memory with generated output absent, stop and escalate rather than changing tooling configuration.
  - `pnpm --filter @dierkens.dev/dierkens.dev build`: passes and regenerates build output.
- Confirm the feed route reuses the shared publication rule used by Home and the blog index, computes one request-time current date per request, passes it to the shared rule, and contains no dev conditional or duplicated date comparison. Confirm the existing channel metadata, site context, and site-relative `/blog/<slug>/` item links remain unchanged.
- Start the dev server with `pnpm --filter @dierkens.dev/dierkens.dev dev --host 127.0.0.1 --port 4321`, wait for `/` to respond, then fetch `/rss.xml` and confirm HTTP 200 with `Content-Type: application/xml`.
- Parse the feed with Python `xml.etree.ElementTree` and assert it is well-formed RSS 2.0 with exactly the four published item links. Assert channel title is `dierkens.dev`, channel description equals the exact existing site description copy, channel link is `https://dierkens.dev/`, every item link and GUID uses the configured `https://dierkens.dev/blog/<slug>/` host, and `options-object-pattern` is absent from item titles, links, GUIDs, and raw XML.
- Fetch `/blog/` and `/` from the same dev server and confirm the feed item slug set matches the four published post links on the blog index and Home.
- Temporarily add a future-dated feed fixture (`published: 2099-01-01` with the required post fields), refresh or restart the dev server, and confirm the fixture is absent from `/rss.xml`. Remove the fixture and confirm it no longer exists and the blog content directory has no leftover changes. Confirm the existing undated draft stays absent without editing its frontmatter.

### Additional Context

Depends on the shared publication rule already used by Home, the blog index, and the blog post route. The spec and plan are the source of truth for exact channel copy, item details, and verification expectations. Ordering, tie-breaking, and item date mapping are delivered by the next ticket.

### Potential Challenges

The shared publication rule must be reused rather than reimplemented so feed and blog surfaces cannot drift. Temporary verification fixtures must be removed cleanly. The repository's type check can run out of memory when generated build output exists, so clean generated output first and do not change tooling configuration.

### Out of Scope

Feed item ordering, equal-date tie-breaking, and `<pubDate>` mapping (next ticket); changing the shared publication rule or the post route's dev-only draft preview; editing `options-object-pattern.md` or any content frontmatter; changing site configuration, canonical metadata, preview art, blog index, Home, blog UI components, or post routes; changing channel title or description copy; rewriting item titles or descriptions; adding feed metadata, analytics, a test framework, or a package script; changing `tsconfig` or other tooling configuration.

---

Priority: High
Estimated Impact: Significant
Related Issues: None

## 2. Feature Request: Order RSS items newest first and date them from published

**Spec and plan:** `docs/specs/2026-12-19-rss-draft-filtering.md`; `docs/plans/2026-12-19-rss-draft-filtering.md` (Slice 2: Feed items are newest first, dated from `published`, and keep metadata and site-relative links)

**What to build:** Feed items appear newest first by published date, matching the blog index and Home order, with equal dates broken deterministically by slug ascending. Every emitted item carries a `<pubDate>` derived only from its published date, preserves its frontmatter title and description exactly, and keeps the existing channel metadata and site-relative links that resolve through the configured host.

**Blocked by:** Feature Request: Filter the RSS feed to published posts only.

### Summary

Feed readers see the published posts in the same newest-first order as the site, with deterministic ordering for equal dates, a real publication date on every item, unchanged frontmatter titles and descriptions, and channel and item links and GUIDs on the configured `https://dierkens.dev` host.

### Problem Statement

The feed maps the blog collection without a deliberate order, so items appear in collection slug order instead of newest first. It also emits no `<pubDate>`, so feed readers receive no publication dates. The item dates must come from each post's published date rather than its updated or created date, and relative links must keep resolving through the configured site host without hardcoding it.

### Proposed Solution

After the published-only filter, sort feed items by published date descending and break equal dates by slug ascending with a locale-independent plain string comparison local to the feed. Map each item's `<pubDate>` from its published date only, with no fallback to updated or created dates. Map item title and description from frontmatter without rewriting or stripping them. Keep the existing channel title and description from the site constants, keep the configured Astro site context, and keep site-relative `/blog/<slug>/` item links with no hardcoded host literal.

### Use Cases

- A feed reader opens `/rss.xml` and sees posts in the same newest-first order as the blog index and Home.
- A reader sees a publication date on every item, with Pulumi's item dated 2024-07-17 rather than its updated date of 2024-11-10.
- Two posts sharing a published date appear in a stable slug-ascending order across environments.
- A subscriber follows an item link or GUID and reaches the published post on the configured `https://dierkens.dev` host.
- A maintainer sees channel and item copy stay faithful to the existing site constants and post frontmatter.

### Acceptance Criteria

- [ ] Feed items appear in this order: Pokedojo card search (2026-11-10), Unix principles for AI agents (2026-11-03), Who decides your build is green? (2024-12-03), Pulumi in Python (2024-07-17). (Spec requirement 3; acceptance criterion 4)
- [ ] Equal published dates order by slug ascending with a deterministic, locale-independent comparison local to the feed. (Spec requirement 4; acceptance criterion 5)
- [ ] Every item contains a `<pubDate>` whose UTC date equals its published date. Pulumi's item date is 2024-07-17 and not its updated date of 2024-11-10, and no item uses created or updated as `<pubDate>`. (Spec requirement 5; acceptance criterion 6)
- [ ] Each item's `<title>` and `<description>` matches its post frontmatter exactly for all four published posts, including Pokémon and Pulumi's backtick text as listed in the spec acceptance criteria. (Spec requirement 8; acceptance criterion 10)
- [ ] Channel `<title>` remains `dierkens.dev`, channel `<description>` matches the existing role-targeted site description copy, and channel link is `https://dierkens.dev/`. (Spec requirement 7; acceptance criteria 9 and 11)
- [ ] Item links are site-relative `/blog/<slug>/` resolved through the configured Astro site context; the feed route source contains no `example.com` or `dierkens.dev` host literal; emitted channel link, item links, and GUIDs use `https://dierkens.dev/...`. (Spec requirements 6 and 7; acceptance criteria 6, 7, and 8)
- [ ] `GET /rss.xml` returns HTTP 200, `application/xml`, and well-formed RSS 2.0 XML with the channel metadata and four items. (Spec requirement 10; acceptance criterion 11)
- [ ] The changed-file list stays within the RSS route and feed-specific tests or fixtures; no changes touch site configuration, canonical metadata, preview art, blog UI components, content frontmatter, or post routes. (Spec requirement 9; acceptance criterion 12)

### Verification

- Remove generated, gitignored build output (`apps/dierkens.dev/dist`), then run:
  - `pnpm --filter @dierkens.dev/dierkens.dev check`: passes with no errors.
  - `pnpm --filter @dierkens.dev/dierkens.dev build`: passes. Confirm the built RSS route output exists and no tooling or site configuration file changed.
- Start the dev server and fetch `/rss.xml` as in the first ticket. Parse the XML with Python `xml.etree.ElementTree` and assert:
  - HTTP 200, `Content-Type: application/xml`, and well-formed `<rss version="2.0">`.
  - Channel title is `dierkens.dev`, channel description equals the exact existing site description copy, and channel link is `https://dierkens.dev/`.
  - Exactly four items in the order `pokedojo-card-search`, `unix-principles-for-ai-agents`, `success-job`, `pulumi-interpolate`.
  - Each item's `<pubDate>` parsed as UTC matches its published date, and Pulumi's date is not 2024-11-10.
  - Each item's title and description match the exact strings from its post frontmatter and the spec acceptance criteria.
  - Every item link and GUID is `https://dierkens.dev/blog/<slug>/`, and no item link or GUID contains `options-object-pattern`.
- Confirm the feed route source contains no `example.com` or `dierkens.dev` host literal, item links remain `/blog/<slug>/`, and the configured site context remains on the feed response.
- Edge checks with temporary feed fixtures, created and removed within verification so the final diff stays clean:
  - Add two valid posts, `aaa-rss-tie-fixture.md` and `zzz-rss-tie-fixture.md`, both with `published: 2026-10-01`, plus `future-rss-fixture.md` with `published: 2099-01-01`. Refresh or restart the dev server, fetch `/rss.xml`, and assert the future fixture is absent, both tie fixtures appear between Unix principles (2026-11-03) and Who decides your build is green? (2024-12-03), and `aaa-rss-tie-fixture` appears before `zzz-rss-tie-fixture`. Remove the fixtures, refetch, and confirm the feed returns to the exact four-item order.
  - Confirm cleanup with checks that all three fixture files no longer exist and the blog content directory shows no leftover changes.
- Scope check: `git diff --name-only` and `git status --short` show only the RSS route and any feed-only test or fixture files, with no leftover temporary fixtures. Confirm no changes to site configuration, canonical metadata, preview art, blog UI components, content frontmatter, or post routes.
- Post-deploy check on `https://dierkens.dev/rss.xml`: fetch and parse the XML, confirm the four-item order and dates, no draft item or link, channel and item links and GUIDs use `https://dierkens.dev/...`, channel and item copy match the accepted values, and each published item link returns HTTP 200 instead of a 302 redirect to `/404`.

### Additional Context

Depends on the published-only filter from the first ticket. The active spec and plan are the source of truth for exact item titles, descriptions, and dates. Channel copy, configured host behavior, and frontmatter text stay unchanged; only feed ordering and publication date mapping are added.

### Potential Challenges

Stopping at published rather than updated or created is deliberate; verification must catch any fallback that dates Pulumi as 2024-11-10. Temporary fixtures must be removed cleanly within verification. The post-deploy check is the place to prove live host links and HTTP 200 item routes. The repository's type check can run out of memory when generated build output exists, so clean generated output first and stop rather than editing tooling configuration.

### Out of Scope

Changing channel title or description copy; rewriting or stripping item titles or descriptions; changing the published versus updated date display on blog pages; changing the shared publication rule or the post route's dev-only draft preview; editing `options-object-pattern.md` or any content frontmatter; editing site configuration, canonical metadata, sitemap, preview art, blog index, Home, blog UI components, or post routes; adding author, category, full-content, analytics, or tracking metadata; moving off RSS 2.0; adding a test framework or package script; changing `tsconfig` or other tooling configuration.

---

Priority: High
Estimated Impact: Moderate
Related Issues: Blocked by Feature Request: Filter the RSS feed to published posts only.
