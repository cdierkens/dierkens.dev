# Ticket drafts: Make the blog index and posts work for hiring readers

Source spec: `docs/specs/2026-12-19-blog-hiring-paths.md`
Source plan: `docs/plans/2026-12-19-blog-hiring-paths.md`
Stable artifact key: `2026-12-19-blog-hiring-paths`
Status: approved at H3 and created as `cdierkens/dierkens.dev#19`, `cdierkens/dierkens.dev#20`, and `cdierkens/dierkens.dev#21`. Draft text preserved below for traceability.

## 1. Feature Request: Make the blog index explain focus and show an ordered topic overview

**Spec and plan:** `docs/specs/2026-12-19-blog-hiring-paths.md`; `docs/plans/2026-12-19-blog-hiring-paths.md` (Slice 1: Blog index explains focus and shows an ordered topic overview)

**What to build:** `/blog/` replaces the generic intro sentence with approved hiring-relevant positioning and shows a deterministic topic overview of every unique published tag before the dated post list. Topic labels stay exact non-link text labels, and no tag or topic route is added.

**Blocked by:** None.

### Summary

Give hiring readers landing on `/blog/` approved role positioning and a scannable topic overview of all published tags before the dated post list, without creating thin tag routes.

### Problem Statement

The blog index currently says only "I write about software development." It does not state the approved full-stack role focus or help a hiring reader scan the range of published topics. The published posts already carry frontmatter tags, but the index does not surface them. Per-tag pages would be sparse and duplicate the index, so the topic overview belongs on the index itself.

### Proposed Solution

Replace the generic sentence with approved positioning already used on Home, About, and the site constants: Staff Software Engineer, full-stack engineering with backend and platform depth, payments infrastructure, and AI developer tooling. Derive published posts with the same published filter and date-descending order as the blog index, collect every unique tag in first-appearance order, and render the overview before the dated post list using exact frontmatter display text as non-link static labels. Keep draft, future-dated, and missing-date entries out of the aggregation, and add no tag or topic routes.

### Use Cases

- **Hiring reader on the blog index**: A hiring manager or recruiter opens `/blog/` and immediately sees the approved role focus and the range of topics Chris writes about.
- **Reader scanning topics**: A reader sees every unique published topic in a predictable order before the dated post list, without navigating to tag archive pages.
- **Draft safety**: An unpublished or future-dated draft contributes no title, tag, or overview label.

### Additional Context

Source positioning already exists on Home, About, and the site constants. The index's date-descending published order and the four published posts determine the deterministic overview order. Final exact intro wording stays within the approved positioning and copy constraints in the active spec and is confirmed at H2/H3 review.

### Acceptance Criteria

- [ ] `/blog/` replaces the generic "I write about software development." line with hiring-relevant copy naming Staff Software Engineer and full-stack engineering with backend and platform depth, payments infrastructure, and AI developer tooling, using only approved positioning already present on Home, About, and the site constants.
- [ ] New blog intro copy contains no em dash, no Spanilla name or link, no new Rise metric, and no private job-search detail.
- [ ] `/blog/` renders a topic overview before the dated post list containing every unique tag from published posts in first-appearance order from the index's date-descending post order: `ai`, `search`, `embeddings`, `pokemon`, `TypeScript`, `agents`, `unix`, `CI/CD`, `quick-tip`, `pulumi`, `iac`, `python`, `JavaScript`.
- [ ] Topic labels preserve exact frontmatter display text, including capitalization and punctuation such as `TypeScript` and `CI/CD`, and are non-link static text labels with no tag or topic URL.
- [ ] Missing, future-dated, and draft entries contribute no tags; duplicate tags collapse to one overview label; a published post with empty tags contributes nothing and does not create an empty overview group.
- [ ] `options-object-pattern.md` remains unpublished and absent from `/blog/` and the topic overview.
- [ ] No new tag or topic route is added under the blog path.
- [ ] Topic labels are readable static text in the accessibility tree, are not Tab focus stops, and have no `tabindex`; all links on the changed surface remain keyboard focusable with discernible accessible names.
- [ ] Home, About, Header, Footer, SocialLinks, RSS, site constants, head metadata, and site config sources remain unchanged.

### Verification

- Remove generated build output so check starts from a clean tree, then run `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build`; expect both to pass.
- Run a one-off scripted check of published filtering and topic ordering covering duplicates, empty tags, missing publish dates, future-dated posts, and draft exclusion; expect the exact 13-tag order and exit success.
- Start the dev server and inspect `/blog/`: confirm the generic sentence is absent, approved intro copy is present, all 13 labels appear in order in the overview before the post list, no draft title or draft tag appears, and the overview has no anchors around labels.
- Scan rendered `/blog/` links for tag, topic, or tags URL patterns and confirm no matches; confirm the blog route directory still contains only the index and post route.
- Scan added lines against commit `7913958` for em dashes, Spanilla, Work/Projects links, and redefined author constants; expect no matches, then manually confirm added copy adds no claims or metrics.
- Manually check `/blog/` at about 375px and desktop width: no horizontal overflow, labels wrap readably, headings and list stay in DOM reading order, and all links are keyboard focusable with discernible accessible names. Confirm topic labels are readable static text, are not Tab stops, and have no `tabindex`.

### Potential Challenges

- Topic aggregation could accidentally include drafts, future-dated posts, or entries missing a publish date; filtering must reuse the same published rule and sort order as the blog index.
- Tag display text has mixed case and punctuation, so normalization or slugging would change labels and create unplanned URLs.
- Overview labels must remain static readable text for accessibility and must not become focus stops or nested links.
- Final intro copy could drift into unapproved claims, metrics, or em dashes; copy scans and manual review constrain it.

### Out of Scope

Per-entry tag labels in the shared blog list (Ticket 2), post-page byline, tags, or hiring block (Ticket 3), tag or topic routes, tag RSS feeds, client-side tag filters, Work or Projects links, and edits to Home, About, Header, Footer, SocialLinks, RSS, site constants, head metadata, or site config.

---

**Priority**: High
**Estimated Impact**: Significant
**Related Issues**: None.

## 2. Feature Request: Show frontmatter tags on published blog list entries

**Spec and plan:** `docs/specs/2026-12-19-blog-hiring-paths.md`; `docs/plans/2026-12-19-blog-hiring-paths.md` (Slice 2: Shared BlogList shows frontmatter tags on the index and Home recent posts)

**What to build:** The shared blog list renders each published post's frontmatter tags as visible non-link labels on its list entry, outside the post-title link, so readers see exact topic labels on `/blog/` and Home Recent Blog Posts without new tag routes or Home source edits.

**Blocked by:** None. Can run in parallel with Ticket 1.

### Summary

Surface each published post's exact frontmatter tags as visible static labels on its list entry in `/blog/` and Home Recent Blog Posts, without tag routes or Home source changes.

### Problem Statement

Readers scanning the blog index or Home Recent Blog Posts currently see only titles, dates, and reading times. The frontmatter tags exist on published posts but never render in the shared list, so topic context is unavailable while scanning and readers cannot tell what each post covers from the list entry.

### Proposed Solution

Render each post's frontmatter tags in the shared blog list as visible non-link labels in frontmatter order, placed outside the post-title anchor so the label text does not become part of the link name. Omit the label group and separator entirely for posts with missing or empty tags. Because the shared list also renders on Home Recent Blog Posts, accept the tags there without editing Home source files, and keep draft filtering and existing post title link names unchanged.

### Use Cases

- **Reader scanning `/blog/`**: A reader sees exact topic labels next to each published post entry and can judge relevance before opening a post.
- **Reader scanning Home Recent Blog Posts**: A visitor sees the same exact topic labels on Home without any Home-specific work.
- **Posts without tags**: A published post with missing or empty tags renders its normal entry without an empty tag group or stray separator.

### Additional Context

The shared list is intentionally shared between the blog index and Home, and showing tags on Home recent posts was accepted in the active spec decisions. Home source remains unchanged, and the change stays independent of the blog index intro and overview in Ticket 1 and the post layout work in Ticket 3.

### Acceptance Criteria

- [ ] Every published post with tags shows visible labels on `/blog/` and Home Recent Blog Posts matching frontmatter text exactly: PokeDojo card search shows `ai`, `search`, `embeddings`, `pokemon`, `TypeScript`; Unix principles shows `ai`, `agents`, `unix`; success-job shows `CI/CD`, `quick-tip`; Pulumi shows `pulumi`, `iac`, `python`, `TypeScript`, `JavaScript`.
- [ ] Tag labels are static text, not links, and create no tag or topic route anchors.
- [ ] Tag labels render outside the post-title anchor so the post link's accessible name remains its title, date, and reading time only.
- [ ] Posts with missing or empty tags render no empty label group and no stray separator.
- [ ] Draft `options-object-pattern.md` stays absent from `/blog/` and Home lists and labels.
- [ ] Home source files remain unchanged while Home renders the shared list labels without layout break.
- [ ] Tag labels are readable static text in the accessibility tree, are not Tab focus stops, and are not given `tabindex`; post-title links remain keyboard focusable with discernible accessible names.
- [ ] No tag, topic, or tags navigation item is added and no new tag route is created.

### Verification

- Remove generated build output so check starts from a clean tree, then run `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build`; expect both to pass.
- With the dev server running, fetch `/blog/` and `/` and confirm the exact tag labels for each published post, confirm the draft title and draft identifier are absent, and confirm no post renders missing or extra labels.
- Inspect rendered markup on `/blog/` and `/`: each label is text outside the post-title anchor, no tag text sits inside an anchor, and no link targets a tag, topic, or tags URL.
- Use browser Tab and accessibility-tree inspection to confirm post-title links remain keyboard focusable with their prior discernible accessible names, and tag labels appear as readable static text that is not a Tab stop and has no `tabindex`.
- Check that Home, About, Header, Footer, SocialLinks, RSS, site constants, head metadata, and site config sources are unchanged for this slice.
- Manually check `/blog/` and Home Recent Blog Posts at about 375px and desktop width: labels wrap without horizontal overflow, stay readable next to dates and reading times, and Tab order reaches title links with visible focus and unchanged names.
- Add a temporary published post with no tags, then repeat with explicit empty tags. Confirm on `/blog/` and `/` that the entry renders its title, date, and reading time, the tag group container count stays at four, and no empty tag group or stray separator appears. Remove the fixture, confirm the content directory is clean, and refetch both pages expecting four tag groups and no fixture title.

### Potential Challenges

- Tags rendered inside the post-title anchor would pollute the link name and make non-link labels look clickable; keep labels outside the anchor.
- Showing tags on shared Home recent posts changes Home output without editing Home; layout or noise regressions would require stopping and revisiting the accepted shared-list decision rather than adding Home source changes.
- Missing or empty tag arrays could leave an empty group or stray separator if the group is not omitted.
- Static labels must not gain focusability; accessibility-tree and Tab-order checks must confirm they remain plain readable text.

### Out of Scope

Blog index intro and topic overview (Ticket 1), post-page byline, tags, or hiring block (Ticket 3), edits to Home, About, Header, Footer, SocialLinks, RSS, or site config, tag or topic routes, tag filters, Work or Projects links, and copy changes.

---

**Priority**: Medium
**Estimated Impact**: Moderate
**Related Issues**: None. Can run in parallel with Feature Request: Make the blog index explain focus and show an ordered topic overview.

## 3. Feature Request: Add byline, topic tags, and a hiring next step to published posts

**Spec and plan:** `docs/specs/2026-12-19-blog-hiring-paths.md`; `docs/plans/2026-12-19-blog-hiring-paths.md` (Slice 3: Published posts show byline, tags, and hiring handoff while About stays clean)

**What to build:** Each published post page shows a visible article byline using the existing canonical author name linked to `/about`, the post's frontmatter tags as visible non-link labels, and a hiring next-step block with approved copy linking to `/about` and `/`. About, which shares the post layout with metadata disabled, keeps its current output with none of the post-only markup.

**Blocked by:** Ticket 1 and Ticket 2. The layout change uses the existing post route data, and final cross-surface verification depends on both prior slices.

### Summary

Published post pages show a visible author byline linked to About, the post's exact topic labels, and a hiring next-step block linking to About and Home, while About pages keep their existing clean output.

### Problem Statement

A reader who finishes a published post currently sees the author name only in head metadata and the shared footer copyright, no visible article byline, no topic labels, and no hiring next step in the article. About shares the same post layout with post metadata disabled, so post-only byline, tags, and hiring markup must not leak onto About. Adding these post affordances closes the gap between reading a post and reaching the existing About and Home hiring surfaces.

### Proposed Solution

In the shared post layout, accept optional tags and reuse the existing canonical author name, rendering a visible byline linked to `/about`, the post's exact frontmatter tags as non-link static labels, and a hiring next-step block with approved copy linking to `/about` and `/` only when post metadata is enabled. Keep internal links same-tab, preserve the existing About output because it disables post metadata, keep Header navigation limited to Blog and About, and add no tag or topic routes. Final cross-surface verification confirms all published posts, About, the blog index, Home, and the draft behave as required.

### Use Cases

- **Hiring reader finishing a post**: A reader sees who wrote the post, its exact topics, and a direct path to About and Home for hiring details and contact links.
- **Chris sharing a post as proof**: A published post now carries a visible byline and a path back to About and Home without adding new navigation items or Work pages.
- **About reader**: A visitor on About sees no post only byline, tags, or hiring block, and About content remains unchanged.

### Additional Context

About already renders through the shared post layout with post metadata disabled, so gating post-only markup on that existing flag isolates About without editing it. The canonical author name already exists as a site constant and should be reused rather than redefined. The post route already passes page data into the layout; an explicit route change is only needed if prop handling requires it. Final hiring-block wording stays within approved positioning and copy constraints and is confirmed at H2/H3 review.

### Acceptance Criteria

- [ ] Each of the four published post pages shows a visible article byline inside the article body with "Christopher Dierkens" linked to `/about`, separate from the head author metadata and shared footer copyright.
- [ ] The byline reuses the existing canonical author name constant rather than defining a second author name.
- [ ] Each published post page shows its exact frontmatter tags as visible non-link labels matching display text, including `TypeScript`, `JavaScript`, `CI/CD`, and lowercase tags; missing or empty tags render no empty group or separator.
- [ ] Each published post page renders a hiring next-step block with approved copy, links to `/about` and `/`, no Work or Projects link, and no `target="_blank"` on internal links. The plan baseline copy is: "If you think I’d fit well on your team, learn more on About or see the hiring and contact links on Home."
- [ ] New post-page copy contains no em dash, Spanilla name or link, new Rise metric, or private job-search detail.
- [ ] About renders no byline link to "Christopher Dierkens", no post tag labels, and no hiring block, keeps post metadata disabled, and keeps its existing content unchanged.
- [ ] Header internal links remain only Blog and About with the existing site-title link to `/` and social links unchanged; no tag or topic route is added.
- [ ] Draft `options-object-pattern.md` remains absent from the blog index, Home recent posts, topic overview, and post tags, and its post URL still redirects to `/404` outside dev.
- [ ] New links are keyboard focusable with discernible accessible names, use normal same-tab navigation for internal targets, and every `/about` and `/` target resolves to an existing route.
- [ ] Tag labels are readable static text in the accessibility tree, are not Tab focus stops, have no `tabindex`, and are not nested inside links or buttons.
- [ ] Changed files stay within the blog index, blog post route, shared blog list, shared blog layout, blog helpers, and related test files; Home, About, Header, Footer, SocialLinks, RSS, site constants, head metadata, and site config sources remain unchanged.
- [ ] Clean type check and production build pass.

### Verification

- Remove generated build output so check starts from a clean tree, then run `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build`; expect exit 0 for both with no generated build output present when check starts.
- With the dev server running, fetch all four published post URLs and inspect each article: confirm a visible byline linking to `/about` with text `Christopher Dierkens`, exact tags from that post's frontmatter, and a Hiring block containing links to `/about` and `/`.
- Check negative markup on all four post pages: no `target="_blank"` on `/about` or `/` links, no `/work` or `/projects` href, no tag anchors, and no tag labels inside anchors or buttons.
- Fetch `/about` and confirm the article contains no byline link to `Christopher Dierkens`, no Hiring block, and no post tag labels; confirm the About page still disables post metadata.
- Fetch `/` and `/blog/` and confirm header internal links are only Blog and About, the site-title link is `/`, social links remain, and the draft title is absent.
- After build, serve the production worker locally and request the draft post URL; expect a 302 redirect to `/404` and no draft title on `/blog/`. Confirm all four published post routes return 200.
- Confirm every `/about`, `/`, `/blog`, and `/blog/<slug>/` link added or touched returns 200 from the running site and no new external URLs are introduced.
- Scan the final diff against commit `7913958` for em dashes, Spanilla, Work/Projects links, and redefined author constants; expect no matches, then manually review added copy for approved positioning only and no new metrics or private details.
- Review the changed-file list against the allowed blog surfaces and related tests; confirm Home, About, Header, Footer, SocialLinks, RSS, site constants, head metadata, and site config are untouched and no new tag or topic route file exists.
- Manually check `/blog/`, `/`, all four posts, and `/about` in a browser at about 375px and desktop: no horizontal overflow, tags and hiring block wrap readably, Tab reaches every new `/about` and `/` link with a visible focus indicator and discernible accessible name, new links stay in the same tab, and tag labels are static readable text that are not Tab stops, have no `tabindex`, and are not nested inside links or buttons. Confirm About has no new byline link, tags, or hiring block.
- Add a temporary published post with no tags, then repeat with explicit empty tags. Fetch its post page and confirm the byline and hiring block still render with working `/about` and `/` links while the article renders zero tag containers, no tag labels, no empty tag group, and no stray separator. Remove the fixture, confirm the content directory is clean, and confirm the fixture route no longer renders while the four published posts still show their tags.
- Confirm draft and future-dated posts stay out of list tags, post tags, and the topic overview, and rerun check from a clean state if a generated build directory causes out-of-memory behavior.

### Potential Challenges

- Because About shares the post layout, missing the metadata gate would leak a byline, tags, or hiring block onto About; rendered About output must be checked.
- Final copy for the hiring block could drift into unapproved claims, em dashes, metrics, or Work links; copy scans and H2/H3 review constrain it.
- Missing or empty tag arrays on a post must not leave empty tag markup or stray separators, while the byline and hiring block still render.
- Keyboard and accessibility checks must confirm new links are focusable with discernible names while static tags remain non-focusable text, and the production-like draft redirect must be verified outside dev.
- A clean type check depends on no generated build output being present; check from a clean tree before running build.

### Out of Scope

Per-tag or per-topic routes, tag index routes, tag RSS feeds, client-side tag filters, publishing or editing the parked draft, Work or Projects page or links, editing Home, About, Header, Footer, SocialLinks, RSS, site constants, head metadata, site config, tsconfig, or package scripts, canonical metadata or preview images, analytics, visual redesign, new claims or Rise metrics, Spanilla links, private job-search details, and post date or reading-time changes.

---

**Priority**: High
**Estimated Impact**: Significant
**Related Issues**: Blocked by Feature Request: Make the blog index explain focus and show an ordered topic overview and Feature Request: Show frontmatter tags on published blog list entries.
