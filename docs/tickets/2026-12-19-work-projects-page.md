# Ticket drafts: Add a Work page with staff-level case studies

Source spec: `docs/specs/2026-12-19-work-projects-page.md`
Source plan: `docs/plans/2026-12-19-work-projects-page.md`
Status: approved at H3 and created as `cdierkens/dierkens.dev#22`, `cdierkens/dierkens.dev#23`, and `cdierkens/dierkens.dev#24`. Draft text preserved below for traceability.

## 1. Feature Request: Render `/work/` with the shared shell and Rise case study

**Spec and plan:** `docs/specs/2026-12-19-work-projects-page.md`; `docs/plans/2026-12-19-work-projects-page.md` (Slice 1: `/work/` renders with the shared shell and Rise case study)

**What to build:** A real `/work/` page returns HTTP 200 through the existing shared site shell with canonical `https://dierkens.dev/work/`, title `Work | dierkens.dev`, a visible `Work` heading, no blog post metadata, inherited author/site/Person metadata and shared default preview art, and a Rise deposits-and-withdrawals case study within the approved public claim allowlist.

**Blocked by:** None.

### Summary

A hiring reader can open `/work/` and read a staff-level Rise deposits and withdrawals case study on a real page that uses the existing site shell and metadata, with no blog date or reading-time presentation.

### Problem Statement

There is no single `/work/` page. Proof is scattered across About, Home, and a long blog post, and `/work/` returns 404. Readers looking for staff-level backend and platform outcomes have no shareable page that presents the Rise work directly.

### Proposed Solution

Add a `/work/` page using the existing shared site shell. Give it the title `Work | dierkens.dev`, a visible `Work` heading, and a page description. Inherit canonical host, author meta, `og:site_name`, Person JSON-LD, and the shared default preview art without adding page-specific image or hero props. Write a Rise case study covering deposits and withdrawals outcomes and team scope using only the approved public Rise claim allowlist.

### Use Cases

- **Hiring reader:** a hiring manager, recruiter, or referrer opens `/work/` and reads Rise deposits and withdrawals outcomes and team scope.
- **Sharing:** Chris shares the `/work/` URL in applications and conversations about staff backend and platform roles.

### Additional Context

Requirements 1 through 5, 9, 13, 14, 15, 16, 17, 18, and 19 of the active spec apply to this slice. Approved public Rise claims and excluded details are recorded in the spec and the active brief. The page relies on candidate 1's site-wide preview art through the shared default and does not edit shared metadata or assets. PokeDojo and supporting-writing content are deferred to ticket 2, and About and Home links are deferred to ticket 3.

### Acceptance Criteria

- [ ] `GET /work/` returns HTTP 200 with canonical `https://dierkens.dev/work/`, title `Work | dierkens.dev`, and a visible `Work` heading.
- [ ] Rendered `/work/` has no "Published on" date, updated date, or reading-time metadata.
- [ ] Rendered `/work/` renders the shared Header, Footer, and social links, plus author meta `Christopher Dierkens`, `og:site_name` `Christopher Dierkens`, and Person JSON-LD matching the shared site metadata.
- [ ] Rendered `/work/` `og:image` and `twitter:image` equal the shared default preview image URLs emitted by `/` and `/about/`; no Work-specific image or hero is declared and no shared metadata or public asset change is made.
- [ ] The Rise case study states deposits and withdrawals outcomes and team scope, and every Rise fact in the Work source and rendered output appears in the Requirement 4 allowlist.
- [ ] Rise copy contains none of Node, Fastify, Cloud Run, GCP, MySQL, Inngest, 15 currencies, 10 networks, agent skills, evals, context-backed escape hatch, provider data, or BigQuery Kysely adapter; MCP copy is limited to building an internal MCP server for company-wide account and operations questions.
- [ ] Work source and rendered output contain no mention of Spanilla (case-insensitive) and no link to Spanilla or its package.
- [ ] New copy contains no em dash and no private job-search terms or paths.
- [ ] At 375px width, `/work/` shows no horizontal page overflow, and keyboard tab order reaches page links with discernible accessible names and a visible focus indicator.
- [ ] Changed files stay within the new Work page and related tests, with shared header, footer, social links, layouts, site constants, config, RSS, blog content and pages, and public assets unchanged.

### Verification

- Remove generated build output before type checking, then run `pnpm --filter @dierkens.dev/dierkens.dev check` and expect exit 0 with 0 errors; if check fails or runs out of memory, stop and report rather than editing tsconfig.
- Run `pnpm --filter @dierkens.dev/dierkens.dev build` and expect exit 0.
- Serve the site locally, fetch `/work/`, `/`, and `/about/`, and confirm HTTP 200 for all three.
- Check rendered `/work/` for the exact canonical link, title, `Work` heading, author meta, `og:site_name`, Person JSON-LD fields and values, and absence of "Published on", "Updated on", or reading-time text.
- Compare `og:image` and `twitter:image` across `/work/`, `/`, and `/about/`; all three must equal the same shared default URL.
- Review every Rise number, metric, technology, and sentence in Work source and rendered output against the Requirement 4 allowlist; grep for the excluded Requirement 5 terms and expect no matches, including whole-word `Node` as a Rise technology claim.
- Grep new copy for em dashes and private job-search terms or paths; expect no matches.
- Run scoped status and diff checks limited to the site app to confirm only the new Work page (and related test files if any) changed and shared components, layouts, config, RSS, blog, and public assets are unchanged.
- At 375px viewport width in a browser or Chrome CDP, confirm document and body `scrollWidth` do not exceed viewport width and keyboard focus reaches page links with a visible focus indicator.

### Potential Challenges

Rise copy must stay inside the approved claim allowlist with no confidential architecture, and Spanilla must not leak into source or rendered output. Preview art belongs to candidate 1, so Work must inherit the shared default without editing shared metadata or assets. Type checking scans generated build output and can run out of memory if build output exists, so check runs with generated output absent and build runs after.

### Out of Scope

PokeDojo and supporting-writing sections (ticket 2); About and Home Work links (ticket 3); `/projects/` route, redirect, or Projects label; header navigation changes; shared layout, metadata, or preview asset edits; Spanilla mention or link; unapproved Rise claims or confidential architecture; blog, RSS, and config edits.

---

**Priority**: High
**Estimated Impact**: Significant
**Related Issues**: None

## 2. Feature Request: Add PokeDojo and supporting AI developer tooling proof to `/work/`

**Spec and plan:** `docs/specs/2026-12-19-work-projects-page.md`; `docs/plans/2026-12-19-work-projects-page.md` (Slice 2: `/work/` adds PokeDojo and supporting AI developer tooling proof)

**What to build:** The Work page becomes a complete shareable proof page by adding a PokeDojo card search architecture summary using only already-public facts, same-tab links to the existing PokeDojo post and Unix principles post, and a safe new-tab link to the live PokeDojo card search tool, plus a supporting-writing section with no unapproved Rise claims.

**Blocked by:** Feature Request: Render `/work/` with the shared shell and Rise case study.

### Summary

The Work page becomes a complete proof page with the Rise case study, a PokeDojo card search architecture summary, a safe link to the live PokeDojo tool, links to the existing PokeDojo and Unix principles posts, and a short supporting AI developer tooling section.

### Problem Statement

After ticket 1, `/work/` covers only Rise. A hiring reader still cannot see PokeDojo search architecture proof or reach the live tool and supporting writing from one shareable page, so proof remains split between the Work page and scattered posts.

### Proposed Solution

Add a PokeDojo card search case study to `/work/` summarizing only facts already public in the existing post and About/Home selected-work copy. Link the existing PokeDojo post in the same tab and the live PokeDojo card search tool in a new tab with `target="_blank"` and `rel="noopener noreferrer"`. Add a supporting-writing or AI developer tooling section linking the existing Unix principles post in the same tab, with no unapproved Rise claims nearby. Keep all internal links same-tab and give every new link a discernible accessible name and visible focus.

### Use Cases

- **Hiring reader:** a reader on `/work/` reviews PokeDojo search architecture and opens the live tool or full post for depth.
- **Sharing:** Chris shares one `/work/` URL that covers Rise outcomes, PokeDojo architecture, and supporting writing.
- **Supporting proof:** a reader follows the Unix principles post from an AI developer tooling context.

### Additional Context

Requirements 6, 7, 8, 9, 13, 14, 15, 16, 17, 18, and 19 of the active spec apply to this slice, and slice 1 assertions must keep passing. PokeDojo architecture facts may come only from the existing public post and existing About/Home copy. About and Home Work links remain deferred to ticket 3.

### Acceptance Criteria

- [ ] Work includes a PokeDojo case study summarizing the search architecture using only facts already public in the existing PokeDojo post and existing About and Home selected-work copy, with a same-tab link to the existing PokeDojo post.
- [ ] Work links the live PokeDojo card search at `https://pokedojo.pro/toolbelt/card-search` with `target="_blank"` and `rel="noopener noreferrer"` and discernible visible link text; no other new-tab link is added in Work main content.
- [ ] Work includes a same-tab link to the existing Unix principles post from supporting-writing or AI developer tooling context with no unapproved Rise claims nearby.
- [ ] All internal links added in Work main content use same-tab navigation without `target="_blank"`; among new links added in Work main content, the live PokeDojo tool is the only new-tab link and has both `target="_blank"` and `rel="noopener noreferrer"`, excluding shared header and footer social links.
- [ ] Work source and rendered output still contain no Spanilla, no excluded Rise terms, no em dash, and no private job-search terms or paths.
- [ ] At 375px width, `/work/` has no horizontal overflow, and keyboard tab order reaches the PokeDojo live tool link, the PokeDojo post link, and the Unix principles post link with discernible accessible names and visible focus indicators.
- [ ] Type check, build, and existing route/title/heading/metadata assertions from slice 1 still pass, and changed files stay within the Work page and related tests.

### Verification

- Ensure generated build output is absent, run `pnpm --filter @dierkens.dev/dierkens.dev check` and expect exit 0, then run `pnpm --filter @dierkens.dev/dierkens.dev build` and expect exit 0.
- Serve the site locally, fetch `/work/`, and confirm HTTP 200 and the canonical, title, heading, metadata, and preview image assertions from slice 1 still pass.
- Inspect anchors in rendered Work main content, excluding shared header and footer social links: confirm the live tool anchor has the exact target and `rel="noopener noreferrer"`, the two post anchors use same-tab navigation, every new link has non-empty visible or accessible text, internal new links omit `target="_blank"`, and every new `target="_blank"` link in Work main content includes `rel="noopener noreferrer"`.
- Confirm both internal post links return HTTP 200 from the local site, and check `https://pokedojo.pro/toolbelt/card-search` returns 200 (use a browser user agent or manual browser verification if blocked); stop before merge if unresolved.
- Review PokeDojo copy sentence by sentence against the existing public post and existing About and Home selected-work copy; reject any unsupported fact, and confirm the supporting-writing section carries no Rise claims.
- Re-run the Spanilla, excluded-Rise-term, em dash, and private job-search greps on Work source and rendered output; expect no matches.
- Re-run the 375px overflow and keyboard focus checks on `/work/`, now including all new Work main-content links.
- Re-run scoped status and diff checks for the site app to confirm only the Work page (and related tests if any) changed and shared components, layouts, config, RSS, blog, and public assets are unchanged.

### Potential Challenges

PokeDojo copy must not add facts beyond the existing public post and About/Home copy, and the supporting-writing section must not pull in unapproved Rise claims. External tool link checks can be blocked by network or bot protection, so retry with a browser user agent or verify manually. Mobile layout and focus must hold as new long-form content and links are added.

### Out of Scope

About and Home Work links (ticket 3); blog, content, header, layout, or public asset edits; Pulumi and job-search posts; Spanilla mention or link; unapproved Rise claims; duplicating the full PokeDojo post onto Work.

---

**Priority**: High
**Estimated Impact**: Significant
**Related Issues**: Blocked by Feature Request: Render `/work/` with the shared shell and Rise case study.

## 3. Feature Request: Link About and Home Selected work sections to `/work/`

**Spec and plan:** `docs/specs/2026-12-19-work-projects-page.md`; `docs/plans/2026-12-19-work-projects-page.md` (Slice 3: About and Home Selected work link to `/work/`)

**What to build:** Hiring readers on About and Home can reach `/work/` from a single same-tab `Work` link added inside each existing Selected work section, while header navigation stays Blog and About and the rest of both pages stays unchanged, with final cross-surface verification for `/work/`, `/about/`, and `/`.

**Blocked by:** Feature Request: Add PokeDojo and supporting AI developer tooling proof to `/work/`.

### Summary

Hiring readers on About and Home can reach the Work page from the existing Selected work sections, and the full Work change is verified across `/work/`, `/about/`, and `/` for links, accessibility, mobile layout, metadata, scope, check, and build.

### Problem Statement

Even with a complete `/work/` page, readers on About and Home cannot reach it from the existing Selected work sections. Shared header navigation stays at Blog and About by prior decision, so discoverability must come from page content without altering other About or Home copy and links.

### Proposed Solution

Add one same-tab link with visible text `Work` to `/work/` inside each existing Selected work list on About and Home, after the existing three items, with short copy describing the staff-level case studies. Leave all other About and Home copy, hiring links, contact links, and headings unchanged, and leave shared header navigation at Blog and About. Run final cross-surface verification across `/work/`, `/about/`, and `/` for links, link safety, keyboard focus, 375px overflow, preview image parity, copy constraints, changed-file scope, check, and build.

### Use Cases

- **Hiring reader on About:** a reader opens About, reaches the complete `/work/` page from Selected work, and reads the case studies.
- **Hiring reader on Home:** a visitor opens Home, reaches `/work/` from Selected work, and shares the URL.
- **Reviewer:** a reviewer confirms the change stays within allowed surfaces and all three pages pass link, accessibility, and mobile checks.

### Additional Context

Requirements 10, 11, 12, 13, 14, 15, 16, 17, 18, and 19 of the active spec apply to this slice, and earlier slice assertions must keep passing. The selected-work link wording is subject to H2 copy review within the spec constraints. The header nav list stays Blog and About, while the brand link to `/` is not part of that internal-links nav list.

### Acceptance Criteria

- [ ] `/about/` Selected work section contains exactly one same-tab link with visible text `Work` to `/work/`, and the diff for About contains only that link addition inside Selected work.
- [ ] `/` Selected work section contains exactly one same-tab link with visible text `Work` to `/work/`, and the diff for Home contains only that link addition inside Selected work.
- [ ] Rendered `/work/`, `/about/`, and `/` header `.internal-links` nav list contains only `/blog` and `/about`, excluding the site-title brand link to `/`; the shared header has no diff.
- [ ] Every internal link added to `/work/`, `/about/`, or `/` resolves to an existing route or asset in the running site, and the PokeDojo live tool URL resolves.
- [ ] Every added link has a discernible accessible name and is keyboard focusable with a visible focus indicator; added external new-tab links include `target="_blank"` and `rel="noopener noreferrer"`, while added internal links omit `target="_blank"`.
- [ ] At 375px width, `/work/`, `/about/`, and `/` have no horizontal overflow, and keyboard focus reaches the new Work links on About and Home and all new Work page links.
- [ ] New copy in the Work page and the two added Selected work link items contains no em dash and no private job-search terms or paths.
- [ ] Rendered `/work/` `og:image` and `twitter:image` equal the shared default preview image URLs emitted by `/` and `/about/`.
- [ ] App-scoped status reports only the Work page, About and Home page additions, and related test files changed; shared header, footer, social links, layouts, site constants, config, RSS, blog content and pages, and public assets have no diff.
- [ ] `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build` pass.

### Verification

- After adding the single Selected work item on About and Home, inspect the diff for each page: each must show only one added same-tab `Work` link to `/work/` inside Selected work; any change to existing copy, hiring links, contact links, or headings fails the slice.
- Run app-scoped status and diff checks limited to the site app and expect only the Work page, About, Home, and related test files changed, with no diff to shared header, footer, social links, layouts, constants, config, RSS, blog content or pages, and public assets.
- Remove generated build output, run `pnpm --filter @dierkens.dev/dierkens.dev check` and expect exit 0, then run `pnpm --filter @dierkens.dev/dierkens.dev build` and expect exit 0.
- Serve the site locally, fetch `/work/`, `/about/`, and `/`, and confirm HTTP 200 for all three; confirm About and Home each contain exactly one `/work/` anchor with visible text `Work` and no `target="_blank"`, and confirm the header `.internal-links` nav list on all three pages contains only `/blog` and `/about`, excluding the site-title brand link to `/`.
- Request every local route and asset referenced by the three captured pages and expect HTTP 200, specifically `/work/`, `/about/`, `/blog/`, the PokeDojo post, the Unix principles post, and `/resume.pdf`; check the live PokeDojo tool URL returns 200.
- Confirm attributes and accessibility for the added links across the three pages, excluding existing shared social links: non-empty accessible names, keyboard focusability, `target="_blank"` only with `rel="noopener noreferrer"`, and no `target="_blank"` on added internal links.
- Re-run Spanilla, excluded-Rise-term, em dash, and private job-search greps on Work source and rendered output, and review the added Selected work list items for no em dash or private job-search language.
- Compare `og:image` and `twitter:image` across `/work/`, `/about/`, and `/`; all must equal the shared default preview image URL.
- At 375x812 in a browser or Chrome CDP, confirm document and body `scrollWidth` do not exceed 375 on all three pages and keyboard focus reaches the new Work links on About and Home and every new Work page link with visible focus indicators.

### Potential Challenges

About and Home edits can easily disturb existing copy, hiring links, contact links, or layout, so diffs must show only the single added list item on each page. Cross-surface verification spans three pages and must distinguish the header nav list from the brand link and distinguish new links from existing shared social links. Mobile overflow or focus failures must be fixed within allowed files without touching shared components or styles.

### Out of Scope

`/projects/` route, redirect, or Projects label; header navigation additions; shared layout, metadata, preview asset, config, RSS, blog, or public asset edits; Spanilla mention or link; unapproved Rise claims; analytics, redesign, or job-search workspace changes.

---

**Priority**: Medium
**Estimated Impact**: Moderate
**Related Issues**: Blocked by Feature Request: Add PokeDojo and supporting AI developer tooling proof to `/work/`.
