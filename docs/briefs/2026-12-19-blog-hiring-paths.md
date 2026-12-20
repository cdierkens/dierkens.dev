---
title: Make the blog index and posts work for hiring readers
status: active
date: 2026-12-19
---

# Make the blog index and posts work for hiring readers

## Selected discovery

Selected discovery: `docs/discoveries/2026-12-19-hiring-surface-followups.md` (status `active`). H1 selected all four candidates on 2026-12-19 for parallel tracks under `## Selection` (lines 168-170). This brief owns candidate 3 only, "Make the blog index and posts work for hiring readers" (discovery lines 112-122). Its outcome: a hiring reader landing on the blog sees what Chris writes about, can scan by topic, and can reach the hiring or About path from a post, and the index no longer says only "I write about software development."

No existing brief covers this focus. The prior brief at `docs/briefs/2026-12-19-staff-backend-platform-interviews.md` covers the about/Home hiring path and explicitly excluded blog tag work (`docs/specs/2026-12-19-staff-backend-platform-interviews.md:68`).

## Problem and current state

The blog has four published posts and useful staff-level proof, but its index does not tell a hiring reader what Chris writes about or help them scan by topic. It says only "I write about software development." and lists posts by date. Frontmatter `tags` exist on all four published posts, yet nothing in the blog surfaces reads or renders them, and there is no route for browsing a topic.

Post pages do have the shared site header (with Blog and About links) and footer social/email links, but the article layout itself has no author line, topic tags, or contextual hiring/About block. A hiring reader who finishes a post sees no next step tied to the post content beyond the chrome. There is no analytics or traffic data in the repo, so how often hiring readers reach the blog is inferred from page evidence.

Impact is medium per the discovery: this improves discovery and reuse of existing writing rather than creating new proof. It stays independent of candidate 4 by pointing the post hiring path at existing About and Home surfaces, not a future Work page.

## Verified evidence

- `apps/dierkens.dev/src/pages/blog/index.astro:13-17` filters `getCollection("blog")` through `isPublishedBlog` and sorts descending by `published`; `:23` uses `SITE_DESCRIPTION`; `:29` renders the generic line `I write about software development.`; `:32` renders `BlogList`. (The discovery cites line 32 for the generic line; the current source has it on line 29.)
- `apps/dierkens.dev/src/components/BlogList.astro:14-37` renders each post's title link, published or updated date, and reading time. It never reads `blog.data.tags`, and it has no topic markup or anchors. `apps/dierkens.dev/src/pages/index.astro:105` also mounts `BlogList`, so any list change affects Home recent posts too.
- `apps/dierkens.dev/src/content/config.ts:5-13` defines blog frontmatter including `tags: z.array(z.string()).default([])` (`:12`), so tags are optional and default empty.
- Published posts populate tags: `pokedojo-card-search.md:7` has `ai`, `search`, `embeddings`, `pokemon`, `TypeScript` (published `:6`); `unix-principles-for-ai-agents.md:7` has `ai`, `agents`, `unix` (published `:6`); `pulumi-interpolate.md:8-13` has `pulumi`, `iac`, `python`, `TypeScript`, `JavaScript` (published `:4`); `success-job.md:8-10` has `CI/CD`, `quick-tip` (published `:5`). Across four posts that is 15 tag assignments and 13 unique tags; only `ai` appears on more than one post.
- `apps/dierkens.dev/src/content/blog/options-object-pattern.md:2-3` has no `published` date, and `apps/dierkens.dev/src/pages/blog/[...slug].astro:10-13` redirects unpublished drafts to `/404` outside dev, so drafts should not contribute to public tag/topic surfaces.
- `apps/dierkens.dev/src/pages/blog/[...slug].astro:17-23` passes `readingTime` and spreads `page.data` into `BlogPost.astro`; `apps/dierkens.dev/src/layouts/BlogPost.astro:13-20` accepts only `title`, `description`, `published`, `hero`, `updated`, `readingTime`, and `showPostMeta`, with no tag, author, or hiring props. `:43-82` renders the shared `Header`, the hero and post metadata, the article body, `Footer`, and `MermaidLoader`, with no author, tag, or hiring block.
- `apps/dierkens.dev/src/components/Header.astro:9-15` links only Blog and About plus `SocialLinks`; `apps/dierkens.dev/src/components/Footer.astro:7-12` renders `SocialLinks`; `apps/dierkens.dev/src/components/SocialLinks.astro:5-59` links Bluesky, GitHub, LinkedIn, and email (`mailto:cjdierkens@gmail.com`). `apps/dierkens.dev/src/pages/index.astro:46-67` has a Hiring section with Email, LinkedIn, GitHub, Resume (`/resume.pdf`), and About links, with no HTML `id` anchor on the section. `apps/dierkens.dev/src/pages/about.astro:38-77` has Selected work and Get in touch sections with Email, LinkedIn, GitHub, and Resume.
- `find apps/dierkens.dev/src/pages -type f | sort` lists only `about.astro`, `index.astro`, `rss.xml.js`, `blog/index.astro`, and `blog/[...slug].astro`. There is no tag route. `grep -n "tag\|Tags"` across `blog/index.astro`, `BlogList.astro`, `BlogPost.astro`, and `blog/[...slug].astro` returns no matches.
- Live checks on 2026-12-19: `curl https://dierkens.dev/blog/` returned 200, contained the exact generic line, linked the four published posts, and contained no tag links; its only `/about` href was the shared header nav. `curl https://dierkens.dev/blog/pokedojo-card-search/` contained no "hiring", "hire", "author", "resume", or tag markup, with `/about` and footer social links only; its canonical still uses `https://example.com/...` (candidate 1, out of scope here).
- Approved positioning copy to reuse: `apps/dierkens.dev/src/consts.ts:4-6` says "Christopher Dierkens: Staff Software Engineer, full-stack with backend and platform depth, payments infrastructure, and AI developer tooling." `apps/dierkens.dev/src/pages/index.astro:32-42` and `apps/dierkens.dev/src/pages/about.astro:11-36` state Rise scope, 17 years, remote in the US, and authorized to work without sponsorship; `index.astro:70-95` and `about.astro:38-61` list PokeDojo card search and the PokeDojo and Unix principles posts as selected work.
- `docs/discoveries/2026-12-19-hiring-surface-followups.md:19` fixes public copy constraints: no em dashes, position remains full-stack with backend and platform depth, remote in the US, authorized without sponsorship, and Spanilla stays unlinked until public proof is approved.
- Open issue and PR scan rerun read-only via `gh` on 2026-12-19: only open issue #2, "Automatic light/dark mode", and no open pull requests. Issue #2 is unrelated to this candidate.
- `grep -rnE 'plausible|gtag|analytics|umami|posthog' apps/dierkens.dev/src apps/dierkens.dev/astro.config.mjs` returned no matches, confirming no analytics exists in the app. `find apps/dierkens.dev -maxdepth 3 -type f \( -name '*test*' -o -name '*spec*' \)` returned no test files.

## Callers, dependencies, and prior art

- Blog index: `apps/dierkens.dev/src/pages/blog/index.astro` owns the intro copy, meta description via `SITE_DESCRIPTION`, and `BlogList`. It is the main surface for topic scanning and positioning copy.
- Shared list component: `apps/dierkens.dev/src/components/BlogList.astro` is mounted on both the blog index (`blog/index.astro:32`) and Home (`index.astro:105`, Recent Blog Posts). Adding tags here without a prop or opt-in would also change Home; a prop or list variant may be needed.
- Post route and layout: `apps/dierkens.dev/src/pages/blog/[...slug].astro` forwards `page.data` to `BlogPost.astro`; `about.astro:2-10` also uses `BlogPost.astro` with `showPostMeta={false}`. Any new author/tag/hiring markup in `BlogPost.astro` must not leak onto About. `BlogPost.astro` currently drops `tags` because its `Props` type does not include them, though `[...slug].astro` spreads them.
- Topic route: no tag or topic route exists. A new route under `apps/dierkens.dev/src/pages/blog/` would need to filter published posts with `isPublishedBlog` and the same sorting as the index, mirroring `blog/index.astro:13-17`, and must avoid rendering drafts.
- Hiring handoff targets: existing About (`/about`) and Home (`/`) surfaces carry the approved hiring copy, contact links, resume, and selected work; Home's Hiring section currently has no anchor id (`index.astro:46-67`). Candidate 4's future Work page is out of scope and should not be referenced.
- Prior art in repo: `304226b` added reading time to the blog list (`BlogList.astro:29-31`), showing list-level metadata changes are local. `b1a181c` and `878037a` added the recent staff-level posts; `b8290d0`, `bed2c24`, and `ff99131` shipped the About/Home hiring path and role-targeted `SITE_DESCRIPTION`. Comparable sites in the discovery (`docs/discoveries/2026-12-19-hiring-surface-followups.md:49-77`) use tag indexes, topic hubs, or curated lists (Simon Willison, Will Larson, Lee Robinson) and post metadata such as `og:type=article` (out of scope; tracked in `IDEAS.md`). The discovery's synthesis (`:79-84`) warns against overbuilding an archive.

## Constraints and accepted decisions

- Site is Astro in `apps/dierkens.dev` with server output, Cloudflare adapter, Tailwind, and remark reading-time (`apps/dierkens.dev/astro.config.mjs:15-22`); scripts are `check` and `build` (`apps/dierkens.dev/package.json:5-12`). No test suite exists in the app.
- Public copy rules from the discovery (`docs/discoveries/2026-12-19-hiring-surface-followups.md:19`): avoid em dashes; keep the approved positioning (full-stack with backend and platform depth, remote in the US, authorized without sponsorship); no Spanilla links until public proof is approved.
- Only approved public facts may appear in new blog copy. Reuse the claims already in `consts.ts:4-6`, `index.astro:30-95`, `about.astro:11-61`, and the Rise metrics there; do not add new Rise metrics, private job-search details, or Spanilla.
- Header navigation stays Blog and About, as decided in `docs/specs/2026-12-19-staff-backend-platform-interviews.md:82`. Blog topics are not a new top-level nav item; browse affordances belong on the blog index, list, and posts. That spec's non-goal excluding blog tags/filters (`:68`) was scoping for that track, not a durable architecture rule, and the active discovery now assigns this candidate its own track.
- Post hiring path must point to existing About and/or Home surfaces, keeping this track independent of candidate 4's Work page.
- Out of scope, owned by other candidates: canonical `https://example.com` URLs and preview images (`astro.config.mjs:16`, `BaseHead.astro:12,17`; candidate 1), RSS draft filtering and feed links (`rss.xml.js:6-14`; candidate 2), and a Work/Projects page (candidate 4). Keep `options-object-pattern.md` unpublished and out of public tag surfaces.
- Dated records (`docs/discoveries/`, `docs/specs/`, `docs/plans/`, `docs/tickets/`, `docs/reports/`) are not rewritten; this brief makes no code or config changes.

## Unknowns and unverified claims

- Assumption: tag pages versus an index filter or curated topic grouping is an implementation choice for the spec, not settled here. The discovery risk (`:119`) is thin tag pages duplicating the blog index. Validation: inspect the tag distribution (13 unique tags, only `ai` repeated) and decide in spec whether filters, curated topic groups, or lightweight tag routes best serve hiring readers without creating 11 one-post pages.
- Assumption: blog copy can reuse the approved Home/About positioning without new claim review. Validation: confirm with Chris that no blog-specific positioning phrasing is needed beyond existing approved wording before final copy lands.
- Unknown: whether TS types, URLs, or display labels for tags with punctuation or capitalization (`CI/CD`, `TypeScript`, `JavaScript`) need normalization or slug rules; current tags are consistent across posts but no convention is documented.
- Unknown: whether the post hiring path should link to About only, Home only, or both (Home's Hiring section has no anchor id yet, so a `#hiring` target would require adding an id). Validation: settle in spec with UX intent for a post-reading hiring manager.
- Unknown: whether showing tags on Home's Recent Blog Posts is desirable or noisy; `BlogList` is shared, so this is a caller decision in spec.
- No traffic, referral, or conversion data exists in the repo (`grep` for analytics returned none), so impact on hiring readers is inferred from public page gaps and comparable sites. Validation: analytics or UTM tracking (parked in `IDEAS.md`).
- Not verified: individual non-Pulumi post pages live beyond the PokeDojo post and blog index checked on 2026-12-19; repository evidence covers all four published posts. The prior job-search profile files referenced by the earlier brief were not needed or re-read for this track.

## Current-state doc updates

None. No current-state docs beyond dated discovery, brief, spec, plan, ticket, report, and `IDEAS.md` records; `IDEAS.md` is a working backlog and already lists this candidate, so no existing doc was edited.

## Durable changes (H5)

None. This candidate adds blog browsing and post handoff surfaces within existing decisions; no accepted decision, architecture rule, or glossary term changes. No H5 approval is required.

## Open questions

None blocking. Non-blocking spec choices: tag pages versus filters versus curated topics; tag slug/display normalization; whether tags render on Home's shared `BlogList`; and whether the post hiring path links to About, Home, or both. Approved public positioning already exists on Home and About and is reused.
