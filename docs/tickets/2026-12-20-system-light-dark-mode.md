# Ticket drafts: Honor system light and dark mode

Source spec: `docs/specs/2026-12-20-system-light-dark-mode.md` (`status: active`, H2 approved 2026-12-20)
Source plan: `docs/plans/2026-12-20-system-light-dark-mode.md` (`status: active`, plan challenge round 4 pass)
Stable artifact key: `2026-12-20-system-light-dark-mode`
Status: approved at H3 and created as `cdierkens/dierkens.dev#63`, `cdierkens/dierkens.dev#64`, and `cdierkens/dierkens.dev#66`. Draft text preserved below for traceability with created issue references.

Dependency order: ticket 1 is the foundation. Ticket 2 follows ticket 1. Ticket 3 follows tickets 1 and 2.

## 1. Feature Request: Honor system dark mode across public routes with color-scheme and theme-color metadata

**Spec and plan:** `docs/specs/2026-12-20-system-light-dark-mode.md`; `docs/plans/2026-12-20-system-light-dark-mode.md` (Slice 1: System dark palette, browser color scheme metadata, and accent contrast work on every public route)

**What to build:** Every public route honors the operating system light or dark preference with no manual toggle. Light-preference readers keep the shipped palette unchanged, dark-preference readers get the approved dark paper, surface, band, ink, muted, border, cobalt, lilac, and code tokens across every shared and page surface, and browser UI color scheme and theme color match the active preference.

**Blocked by:** None.

### Summary

The dossier switches cleanly between the shipped light palette and the approved dark palette through the existing CSS variables, and browser color-scheme and theme-color metadata follow the active system preference. Night readers get readable dark cards, bands, tags, rows, tiles, code, inline code, blockquotes, and focus outlines without a redesign or a stored preference.

### Problem Statement

Readers whose system preference is dark still receive the bright light palette on every public route. The stylesheet defines light tokens only, page heads emit no color-scheme or theme-color handling, and some accent controls would lose contrast if cobalt simply brightened for dark links. Inline code and blockquotes also keep a light tint in dark mode. The shipped light theme works for daytime review and must remain unchanged.

### Proposed Solution

Add the approved dark token overrides and color-scheme declarations inside the system dark preference, keep all fourteen light tokens unchanged as the default, add additive color-scheme and media-scoped theme-color metadata to every page head, and apply the two approved dark-only accent foreground corrections so Home Hiring primary actions and About contact primary actions keep accessible contrast. Keep code blocks on the approved navy code surface with the existing Shiki colors and comment override, and darken inline code and blockquote surfaces through the approved inline-code token. Do not add a manual toggle, stored preference, client script, layout change, copy change, content change, config change, or dependency.

### Use Cases

- **Night reader with dark system preference:** sees dark paper, surfaces, bands, cards, tags, code, inline code, blockquotes, and focus outlines on Home, Work, About, the blog index, and every published post.
- **Day reader with light system preference:** sees the exact shipped light theme, layout, copy, link behavior, and metadata baseline.
- **Keyboard or low-vision reader:** gets visible focus outlines and AA contrast in both preferences, including on navy bands and bright dark-mode action backgrounds.
- **Mobile reader at 375px:** gets no horizontal overflow and readable dark or light surfaces for code and long-form content.

### Additional Context

Requirements 1 through 12, 17 through 19, 21 through 22, and 25 apply to this slice, with acceptance A1 through A12, A17 through A19, A21 through A22, A25, and partial A24 for all non-Mermaid surfaces; the full A24 contrast audit including Mermaid diagrams converges in ticket 3. The approved dark palette, light border baseline, code contrast values, and accent contrast pairings are recorded in the active spec and plan. Mermaid diagram theming and live preference updates are handled in ticket 2. Full cross-surface verification and final scope sweep are completed in ticket 3. Prior dated docs stay untouched.

### Acceptance Criteria

- [ ] The style layer keeps all fourteen light color tokens unchanged on default root styling, sets color-scheme light by default, and adds a later system dark preference block with color-scheme dark and all fourteen exact dark token values from the spec.
- [ ] Every rendered public page head contains the color-scheme meta tag and both media-scoped theme-color tags with exact light and dark content values, while existing head tags remain present and unchanged.
- [ ] Under dark emulation, body, header, footer, cards, bands, tags, blog rows, featured card, Work stat tiles and meta rails, About facts and work cards, and post hero frames compute to the approved dark token values, and no large surface computes to a light paper, surface, or inline-code color.
- [ ] Under dark emulation, Home Hiring primary actions compute dark navy text on the bright cobalt action background and About contact primary actions compute dark navy text on the light on-navy background, with exact contrast ratios from the spec; under light emulation both keep their shipped colors.
- [ ] In both preferences, keyboard focus shows a 2px outline with 2px offset, cobalt on light-text surfaces and lilac-soft on navy or band surfaces, with at least 3:1 contrast and no focus outline removed.
- [ ] Block code keeps its approved navy code surface and Shiki syntax colors, comment spans and base code text meet contrast thresholds in both preferences, post inline code and blockquotes compute to the approved dark tinted surface and light ink in dark mode while keeping shipped light values in light mode, and blockquote accent borders stay visible from the dark cobalt token.
- [ ] A recorded contrast audit covers the non-Mermaid token pairings in both preferences, including card and band text, muted text, links, tags, primary and secondary actions, inline code, blockquotes, code blocks, tables, borders, and focus outlines, meeting the spec thresholds and recording the accepted light border baseline ratios; the full A24 audit including Mermaid contrast completes in ticket 3.
- [ ] Light-preference computed token values, metadata, copy, link targets, and target and rel rules match the pre-change baseline; no manual theme toggle, stored preference, query or cookie switch, or non-Mermaid theme script is added.
- [ ] Copy, link safety, canonical and social metadata, RSS, sitemap, and draft absence and dev preview behavior remain intact; added source has no em dash, no double-hyphen punctuation between words, Spanilla, unapproved Rise claim, private job-search data, analytics or UTM code, new webfont, or new external request.
- [ ] Changes stay within the allowed style, head metadata, Home, and About surfaces named in the spec and plan, with no package, lockfile, asset, content, config, route, or prior dated doc edits.

### Verification

- Capture a light baseline before edits from the base commit for head HTML, full rendered HTML, structured copy and link snapshots, computed light token values, desktop and mobile light screenshots, layout geometry, and checksums for protected assets and prior dated docs.
- Remove generated build output, run `pnpm --filter @dierkens.dev/dierkens.dev check`, then `pnpm --filter @dierkens.dev/dierkens.dev build`; expect both to pass.
- Fetch all eight public routes and the dev draft preview, expect HTTP 200, confirm exactly one color-scheme meta and both theme-color meta tags on public heads, and confirm all original head tags match baseline except the three additive tags.
- Use headless browser checks at desktop 1280px and mobile 375px under both emulated preferences on all eight public routes; assert computed color-scheme, all fourteen tokens, every surface and action color, focus outline contrast by keyboard, code token contrast including comments, copy and link baseline parity, light geometry and screenshot parity, and no horizontal overflow.
- Verify no toggle or storage controls exist in source or rendered DOM, confirm no non-Mermaid matchMedia usage, and confirm no new webfonts or external request hosts beyond local assets.
- Scan changed source and rendered copy with the approved scoping and exclusions; confirm draft absence from public listings and RSS, metadata and sitemap parity, protected file checksums, and scoped diff containing only the allowed surfaces.

### Out of Scope

Mermaid diagram theming and live preference updates (ticket 2); full final cross-surface verification report (ticket 3); manual theme toggle, stored preference, cookie, query switch, or account setting; redesign, layout, typography scale, spacing, copy, imagery, or dark image variants; existing metadata beyond the three approved additive color meta tags, project or site config, RSS, sitemap, content, post route, Shiki, plugin, package, lockfile, or dependency changes; sibling candidate work; prior dated doc edits.

### Potential Challenges

Shared semantic tokens collide on two accent action surfaces in dark mode, so the approved dark-only contrast rules must be exact without changing light rules. Shiki inline colors override stylesheet values, so the code surface and comment override must be preserved and every rendered code token measured. Light baseline geometry, copy, links, and metadata must remain identical. Generated build output must be removed before check to avoid the known scan out-of-memory issue, and all contract checks should run in the isolated branch without editing main.

---

**Priority**: High
**Estimated Impact**: Significant
**Related Issues**: None

## 2. Feature Request: Make Mermaid diagrams dark-aware and live-update with system preference

**Spec and plan:** `docs/specs/2026-12-20-system-light-dark-mode.md`; `docs/plans/2026-12-20-system-light-dark-mode.md` (Slice 2: Mermaid diagrams use the dark palette and follow live system preference changes)

**What to build:** Readers with a light or dark system preference see Mermaid diagrams in the matching palette on the PokeDojo post, and a live system preference change updates all four diagrams without reload, duplicate SVGs, or console errors, while routes and posts without diagrams load no Mermaid code.

**Blocked by:** cdierkens/dierkens.dev#63.

### Summary

Mermaid diagrams stop using fixed light styling when the system is dark. The existing conditional diagram loader selects the shipped light variables or the approved dark variables from the system preference, and re-renders from each diagram's original source when the preference changes live.

### Problem Statement

Mermaid is initialized once with fixed light theme variables, so a dark-preference reader currently gets light diagram surfaces on a dark page. Switching the operating system preference while a post is open would also leave stale light diagrams until reload unless the loader follows media changes. The existing loader already conditionally imports Mermaid only when diagrams exist and must stay lightweight and dependency-free.

### Proposed Solution

Inside the existing conditional Mermaid loader, read the system dark preference, initialize the base theme with the exact shipped light variables or the approved dark variables and Atkinson sans font, capture each diagram's original source before rendering, and re-render all diagrams from that source when the preference changes in either direction. Keep the existing pre-diagram guard and dynamic import, keep the bordered scrollable diagram frame, and add no separate script, dependency, config change, or route change.

### Use Cases

- **Dark-preference reader on PokeDojo:** sees all four flowcharts and sequence diagram in the dark palette with readable nodes, edges, notes, and labels.
- **Light-preference reader:** keeps the shipped light Mermaid palette unchanged.
- **Reader changing system preference while reading:** sees all four diagrams switch live without reload, duplicate wrappers, or errors.
- **Reader on a post or page without diagrams:** gets no Mermaid request or runtime side effect.

### Additional Context

Requirements 13 through 16 and acceptance A13 through A16 apply. The exact light and dark Mermaid variable keys and values are fixed in the active spec and plan. Post layout, content Mermaid fences, remark conversion, framing styles, and routes stay unchanged. Ticket 1 provides dark page and diagram frame tokens; ticket 3 runs the final full verification sweep.

### Acceptance Criteria

- [ ] The loader keeps its pre-diagram guard before dynamic import, keeps one conditional dynamic import, and adds no dependency, separate script, or script tag on routes without diagrams.
- [ ] Under light preference, Mermaid initializes with the base theme, Atkinson sans family, and the exact six shipped light theme variables.
- [ ] Under dark preference, Mermaid initializes with the base theme, dark mode enabled, Atkinson sans family, and all exact dark theme variables from the spec.
- [ ] On the PokeDojo post, all four diagrams render non-empty SVGs with the matching light or dark computed fills, strokes, and text, and switching the emulated preference light to dark and dark to light updates all four without page reload, duplicate SVG wrappers, or console errors.
- [ ] A dark preference before initial load renders dark diagrams on first render; diagram-free posts and pages with no diagrams make no Mermaid chunk request and have no runtime errors.
- [ ] Diagram framing stays inside the existing bordered scroll container at desktop and 375px with no horizontal page overflow; only the Mermaid loader surface changes for this ticket, with no protected file or prior dated doc edits.

### Verification

- Remove generated build output, run `pnpm --filter @dierkens.dev/dierkens.dev check`, then `pnpm --filter @dierkens.dev/dierkens.dev build`; expect both to pass.
- Source checks confirm one guarded dynamic import, matchMedia preference selection, exact light and dark Mermaid values, change handling, no new package or config changes, and unchanged remark conversion.
- Headless browser checks on the PokeDojo post at desktop 1280px and mobile 375px under light and dark emulation assert four non-empty SVGs with matching computed colors and recorded contrast; test dark-before-load, live light-to-dark-to-light transitions, no duplicate wrappers, no console errors, and no page overflow.
- Network and loader checks on diagram-free posts that mount the post layout confirm no Mermaid chunk request and no runtime errors; pages without the loader emit no Mermaid script tag or request.

### Out of Scope

Global dark token and metadata work (ticket 1); final full cross-surface verification report (ticket 3); manual toggle or stored preference; Mermaid project or integration config outside the existing loader (site config, package, dependency, remark plugin, post route, blog content, or frame redesign changes); new client framework or extra script; prior dated doc edits.

### Potential Challenges

Live re-rendering must preserve each diagram's original source and avoid duplicate SVG wrappers or console errors in both directions. Mermaid's inline colors come from JavaScript config, so exact variables and dark mode flags must match the spec. The loader must remain conditional so pages without diagrams never load Mermaid.

---

**Priority**: High
**Estimated Impact**: Moderate
**Related Issues**: Blocked by cdierkens/dierkens.dev#63.

## 3. Feature Request: Run full cross-surface verification for system light and dark mode

**Spec and plan:** `docs/specs/2026-12-20-system-light-dark-mode.md`; `docs/plans/2026-12-20-system-light-dark-mode.md` (Slice 3: Full cross-surface verification confirms all 25 acceptance criteria with no scope drift)

**What to build:** Recorded evidence that all 25 acceptance criteria pass across every public route and the draft preview in both light and dark preferences at desktop and mobile sizes, with metadata, RSS, sitemap, copy, link safety, focus, contrast, check, build, and scope results matching the approved baseline.

**Blocked by:** cdierkens/dierkens.dev#63; cdierkens/dierkens.dev#64.

### Summary

The final verification stage exercises the complete system theme across all public routes, both preferences, desktop and mobile, draft dev preview and non-dev redirect, built worker, RSS, sitemap, metadata parity, copy and link safety, contrast ratios, and changed-file scope before the candidate moves to review and integration.

### Problem Statement

System theming crosses shared tokens, metadata, focus states, code contrast, Mermaid diagrams, draft routing, and every public route. Verifying one surface or preference is not enough to prove no mixed light surfaces, contrast failures, metadata drift, overflow, or out-of-scope edits remain. The repo has no committed test harness, so evidence must come from existing check/build commands, rendered HTML, temporary browser checks, contrast math, and scoped git checks.

### Proposed Solution

Run the full verification matrix on the isolated branch: remove generated build output, run check and build, fetch and parse every public route and asset, verify draft behavior in dev and from the built worker, compare metadata, RSS, sitemap, copy, links, light baseline geometry and screenshots, and structured copy and link snapshots, run desktop and mobile browser checks in both preferences with focus, overflow, contrast, Mermaid live update, reduced-motion, and scripts-disabled checks, verify no toggle, storage, webfont, external request, or out-of-scope edit, and record evidence for every acceptance criterion. Fix any discovered defect only within the owning slice's allowed files and rerun affected checks.

### Use Cases

- **Reviewer or maintainer:** confirms every acceptance criterion has recorded evidence across all routes and preferences and that changes stay within scope.
- **Hiring reader on any device or preference:** gets a consistent, accessible, contrast-checked theme with unchanged approved copy, metadata, links, and draft behavior.
- **Future maintainer:** benefits from explicit verification evidence and a clean five-file change set with no dependency or config drift.

### Additional Context

All 25 requirements and acceptance criteria A1 through A25 are in final verification scope, with focus on Requirements 22 through 25. This ticket depends on tickets 1 and 2. The expected sitemap stays the unchanged four static URLs with no post or draft URLs because sitemap behavior is out of scope. Rendered copy scans exclude unchanged approved Markdown prose, code blocks, and Mermaid source, and prior dated docs are checked against recorded checksums. Verification evidence belongs in the appropriate verification report under `docs/reports/`.

### Acceptance Criteria

- [ ] All A1 through A25 pass with recorded evidence from computed styles, rendered HTML, source checks, contrast calculations, desktop and mobile browser checks, HTTP responses, worker responses, and check and build outputs.
- [ ] Every public route at desktop 1280px and mobile 375px in both preferences has no horizontal overflow, visible header and footer controls and hit areas, light baseline geometry and screenshot parity, and code, Mermaid, and hero media contained in scroll or max-width boxes.
- [ ] Draft dev preview renders the active theme under both preferences with one post title heading, draft stays absent from Home, blog index, Topics, RSS, and sitemap, and the built non-dev draft route returns 302 redirect to `/404`.
- [ ] Metadata and feeds preserve the baseline head tags except the three approved additive meta tags, RSS remains valid 200 RSS 2.0 with four published items in order and correct host, and sitemap remains the unchanged four static URLs with no draft or post URL.
- [ ] Contrast audit records normal text at least 4.5:1, large text at least 3:1, dark UI boundaries, controls, and both preferences' focus indicators at least 3:1, code tokens including comments at least 4.5:1, Mermaid text and borders at thresholds, and accepted light border baseline ratios.
- [ ] Copy, link, no-toggle, storage, webfont, external-request, protected-file, prior-doc checksum, and scope checks pass; under `apps/dierkens.dev` only the five named site files differ from the baseline commit, with no package, lockfile, asset, content, config, route, or prior dated doc edits, while new lifecycle docs under `docs/` are allowed.
- [ ] `pnpm --filter @dierkens.dev/dierkens.dev check` passes with generated build output removed, `pnpm --filter @dierkens.dev/dierkens.dev build` passes, and any defect fix stays within the owning slice's allowed files.

### Verification

- Remove generated build output, run `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build`; expect exit 0 and empty package manifest and lockfile diff.
- Fetch all eight public routes plus draft preview, RSS, resume, favicon, and both images from the dev server; parse head metadata parity, additive color tags, one h1 per page, approved copy, tag labels, link targets and rel attributes, and draft absence.
- Run headless browser full matrix at 1280px and 375px across all eight public routes in both preferences: collect computed colors, focus states, contrast for text, actions, tags, tables, code including comments, blockquotes, Mermaid, and borders, overflow and rect containment, screenshots, console errors, reduced-motion and scripts-disabled checks, light geometry and screenshot parity against baseline, structured copy and link snapshot parity, and no new font files or external request hosts.
- Verify PokeDojo Mermaid live transition light to dark to light and all four SVGs; verify diagram-free posts make no Mermaid request.
- Serve fresh build output with the existing Wrangler worker; verify `/404` redirect for draft route, 200 for all four published posts and static pages, then stop the worker.
- Validate RSS order and fields, sitemap four static URLs and host, protected file diffs, prior dated doc checksums, scoped tracked diff plus untracked status and file listing, and source and rendered DOM checks for no toggle, storage, webfont, external request, or copy violations. Record evidence in the verification report.

### Out of Scope

New features, redesign, copy or content edits, metadata or config changes, dependency or test harness additions, sibling candidate work, tracker state changes, or edits to prior dated docs outside the verification report. If a fix is needed, it stays within the owning slice's allowed files.

### Potential Challenges

Verification spans every route, preference, viewport, feed, draft path, and worker response, and baseline comparisons must handle tracked and untracked docs correctly. Browser contrast, focus, overflow, and Mermaid live update checks require temporary scripts outside the repo. Any failure must be fixed only in the owning allowed files, and scope checks must combine tracked diff, untracked status, and checksums.

---

**Priority**: High
**Estimated Impact**: Moderate
**Related Issues**: Blocked by cdierkens/dierkens.dev#63 and cdierkens/dierkens.dev#64.
