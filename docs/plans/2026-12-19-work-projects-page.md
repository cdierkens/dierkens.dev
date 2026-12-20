---
title: Add a Work page with staff-level case studies
status: active
date: 2026-12-19
---

# Add a Work page with staff-level case studies

## Source

- Spec: `docs/specs/2026-12-19-work-projects-page.md` (active after H2 approval on 2026-12-19)
- Brief: `docs/briefs/2026-12-19-work-projects-page.md` (active)
- Challenge: `docs/reports/challenge-artifact-plan-2026-12-19-work-projects-page-round-1.report.json` (pass)

## Approach and decisions

Deliver `/work/` in three vertical slices: a working shared-shell Work route with the Rise case study, the PokeDojo and supporting-writing sections on that route, and the Selected work links on About and Home. Each slice leaves the site in a verifiable state.

- **Route and shell:** add `apps/dierkens.dev/src/pages/work.astro` following the standalone page pattern in `apps/dierkens.dev/src/pages/blog/index.astro:1-37`. Import `BaseHead`, `Header`, `Footer`, `Html`, `Body`, and `Main` directly, pass `title={`Work | ${SITE_TITLE}`}` with a page description, and pass no `image` or `hero` prop. This avoids `BlogPost.astro`'s `published` prop requirement and guarantees no post date, updated date, or reading-time markup (see `BlogPost.astro:57-75`). No shared layout, component, config, or asset edits.
- **Metadata inheritance:** `BaseHead.astro:13,18,21-44,54,60,66,71,74,78,81` already supplies canonical URLs from `Astro.site`, `meta name="author"`, `og:site_name`, Person JSON-LD, and the default `/placeholder-link-preview.png` preview image. `astro.config.mjs:16` sets `site: "https://dierkens.dev"`, so `/work/` gets `https://dierkens.dev/work/` without config changes. Candidate 1's site-wide preview art is inherited automatically once `BaseHead.astro` changes; this track never edits `BaseHead.astro` or `apps/dierkens.dev/public/`.
- **Rise case study:** keep it in its own `<section>` with a heading and use only the Requirement 4 allowlist: Staff Software Engineer at Rise; leads deposits and withdrawals with four engineers and three direct reports; 17 years of experience; 5M+ requests a month; $2B+ in completed withdrawals across 146 bank-account countries; external errors from 0.94% to under 0.01%; v2 requirements service at $120M+ a month; 350k+ active withdrawal accounts; three payout rails with two state-regulated; direct deposits; built an internal MCP server for company-wide account and operations questions; and 204 agent co-authored merged PRs. No other Rise architecture, metrics, technologies, or implementation details. Copy avoids em dashes, hype, and private job-search terms.
- **PokeDojo case study:** summarize only facts already public in `apps/dierkens.dev/src/content/blog/pokedojo-card-search.md`, About, and Home: offline classifier labels Standard-legal cards by function verb (`function × target × source × scope`), plus embeddings; online search parses a query into structured filters and ranks results across dense, sparse, structured, and usage signals; code validates and overrides model output; brute-force cosine similarity over a JSON vector file instead of a vector database; hard filters run over the whole legal pool; parse results are baked into shareable URLs. Link `/blog/pokedojo-card-search/` in the same tab and the live tool `https://pokedojo.pro/toolbelt/card-search` in a new tab with `target="_blank" rel="noopener noreferrer"`.
- **Supporting writing:** add a short AI developer tooling or supporting-writing section linking `/blog/unix-principles-for-ai-agents/` in the same tab, using only the public description already on About and Home (composable AI skills and the audit-to-review pipeline). No Rise claims there and no Spanilla mention or link anywhere in source or output.
- **Selected work links:** add one list item inside the existing Selected work `<ul>` in `about.astro:40-62` and `index.astro:75-97`, after the existing three items: `<li><a href="/work/">Work</a>: staff-level case studies of Rise deposits and withdrawals and PokeDojo card search.</li>`. The visible anchor text is `Work`, the link is same-tab, and no other About or Home copy, links, or structure changes. Final surrounding wording remains subject to H2 copy review within Requirements 10, 11, and 15.
- **Header and preview boundaries:** `Header.astro:8-15` stays at Blog and About. No `/projects/` route or "Projects" label. No image or hero prop on Work, no `BaseHead.astro` edit, no `public/` asset addition or change.

## Rejected alternatives

- **Using `BlogPost.astro` with `showPostMeta={false}`:** workable, but it requires a `published` date prop only to hide it, wraps the page in an `<article>`, and mounts `MermaidLoader`. The standalone `blog/index.astro` shell is smaller, gives an explicit `Work | dierkens.dev` title, and cannot emit post metadata.
- **Adding a Work or Projects header nav item:** rejected by the accepted navigation decision in `docs/specs/2026-12-19-staff-backend-platform-interviews.md:82`; discoverability comes from the Selected work sections.
- **Editing `BaseHead.astro` or adding a Work preview image:** rejected because preview art belongs to candidate 1 and Requirement 16 keeps Work on the shared default image.
- **A `/projects/` route or redirect:** rejected because neither route existed before and `/work/` with `Work` matches existing "Selected work" copy.
- **A Spanilla section or link:** rejected because public proof is not approved; the npm package at `packages/spanilla/package.json` is not approval.
- **Copying the full PokeDojo architecture post onto Work:** rejected because the existing post is public depth; Work summarizes the architecture and links the post and live tool.
- **Adding an automated browser test framework or package scripts:** rejected because the site app has no test script today (`apps/dierkens.dev/package.json:5-10`) and the spec allows only related test files, not configuration expansion. Verification uses existing commands, rendered HTML inspection, and browser/CDP checks.

## Repo facts

- Current `apps/dierkens.dev/src/pages/` contains only `about.astro`, `index.astro`, `blog/index.astro`, `blog/[...slug].astro`, and `rss.xml.js`; no Work or Projects route exists.
- `apps/dierkens.dev/src/pages/blog/index.astro:1-37` shows the standalone shell pattern: `Html`, `BaseHead`, `Body`, `Header`, `Main`, `Footer`, with `BaseHead` title built from `SITE_TITLE`.
- `apps/dierkens.dev/src/pages/about.astro:12-62` has the Rise scope paragraph, Selected work heading, and three-item list. `apps/dierkens.dev/src/pages/index.astro:33-98` has the role-led hero, Hiring section, and duplicated Selected work list. Both lists already link the live PokeDojo tool with `target="_blank" rel="noopener noreferrer"`, the PokeDojo post, and the Unix principles post.
- `apps/dierkens.dev/src/layouts/BlogPost.astro:13-84` accepts `showPostMeta` and renders blog dates and reading time only when `showPostMeta` is true. `BlogPost.astro:36-40` passes `hero` only when set.
- `apps/dierkens.dev/src/components/BaseHead.astro:13,18,21-44,54,60,66,71,74,78,81` builds canonical URLs from `Astro.site`, defaults `image` to `/placeholder-link-preview.png`, emits `meta name="author"`, `og:site_name`, and Person JSON-LD, and uses the image for `og:image` and `twitter:image`.
- `apps/dierkens.dev/src/consts.ts:4-7` defines `SITE_TITLE = "dierkens.dev"`, `SITE_AUTHOR = "Christopher Dierkens"`, and `SITE_DESCRIPTION`.
- `apps/dierkens.dev/src/components/Header.astro:8-15` contains only Blog and About internal links plus `SocialLinks`; `Footer.astro:7-12` mounts `SocialLinks` and copyright.
- `apps/dierkens.dev/src/styles/global.css` is empty. Focus visibility relies on browser default outlines (Tailwind preflight does not remove outlines), so verification must confirm a visible focus indicator at runtime.
- `apps/dierkens.dev/src/content/blog/pokedojo-card-search.md:14,26-213` links the live tool and publishes the ingest, classifier, verb taxonomy, embeddings, retrieval, ranker, and URL materialization facts from which the Work summary may draw. `unix-principles-for-ai-agents.md:2-61` is the public supporting-writing post.
- `docs/briefs/2026-12-19-staff-backend-platform-interviews.md:52-57` records the approved public Rise claim set and Spanilla exclusion. `docs/specs/2026-12-19-work-projects-page.md:39-40,62` records the exact Requirement 4 allowlist and Requirement 5 exclusions, including no Node, Fastify, Cloud Run, GCP, MySQL, Inngest, 15 currencies, 10 networks, agent skills, evals, context-backed escape hatch, provider data, or BigQuery Kysely adapter.
- `apps/dierkens.dev/astro.config.mjs:16-19` sets `site: "https://dierkens.dev"`, `output: "server"`, sitemap integration, and Cloudflare adapter. `apps/dierkens.dev/package.json:5-10` defines `check` as `astro check` and `build` as `astro build`; there is no test script.
- `apps/dierkens.dev/tsconfig.json` extends `astro/tsconfigs/strict` and does not exclude `dist`; a local generated `apps/dierkens.dev/dist/` exists and is gitignored. `IDEAS.md:16` records that `astro check` scans generated `dist/` JS and can run out of memory when `dist/` exists. Run `check` with `dist/` absent, then run `build`.
- No repo `AGENTS.md` exists at the repo root. Lifecycle docs under `docs/` are untracked working records; scope checks must stay scoped to `apps/dierkens.dev` so those records do not create false failures.

## Slices

### Slice 1: `/work/` renders with the shared shell and Rise case study

- **Value:** A hiring reader can open `/work/`, get a real 200 page in the site shell with correct canonical/title/head metadata, and read the Rise deposits and withdrawals case study within the approved claim boundary.
- **Scope:** Add `apps/dierkens.dev/src/pages/work.astro` using the standalone shell, page title `Work | dierkens.dev`, visible `<h1>Work</h1>`, page description, and the Rise case-study section. Includes shared `Header`, `Footer`, and `SocialLinks` via the shell, `#14` metadata inheritance, no post date or reading-time markup, no image/hero prop, and no Spanilla mention. Excludes PokeDojo and supporting-writing sections (slice 2) and About/Home links (slice 3).
- **Touches:** new `apps/dierkens.dev/src/pages/work.astro`; verification against `apps/dierkens.dev/src/components/BaseHead.astro`, `Header.astro`, `Footer.astro`, `SocialLinks.astro`, `consts.ts`, and `astro.config.mjs`. Revalidate paths before editing.
- **Acceptance criteria:**
  - `GET /work/` returns HTTP 200 with `<link rel="canonical" href="https://dierkens.dev/work/">`, `<title>Work | dierkens.dev</title>`, and a visible `<h1>Work</h1>`.
  - Rendered `/work/` contains no "Published on", "Updated on", or reading-time text.
  - Rendered `/work/` renders Header, Footer, and SocialLinks, `<meta name="author" content="Christopher Dierkens">`, `og:site_name` `Christopher Dierkens`, and Person JSON-LD matching `BaseHead.astro:21-44`.
  - Rendered `/work/` `og:image` and `twitter:image` equal the default preview image URLs emitted by `/` and `/about/`.
  - Rise copy states deposits and withdrawals outcomes and team scope, and every Rise claim in the Work source and rendered output is in the Requirement 4 allowlist.
  - Rise copy contains none of Node, Fastify, Cloud Run, GCP, MySQL, Inngest, 15 currencies, 10 networks, agent skills, evals, context-backed escape hatch, provider data, or BigQuery Kysely adapter; MCP copy is limited to the approved internal MCP server fact.
  - Work source and rendered output contain no "Spanilla" (case-insensitive) and no link to Spanilla or its package.
  - New copy contains no em dash and no private job-search terms or paths.
- **Verification:**
  - Remove generated output before type checking: `rm -rf apps/dierkens.dev/dist` (gitignored build output only), then run `pnpm --filter @dierkens.dev/dierkens.dev check`; expect exit 0 with 0 errors. If check still fails or runs out of memory, stop and report the failure rather than editing tsconfig.
  - Run `pnpm --filter @dierkens.dev/dierkens.dev build`; expect exit 0. Build recreates `apps/dierkens.dev/dist`.
  - Start the local site with `pnpm --filter @dierkens.dev/dierkens.dev dev -- --host 127.0.0.1 --port 4321` and capture pages with `curl -fsS http://127.0.0.1:4321/work/ -o /tmp/work.html`, `curl -fsS http://127.0.0.1:4321/ -o /tmp/home.html`, and `curl -fsS http://127.0.0.1:4321/about/ -o /tmp/about.html`. Expect HTTP 200 for all three; a 404 or fetch failure fails the slice. Stop the dev server after checks.
  - Check `/tmp/work.html` with `grep -F '<link rel="canonical" href="https://dierkens.dev/work/">'`, `grep -F '<title>Work | dierkens.dev</title>'`, `grep -F '<h1>Work</h1>'`, and `grep -F '<meta name="author" content="Christopher Dierkens">'`; each must match. Confirm `ok:site_name` is `Christopher Dierkens` and the `application/ld+json` Person object matches `BaseHead.astro:21-44` fields and values. Confirm no `Published on`, `Updated on`, or reading-time text appears in `/tmp/work.html`. Failure case: missing title/canonical/heading or extra post meta means recheck the page title and shell imports before proceeding.
  - Extract `og:image` and `twitter:image` URLs from `/tmp/work.html`, `/tmp/home.html`, and `/tmp/about.html`; all three must be the same shared default URL (currently `/placeholder-link-preview.png` resolved against the local host). If Work differs, check for an accidental `image`/`hero` prop and revert; stop if a `BaseHead.astro` or `public/` change is needed.
  - Review every number, metric, technology, and Rise sentence in the Work source and `/tmp/work.html` Rise section against Requirement 4. Run `grep -Ein 'spanilla|fastify|cloud run|gcp|mysql|inngest|15 currencies|10 networks|agent skills|evals|escape hatch|provider data|bigquery kysely' apps/dierkens.dev/src/pages/work.astro /tmp/work.html`; expect no matches. Also review for `Node` as a whole-word Rise technology claim, and confirm no Rise architecture detail outside the allowlist. Failure case: any match or out-of-allowlist Rise claim requires revising copy; stop if the copy needs a claim not on the allowlist.
  - Run `grep -n '—' apps/dierkens.dev/src/pages/work.astro`; expect no output. Run `grep -Ein 'criteria|applications|targets|evidence ledger|internal notes|\.\./job-search|/Users/' apps/dierkens.dev/src/pages/work.astro`; expect no matches.
  - Run `curl -fsS -o /dev/null -w '%{http_code}\n' https://pokedojo.pro/toolbelt/card-search` only if a PokeDojo link is present; otherwise no external link is owned by this slice and slice 2 covers that check.
  - Run `git status --porcelain --untracked-files=all -- apps/dierkens.dev`; expect only `?? apps/dierkens.dev/src/pages/work.astro` (plus any related test file under `apps/dierkens.dev`). Run `git diff -- apps/dierkens.dev/src/components/Header.astro apps/dierkens.dev/src/components/Footer.astro apps/dierkens.dev/src/components/SocialLinks.astro apps/dierkens.dev/src/layouts apps/dierkens.dev/src/consts.ts apps/dierkens.dev/astro.config.mjs apps/dierkens.dev/src/pages/rss.xml.js apps/dierkens.dev/src/content/blog apps/dierkens.dev/src/pages/blog apps/dierkens.dev/public`; expect no output.
  - Mobile and focus: open rendered `/work/` at 375px width in a browser or Chrome CDP with device metrics 375x812. Confirm `document.documentElement.scrollWidth <= window.innerWidth` and `document.body.scrollWidth <= window.innerWidth` (no horizontal overflow), and tab through header, footer, and any Rise links to confirm each added link has a discernible accessible name, receives focus, and shows a visible focus indicator (computed `outline-style` not `none` or an equivalent visible focus style). Failure case: overflow or an invisible focus state requires markup/copy adjustment within `work.astro`; stop if a shared component change is required.
- **Docs updates:** None.
- **Depends on:** None.
- **Rollback or stop:** Delete `apps/dierkens.dev/src/pages/work.astro` to remove the route; no shared files were touched. Stop if canonical uses a host other than `https://dierkens.dev`, if shared metadata differs from `BaseHead.astro:21-44`, if preview images differ from Home/About without a local Work-side fix, or if approved claim boundaries cannot be met without copy approval.

### Slice 2: `/work/` adds PokeDojo and supporting AI developer tooling proof

- **Value:** The Work page is a complete shareable proof page: Rise outcomes plus the PokeDojo search architecture summary, live tool link, existing post link, and the Unix principles supporting-writing link.
- **Scope:** Add the PokeDojo card search case study and supporting-writing section to `work.astro`, with same-tab links to `/blog/pokedojo-card-search/` and `/blog/unix-principles-for-ai-agents/` and a new-tab safe link to `https://pokedojo.pro/toolbelt/card-search`. Includes full Work-page copy, link, mobile, and focus verification. Excludes About/Home links (slice 3) and any blog/content/header/public edits.
- **Touches:** `apps/dierkens.dev/src/pages/work.astro`; verification against `apps/dierkens.dev/src/content/blog/pokedojo-card-search.md`, `unix-principles-for-ai-agents.md`, and `apps/dierkens.dev/src/pages/about.astro` / `index.astro` selected-work copy. Revalidate paths before editing.
- **Acceptance criteria:**
  - Work includes a PokeDojo case study summarizing only facts already public in `pokedojo-card-search.md` and existing About/Home copy, with a same-tab link to `/blog/pokedojo-card-search/`.
  - Work includes `<a href="https://pokedojo.pro/toolbelt/card-search" target="_blank" rel="noopener noreferrer">` with discernible visible link text; no other new-tab link is added.
  - Work includes a same-tab link to `/blog/unix-principles-for-ai-agents/` from supporting-writing or AI developer tooling context with no unapproved Rise claims nearby.
  - All internal Work page links use same-tab navigation without `target="_blank"`; the only external new-tab link has both `target="_blank"` and `rel="noopener noreferrer"`.
  - Work source and rendered output still contain no Spanilla and no em dash or private job-search terms.
  - At 375px, `/work/` has no horizontal overflow and keyboard tab order reaches every Work page link (including the PokeDojo live tool, PokeDojo post, and Unix principles post) with a discernible accessible name and visible focus indicator.
- **Verification:**
  - Ensure `apps/dierkens.dev/dist` is absent before running `pnpm --filter @dierkens.dev/dierkens.dev check`; expect exit 0. Run `pnpm --filter @dierkens.dev/dierkens.dev build`; expect exit 0.
  - Restart dev on `127.0.0.1:4321` and recapture `/tmp/work.html`. Confirm HTTP 200 and the canonical/title/h1/metadata assertions from slice 1 still pass.
  - Check links in `/tmp/work.html`: `grep -F 'href="https://pokedojo.pro/toolbelt/card-search" target="_blank" rel="noopener noreferrer"'` must match; the PokeDojo post and Unix principles post anchors must point to `/blog/pokedojo-card-search/` and `/blog/unix-principles-for-ai-agents/` and must not carry `target="_blank"`. Inspect all anchors in the Work main content: every new link must have non-empty visible text or an `sr-only` accessible name, internal links must omit `target="_blank"`, and every `target="_blank"` link must have `rel="noopener noreferrer"`. Failure case: any internal new-tab link or external new-tab link missing `rel` fails the slice.
  - Confirm each internal link target returns HTTP 200 from the local dev server (`/blog/pokedojo-card-search/`, `/blog/unix-principles-for-ai-agents/`) and check the live tool with `curl -fsSL -A 'Mozilla/5.0' -o /dev/null -w '%{http_code}\n' https://pokedojo.pro/toolbelt/card-search`; expect 200. If curl is blocked or rate-limited, retry with a browser user agent or verify manually in a browser; stop before merge if the URL does not resolve.
  - Review PokeDojo copy sentence by sentence against `pokedojo-card-search.md:14,26-213` and About/Home selected-work copy; reject any fact not present there. Check the supporting-writing section has no Rise claims. Re-run the `Spanilla`, excluded-Rise-term, em dash, and private job-search greps from slice 1 on `work.astro` and `/tmp/work.html`; expect no matches.
  - Run the 375px overflow and keyboard focus checks from slice 1 on `/work/`, now including all Work page links; confirm tab order reaches the PokeDojo live tool (new tab), PokeDojo post, and Unix principles post with visible focus.
  - Run the scoped `git status` and `git diff` commands from slice 1; expect only the new Work page under `apps/dierkens.dev/src/pages/` (and related tests if any), with no diff to shared components, layouts, config, blog, or public assets.
- **Docs updates:** None.
- **Depends on:** Slice 1: `/work/` renders with the shared shell and Rise case study.
- **Rollback or stop:** Remove the PokeDojo and supporting-writing sections from `work.astro` to return to slice 1. Stop if a PokeDojo claim is not supported by the existing public post/About/Home copy, if the live tool URL cannot be verified, or if mobile/focus fixes require touching shared components.

### Slice 3: About and Home Selected work link to `/work/`

- **Value:** Hiring readers on About and Home can reach `/work/` from the existing Selected work sections, while header navigation stays at Blog and About and the rest of both pages is unchanged.
- **Scope:** Add one same-tab link with visible text `Work` to `/work/` inside each Selected work list in `about.astro` and `index.astro`, plus final cross-surface link, metadata, copy, mobile, focus, scope, check, and build verification for `/work/`, `/about/`, and `/`. Excludes all other About/Home copy and link edits and all shared/header/blog/public changes.
- **Touches:** `apps/dierkens.dev/src/pages/about.astro` (Selected work list at lines 40-62), `apps/dierkens.dev/src/pages/index.astro` (Selected work list at lines 75-97), and verification across `/work/`, `/about/`, `/`. Revalidate paths before editing.
- **Acceptance criteria:**
  - `/about/` Selected work section contains exactly one same-tab link with visible text `Work` to `/work/`; `git diff -- apps/dierkens.dev/src/pages/about.astro` shows only that link addition inside Selected work.
  - `/` Selected work section contains exactly one same-tab link with visible text `Work` to `/work/`; `git diff -- apps/dierkens.dev/src/pages/index.astro` shows only that link addition inside Selected work.
  - Rendered `/work/`, `/about/`, and `/` header internal-links contain only `/blog` and `/about`; `Header.astro` has no diff.
  - Every internal link added to `/work/`, `/about/`, or `/` resolves to an existing route or asset in the running site, and the PokeDojo live tool URL resolves.
  - Every added link has a discernible accessible name and is keyboard focusable with visible focus; external new-tab links have `target="_blank"` and `rel="noopener noreferrer"`, and internal links have no `target="_blank"`.
  - At 375px, `/work/`, `/about/`, and `/` have no horizontal overflow and keyboard focus reaches the new Work links on About and Home and all Work page links.
  - New copy in `work.astro`, `about.astro`, and `index.astro` contains no em dash and no private job-search terms or paths.
  - Rendered `/work/` `og:image` and `twitter:image` equal the shared default preview image URLs emitted by `/` and `/about/`.
  - `git status --porcelain --untracked-files=all -- apps/dierkens.dev` reports only the new Work page, `about.astro`, `index.astro`, and related test files under `apps/dierkens.dev`; the separate `git diff` for Header, Footer, SocialLinks, layouts, consts, config, RSS, blog content/pages, and public outputs nothing.
  - `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build` pass.
- **Verification:**
  - Add the single Selected work list item on About and Home, then run `git diff -- apps/dierkens.dev/src/pages/about.astro` and `git diff -- apps/dierkens.dev/src/pages/index.astro`. Each diff must show only one added `<a href="/work/">Work</a>` list item inside Selected work; any change to existing copy, hiring links, contact links, or headings fails the slice. Failure case: revert the extra edit and reapply only the link addition; stop if wording cannot stay within Requirement 15.
  - Check scoped file scope: `git status --porcelain --untracked-files=all -- apps/dierkens.dev` must list only `apps/dierkens.dev/src/pages/work.astro` (untracked), `apps/dierkens.dev/src/pages/about.astro`, `apps/dierkens.dev/src/pages/index.astro`, and any related test files under `apps/dierkens.dev`. Run `git diff -- apps/dierkens.dev/src/components/Header.astro apps/dierkens.dev/src/components/Footer.astro apps/dierkens.dev/src/components/SocialLinks.astro apps/dierkens.dev/src/layouts apps/dierkens.dev/src/consts.ts apps/dierkens.dev/astro.config.mjs apps/dierkens.dev/src/pages/rss.xml.js apps/dierkens.dev/src/content/blog apps/dierkens.dev/src/pages/blog apps/dierkens.dev/public`; expect no output. Failure case: any disallowed modified/untracked file under `apps/dierkens.dev` fails the slice; revert it.
  - Remove generated `apps/dierkens.dev/dist`, run `pnpm --filter @dierkens.dev/dierkens.dev check`, expect exit 0, then run `pnpm --filter @dierkens.dev/dierkens.dev build`, expect exit 0.
  - Start dev on `127.0.0.1:4321`, capture `/tmp/work.html`, `/tmp/about.html`, and `/tmp/home.html`, and confirm HTTP 200 for all three. Confirm `/tmp/about.html` and `/tmp/home.html` each contain exactly one anchor matching `href="/work/"` with visible text `Work` inside the Selected work section and no `target="_blank"` on it. Confirm header `.internal-links` on all three pages contains only links to `/blog` and `/about` (no Work or Projects nav link).
  - Extract every `href` from the three captured pages. For each local/internal route or asset, request it from `127.0.0.1:4321` and expect HTTP 200; specifically verify `/work/`, `/about/`, `/blog/`, `/blog/pokedojo-card-search/`, `/blog/unix-principles-for-ai-agents/`, and `/resume.pdf`. Check `curl -fsS -o /dev/null -w '%{http_code}\n' https://pokedojo.pro/toolbelt/card-search` (use a browser user agent if needed); expect 200. Failure case: any 404 internal link or unresolved external tool URL fails verification.
  - Confirm anchor attributes across the three pages: every link added for this feature has non-empty accessible text and is keyboard focusable; every `target="_blank"` link has `rel="noopener noreferrer"`; no internal link has `target="_blank"`. Confirm Work page still has no Spanilla, excluded Rise terms, em dash, or private job-search terms using the slice 1 greps on `work.astro` and `/tmp/work.html`, and run `grep -n '—' apps/dierkens.dev/src/pages/about.astro apps/dierkens.dev/src/pages/index.astro` plus a review of the added list items to confirm no em dash and no private job-search language in new copy.
  - Compare `og:image` and `twitter:image` across `/tmp/work.html`, `/tmp/about.html`, and `/tmp/home.html`; all must equal the shared default preview image URL.
  - Mobile and focus across all three pages: at 375x812 in Chrome/CDP or a browser, confirm document/body `scrollWidth <= 375` (no horizontal overflow) on `/work/`, `/about/`, and `/`; tab through each page and confirm the About and Home `Work` links and every Work page link receive focus with a visible focus indicator and discernible accessible names. Failure case: overflow or invisible focus requires a local markup/copy fix; stop if a shared component or global style change would be needed.
- **Docs updates:** None.
- **Depends on:** Slice 2: `/work/` adds PokeDojo and supporting AI developer tooling proof (the Selected work links must resolve to a complete Work page).
- **Rollback or stop:** Revert the About and Home page edits to remove the two Selected work links; delete `work.astro` only if rolling back the whole feature. Stop before merge if header navigation changed, if About/Home diffs include anything beyond the single link addition each, if any internal or external link fails to resolve, or if mobile/focus checks cannot pass within the allowed files.

## Risks and stop points

- **Unapproved Rise claim or confidential detail:** any copy outside the Requirement 4 allowlist or inside Requirement 5 exclusions is a stop point. Revise copy only; do not expand claims without explicit human approval.
- **Spanilla leakage:** any source, rendered output, or link reference to Spanilla fails the plan. Remove it and rerun checks.
- **Preview art dependency:** candidate 1 owns `BaseHead.astro` and site-wide preview art. Work must inherit the shared default image. If Work has a different image from Home/About, fix the Work page; never edit `BaseHead.astro` or `public/`.
- **`astro check` OOM with generated `dist/`:** run check with `apps/dierkens.dev/dist` absent, then build. Do not edit tsconfig or scripts; stop and report if check fails after removing `dist/`.
- **No automated browser tests:** `apps/dierkens.dev` has no test script or browser test suite. Mobile overflow and keyboard focus checks are manual/CDP browser checks; stop before merge if they cannot be confirmed.
- **H2 copy review:** exact case-study wording and the Selected work link sentence remain subject to H2 copy review within the spec constraints. If review requests a claim or link outside the allowlist, stop.
- **Parallel track overlap:** candidate 3 owns blog hiring paths and blog index/post copy; candidate 1 owns metadata/previews; candidate 2 owns RSS. If any of those files show unexpected diffs during verification, stop and isolate this track's changes rather than editing them.
- **External URL availability:** `https://pokedojo.pro/toolbelt/card-search` must return 200 during verification. If network or bot protection blocks checks, retry with a browser user agent or verify in a browser; stop before merge if still unresolved.

## Out of scope

- No `/projects/` route, redirect, or "Projects" label.
- No Work or Projects header navigation item; `Header.astro` unchanged.
- No edits to `BaseHead.astro`, `public/` assets, `astro.config.mjs`, sitemap config, `consts.ts`, layouts, shared components, RSS, blog index or posts, Pulumi post, or analytics/redesign.
- No Spanilla case study, link, package reference, or mention.
- No unapproved Rise claims, confidential Rise architecture, private job-search data or paths, or `../job-search` file changes.
- No new packages, scripts, test framework setup, tickets, tracker mutations, or publication of parked drafts.
