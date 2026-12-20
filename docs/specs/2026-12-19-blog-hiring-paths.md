---
title: Make the blog index and posts work for hiring readers
status: active
date: 2026-12-19
---

# Make the blog index and posts work for hiring readers

## Problem

A hiring manager, recruiter, or referrer who lands on the blog sees four published posts sorted by date, but the index says only "I write about software development." It does not name what Chris writes about or help the reader scan by topic. The four published posts already carry frontmatter tags, yet the blog list does not render them, and no post page shows an author line, topic tags, or a hiring next step beyond the shared site header and footer.

The current source confirms the gap: `apps/dierkens.dev/src/pages/blog/index.astro:29` renders the generic line, `apps/dierkens.dev/src/components/BlogList.astro:14-37` never reads `blog.data.tags`, `apps/dierkens.dev/src/layouts/BlogPost.astro:13-30` accepts no tag or author props, and `apps/dierkens.dev/src/pages/` has no tag or topic route. Across the four published posts there are 15 tag assignments and 13 unique tags: `ai` and `TypeScript` each appear twice, and 11 tags appear once (`pokedojo-card-search.md:7`, `unix-principles-for-ai-agents.md:7`, `pulumi-interpolate.md:8-13`, `success-job.md:8-10`). That corrects the brief's line 28 count saying only `ai` repeats; the brief is left untouched. A page per tag would create 13 sparse pages: 11 one-post pages and 2 two-post pages, duplicating most of the blog index.

Main commit `7913958` shipped more than metadata: it added `SITE_AUTHOR = "Christopher Dierkens"` in `apps/dierkens.dev/src/consts.ts:5`, a head `<meta name="author">`, `og:site_name`, and Person JSON-LD in `apps/dierkens.dev/src/components/BaseHead.astro:18-82`, set `site` to `https://dierkens.dev` in `apps/dierkens.dev/astro.config.mjs:16`, updated the Home title to `${SITE_AUTHOR} | Staff Software Engineer` (`index.astro:26`) and the visible Home hero heading to `👋 I'm {SITE_AUTHOR}` (`index.astro:34`), and updated the About title to `About ${SITE_AUTHOR}` (`about.astro:7`). The shared footer also visibly renders `Christopher Dierkens` on every page including posts (`Footer.astro:10`). The remaining gap is the visible article byline in `BlogPost.astro:46-79`, post tags, blog index copy, and the post hiring path.

Impact is medium. The writing already exists and the prior hiring path on Home (`index.astro:49-70`) and About (`about.astro:39-78`) links selected posts; this change helps a hiring reader see the range of writing, scan by topic, and reach the hiring path from a post. No analytics or traffic data exists in the repo, so success is judged from the rendered public pages and the existing checks.

## Goals and success signals

- A hiring reader landing on `/blog/` sees approved positioning and a plain-language statement of what Chris writes about instead of only "I write about software development."
- A reader can scan the blog list and each post by topic using the existing frontmatter tags, without adding thin tag routes.
- A reader who finishes a post sees a visible author byline in the article and can reach the existing About and Home hiring surfaces in one click. The head `meta name="author"` and shared footer copyright already exist, but they do not replace a visible article byline.
- Unpublished drafts stay out of the public list and topic surfaces, and About does not gain blog-only chrome through the shared `BlogPost` layout.
- Success signals:
  - `/blog/` no longer renders only the generic line and shows a topic overview and visible tags on each published post entry.
  - Each published post page shows a visible author byline, the post's tags, and links to `/about` and `/`.
  - About renders no author line, tags, or hiring block, and keeps `showPostMeta={false}`.
  - No tag or topic route is added, Home page source files are unchanged, and the Astro check and build pass.

## Users and use cases

- **Primary:** a hiring manager, recruiter, or referrer who opens a post or the blog index from a referral, profile link, or shared URL and wants to judge fit and find a contact path.
- **Secondary:** Chris sharing a post as applicant proof, where the post now carries an author byline and a path back to About and Home.
- **Current workaround:** readers see tags only in Markdown frontmatter, infer writing topics from post titles, and reach the hiring path only through the shared header `About` link or footer social links on a post. On post pages the author name appears only in page head metadata and the shared footer copyright (`Footer.astro:10`), not as a visible article byline.

## Requirements

1. The blog index replaces the standalone sentence "I write about software development." with hiring-relevant intro copy that states what Chris writes about using the approved positioning already on Home, About, and `consts.ts`.
2. All new blog copy avoids em dashes, uses only approved public facts already present in `consts.ts`, `index.astro`, and `about.astro`, adds no new Rise metrics or private job-search details, and neither names nor links Spanilla.
3. `BlogList` renders each published post's frontmatter tags as visible topic labels on its list entry, on both the blog index and Home's Recent Blog Posts.
4. Tag labels preserve the frontmatter display text, including capitalization and punctuation such as `TypeScript` and `CI/CD`, and do not generate slugs or tag URLs.
5. The blog index renders a topic overview before the dated post list that lists every unique tag from published posts, ordered by first appearance in the blog index's published date-descending post order, displayed as non-link labels using the same exact frontmatter display-text rule as Requirement 4.
6. No tag or topic route is added under `/blog/`, and tags do not link to new pages or filter routes.
7. Tag collection and the topic overview include only posts that pass `isPublishedBlog`, and `options-object-pattern.md` remains unpublished and absent from the index, tags, and topic overview.
8. Each published post page displays a visible article byline with the author name from `SITE_AUTHOR` ("Christopher Dierkens") linked to `/about`, separate from the existing head `<meta name="author">` metadata.
9. Each published post page displays that post's frontmatter tags as visible labels using the same display rules as the list.
10. Each published post page renders a hiring next-step block with links to the existing About (`/about`) and Home (`/`) surfaces, using approved copy and linking no Work or Projects page.
11. About, which renders through `BlogPost` with `showPostMeta={false}`, does not display the author byline, tags, or hiring next-step block.
12. The shared header's internal-links list remains Blog and About with no new topic or tags navigation item, while its existing site-title link to `/` and social links remain unchanged.
13. Every new link is keyboard focusable with a discernible accessible name, tag labels are readable static text labels that are not focus stops, and internal links to `/about` and `/` use normal same-tab navigation.
14. The changed-file set stays within the blog index, blog post route, shared `BlogList` and `BlogPost` layout, blog helper modules, and related test files; Home, About, Header, Footer, SocialLinks, RSS, `consts.ts`, `BaseHead.astro`, and site config files are not edited. The implementation may import existing `SITE_AUTHOR` from `consts.ts`.
15. The Astro type check and production build pass, and every internal link added or touched resolves to an existing route.

## Acceptance criteria

- [ ] `/blog/` does not render "I write about software development." as its only intro copy and shows hiring-relevant copy naming what Chris writes about with approved full-stack, backend and platform, payments infrastructure, or AI developer tooling positioning.
- [ ] New blog copy contains no em dash, no Spanilla name or link, no new Rise metric, and no private job-search detail.
- [ ] The blog index and Home's Recent Blog Posts both show visible tag labels for every published post that has tags; Home page source files are unchanged.
- [ ] Rendered tag labels match frontmatter text exactly for `TypeScript`, `JavaScript`, `CI/CD`, and the lowercase tags, and no tag link points to a tag route.
- [ ] The blog index displays a topic overview before the dated post list containing every unique tag from published posts, ordered by first appearance in the published date-descending post order, with exact frontmatter display text and no link targets.
- [ ] No new file exists under `apps/dierkens.dev/src/pages/blog/` for a tag or topic route, and no rendered tag link targets a new tag URL.
- [ ] `options-object-pattern.md` is absent from the blog index, Home recent posts, and the topic overview, and `/blog/options-object-pattern/` still redirects to `/404` outside dev.
- [ ] Each published post page shows a visible article byline using `SITE_AUTHOR` ("Christopher Dierkens") linked to `/about`, not only the head `<meta name="author">` tag.
- [ ] Each published post page shows that post's tags as visible labels matching its frontmatter text.
- [ ] Each published post page shows a hiring next-step block linking to `/about` and `/`, with approved copy and no link to a Work or Projects route.
- [ ] `/about` renders no "Christopher Dierkens" byline link, no tag labels, and no hiring next-step block, and still passes `showPostMeta={false}`.
- [ ] The header's internal-links list renders only Blog and About with no topic or tags nav item added, while the existing site-title link to `/` and social links remain unchanged.
- [ ] New links are keyboard focusable with discernible accessible names, tag labels appear as readable static text and are not Tab focus stops, and the `/about` and `/` links open in the same tab without `target="_blank"`.
- [ ] The changed-file list contains only blog index, blog post route, shared blog list, shared blog layout, blog helper, and related test files, with no edits to `index.astro`, `about.astro`, `Header.astro`, `Footer.astro`, `SocialLinks.astro`, `rss.xml.js`, `consts.ts`, `BaseHead.astro`, or `astro.config.mjs`; `SITE_AUTHOR` is imported, not redefined.
- [ ] `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build` pass, and every internal link added or touched resolves to an existing route.

## Non-goals

- No per-tag or per-topic routes, no tag index route, no tag RSS feeds, and no client-side tag filter. Tags stay visible labels and index topic overview labels, not navigable archives.
- No canonical domain, preview image, `og:type`, sitemap, head author/Person schema, Home hero, or Home/About title changes; commit `7913958` already shipped the site domain, head metadata author, full-name Home hero, and Home/About title updates. Preview art and remaining metadata cleanup stay with the canonical metadata track.
- No RSS draft filtering or feed link changes. That belongs to the RSS track.
- No Work or Projects page, case-study page, or links to a future Work page. That belongs to candidate 4.
- No publication, completion, or promotion of the parked `options-object-pattern.md` draft.
- No edits to Home (`index.astro`), About (`about.astro`), `Header.astro`, `Footer.astro`, `SocialLinks.astro`, `rss.xml.js`, `consts.ts`, `BaseHead.astro`, or `astro.config.mjs`.
- No analytics or UTM tracking, no visual redesign, no new claims, no new Rise metrics, no Spanilla links, and no change to existing post dates or reading time.

## Decisions

- **No thin tag routes.** With 13 unique tags across four published posts, where `ai` and `TypeScript` each appear twice and 11 tags appear once, per-tag routes would create 13 sparse pages: 11 one-post pages and 2 two-post pages, mostly duplicating the blog index. Surface tags on list entries and posts, and show the deterministic topic overview on the index instead. This follows the discovery risk note (`docs/discoveries/2026-12-19-hiring-surface-followups.md:119`) and the brief's constraint against thin routes.
- **Tags stay display labels.** Current tags use mixed case and punctuation (`TypeScript`, `JavaScript`, `CI/CD`). Preserve the frontmatter text exactly and avoid slug or URL rules that do not exist today.
- **Shared `BlogList` change is intentional.** Rendering tags in `BlogList` lets both the blog index and Home recent posts surface tags without editing `index.astro`. Showing tags on Home recent posts is acceptable and keeps the shared component simple.
- **Index copy reuses approved positioning.** The intro draws from `consts.ts:5-7` (`SITE_AUTHOR` and `SITE_DESCRIPTION`), Home, and About: Staff Software Engineer, full-stack with backend and platform depth, payments infrastructure, and AI developer tooling. Exact final wording is settled during implementation and H2 copy review within the constraints in Requirements 1 and 2. The intro copy does not define the topic overview; the overview is fixed by Requirement 5 as every unique published tag in index post order using frontmatter display text.
- **Visible byline reuses `SITE_AUTHOR`.** Commit `7913958` already provides the canonical author name constant and head metadata. The post byline imports `SITE_AUTHOR` from `consts.ts` rather than hard-coding a second name or editing metadata files, and it renders in the article body so readers see it.
- **Post handoff targets existing About and Home without a Home edit.** The author byline links to `/about`, and the post hiring block links to `/about` and `/`. Avoid adding a `#hiring` anchor to `index.astro` so Home page files stay untouched; the `/` link lands on Home where the Hiring section is visible. This keeps the track independent of candidate 4's Work page.
- **Gate post-only markup on existing metadata flag.** The author, tags, and hiring block render only when `showPostMeta` is true so About, which uses `BlogPost` with `showPostMeta={false}`, stays unchanged. Extend `BlogPost` props to accept optional `tags`.
- **Keep header navigation unchanged.** The prior About/Home hiring spec fixed header navigation at Blog and About (spec line 82). The shared header's internal-links list stays Blog and About, and its existing site-title link to `/` and social links remain unchanged. Topic affordances belong on the blog index, list, and posts.
- **Keyboard accessibility semantics.** Approved by the user on 2026-12-19 during plan challenge: new links are keyboard focusable with discernible accessible names, while static tag labels are readable text in the accessibility tree and must not be given `tabindex` or turned into focus stops.
- **Draft filtering reuses `isPublishedBlog`.** Any tag aggregation or topic overview uses the same published-post filter and sorting as the blog index so the unpublished draft never reaches public surfaces.

## Open questions

None blocking. Final exact wording of the blog intro and post hiring block is confirmed at H2 within the approved positioning and copy constraints above.

## Risks and rollback

- **Risk:** showing tags in shared `BlogList` accidentally changes Home recent posts in a way that was not intended. Mitigation: confirm the rendered Home list shows only tag labels and no layout break, without editing `index.astro`. Rollback: revert `BlogList` tag markup or add a list prop if Home tags become noisy.
- **Risk:** new copy drifts into unapproved claims, em dashes, or Spanilla mention. Mitigation: constrain copy to existing approved wording and review at H2. Rollback: restore prior text or tighten the copy.
- **Risk:** post-only author, tag, or hiring markup leaks onto About because both pages share `BlogPost`. Mitigation: gate the block on `showPostMeta` and verify About renders none of it. Rollback: revert the layout change or split render conditions.
- **Risk:** tag aggregation accidentally includes `options-object-pattern.md` or another future draft. Mitigation: filter with `isPublishedBlog` before collecting tags and verify the draft route and index stay clean. Rollback: revert the aggregation change.
- **Risk:** adding a new route or overbuilt archive exceeds the focused blog track. Mitigation: no tag routes in scope, and changed-file checks keep edits to blog surfaces. Rollback: revert the implementation commit; all changes are static markup and copy with no data migration.
