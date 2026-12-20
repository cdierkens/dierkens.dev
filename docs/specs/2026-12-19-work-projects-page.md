---
title: Add a Work page with staff-level case studies
status: active
date: 2026-12-19
---

# Add a Work page with staff-level case studies

## Problem

A hiring manager, referrer, or recruiter who wants proof of staff-level backend and platform depth has no single page for it. `apps/dierkens.dev/src/pages/` contains only `about.astro`, `index.astro`, `blog/index.astro`, `blog/[...slug].astro`, and `rss.xml.js`, so `/work/` and `/projects/` return 404 (verified live on 2026-12-19). Proof is scattered across the short Rise paragraph and three selected-work links on About (`apps/dierkens.dev/src/pages/about.astro:12-62`), the duplicated selected-work list on Home (`apps/dierkens.dev/src/pages/index.astro:73-98`), the 261-line PokeDojo card-search post (`apps/dierkens.dev/src/content/blog/pokedojo-card-search.md`), and the recent Unix principles post. Spanilla is not linked anywhere on the site and is not approved as public proof.

The accepted prior decision keeps shared header navigation at Blog and About (`docs/specs/2026-12-19-staff-backend-platform-interviews.md:82`), so a new top-level nav item would conflict with that decision. The page must also stay within the conservative approved public Rise claim set and avoid confidential Rise architecture or unapproved job-search data. Impact is medium and inferred from public page evidence and comparable sites because the repo has no analytics or conversion data.

## Goals and success signals

- A hiring reader can open `/work/` and read two staff-level case studies: Rise deposits and withdrawals outcomes and PokeDojo card search architecture.
- The Work page links the live PokeDojo card search tool and the existing PokeDojo and Unix principles posts only where accurate, and never names or links Spanilla.
- About and Home each link to `/work/` from their existing Selected work sections with visible link text `Work`, while shared header navigation stays Blog and About.
- The Work page uses the existing shared site shell and inherits the current `#14` canonical host, author meta, `og:site_name`, and Person JSON-LD. It relies on candidate 1's site-wide preview art through `BaseHead`'s default image and does not edit `BaseHead.astro` or preview assets.
- Success signals:
  - A local request to `/work/` returns HTTP 200 with canonical `https://dierkens.dev/work/`, title `Work | dierkens.dev`, and a visible `Work` heading, with no blog post date or reading-time metadata.
  - Rise case-study copy stays within the approved public claim list and contains no unapproved metrics, technologies, or confidential architecture.
  - PokeDojo case-study copy uses only facts already public in the existing post and About/Home selected-work copy.
  - Rendered `/work/`, `/about/`, and `/` pass the link, copy, accessibility, 375px viewport, and keyboard focus checks in Acceptance criteria.
  - `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build` pass, and changed files stay within the limited scope below.

## Users and use cases

- **Primary:** a hiring manager, recruiter, or referrer who wants one shareable page that shows Rise deposits and withdrawals outcomes and PokeDojo search architecture before deciding to reach out.
- **Secondary:** Chris sharing `/work/` in applications and conversations about staff backend and platform roles.
- **Current workaround:** readers piece proof together from About's Rise paragraph and three selected-work links, Home's duplicated selected-work list, and the long PokeDojo post. No single Work URL exists.

## Requirements

1. A new Astro page at `/work/` renders and returns HTTP 200 with canonical URL `https://dierkens.dev/work/`.
2. The Work page uses page title `Work | dierkens.dev`, renders a visible `<h1>Work</h1>`, and renders no "Published on" date, updated date, or reading-time metadata.
3. The Work page renders through the existing shared site shell (`BaseHead`, `Header`, `Footer`, `Html`, `Body`, and `Main`, either directly following `blog/index.astro` or through `BlogPost.astro` with `showPostMeta={false}`), and inherits `#14` metadata: `<meta name="author">` `Christopher Dierkens`, `og:site_name` `Christopher Dierkens`, and Person JSON-LD matching `BaseHead.astro:21-44`.
4. The Work page contains a Rise case study covering deposits and withdrawals outcomes and Chris's team scope, using only the approved public Rise claims from `docs/briefs/2026-12-19-staff-backend-platform-interviews.md:52` and existing About/Home facts: Staff Software Engineer at Rise; leads the deposits and withdrawals team with four engineers and three direct reports; 17 years of experience; 5M+ requests a month; $2B+ in completed withdrawals across 146 bank-account countries; external errors from 0.94% to under 0.01%; v2 requirements service at $120M+ a month; 350k+ active withdrawal accounts; three payout rails with two state-regulated; direct deposits; built an internal MCP server for company-wide account and operations questions; and 204 agent co-authored merged PRs.
5. The Rise case study publishes no Rise claim outside the Requirement 4 allowlist and no confidential Rise architecture, explicitly excluding Node, Fastify, Cloud Run, GCP, MySQL, Inngest, 15 currencies, 10 networks, agent skills, evals, and MCP implementation details such as the context-backed escape hatch, provider data, BigQuery Kysely adapter, or other MCP implementation details unless separately approved.
6. The Work page contains a PokeDojo card search case study that summarizes the search architecture using only facts already public in `apps/dierkens.dev/src/content/blog/pokedojo-card-search.md` and the existing About/Home selected-work copy, and links the existing post `/blog/pokedojo-card-search/` in the same tab.
7. The Work page links the live PokeDojo card search at `https://pokedojo.pro/toolbelt/card-search` with `target="_blank"` and `rel="noopener noreferrer"`.
8. The Work page links the existing Unix principles post at `/blog/unix-principles-for-ai-agents/` in the same tab from a supporting-writing or AI developer tooling context and does not present unapproved Rise claims.
9. The Work page source and rendered output contain no mention of Spanilla (no name, link, package reference, or case study).
10. The About Selected work section adds one same-tab link with visible text `Work` to `/work/`, with all other About copy, selected-work content, and contact links unchanged.
11. The Home Selected work section adds one same-tab link with visible text `Work` to `/work/`, with all other Home copy, selected-work content, hiring links, and contact links unchanged.
12. The shared header internal-links list stays Blog and About with no Work or Projects nav item, and `Header.astro` is unchanged.
13. Every link added on the Work page, About, and Home has a discernible accessible name and is keyboard focusable; every external link that opens a new tab uses `target="_blank"` with `rel="noopener noreferrer"`, and internal links use normal same-tab navigation without `target="_blank"`.
14. The Work page and the added Selected work links remain usable at 375px viewport width with no horizontal page overflow and a visible focus indicator when reached by keyboard.
15. All new copy on the Work page and in the two Selected work link additions contains no em dash and no non-public job-search data such as criteria, applications, targets, evidence ledgers, or internal notes.
16. The Work page passes no page-specific image or hero prop and adds no preview asset, so its `og:image` and `twitter:image` match the shared default preview image emitted by Home and About; this track does not edit `BaseHead.astro` or assets under `apps/dierkens.dev/public/`.
17. Implementation changes stay limited to a new Work page file under `apps/dierkens.dev/src/pages/`, the Selected work link additions in `about.astro` and `index.astro`, and related test files under `apps/dierkens.dev`; existing header, footer, social links, layouts, consts, config, RSS, blog index and posts, Pulumi post, and public assets stay unchanged.
18. `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build` pass.
19. Every internal link added to `/work/`, `/about/`, or `/` resolves to an existing route or asset, and the PokeDojo live tool URL resolves successfully during verification.

## Acceptance criteria

- [ ] A local request to `/work/` returns HTTP 200 and contains `<link rel="canonical" href="https://dierkens.dev/work/">`.
- [ ] `/work/` has title `Work | dierkens.dev`, a visible `<h1>Work</h1>`, and no "Published on", updated-date, or reading-time text.
- [ ] `/work/` renders the shared Header, Footer, and social links, plus `<meta name="author" content="Christopher Dierkens">`, `og:site_name` `Christopher Dierkens`, and Person JSON-LD whose fields and values match `BaseHead.astro:21-44`.
- [ ] The Rise case study states deposits and withdrawals outcomes and team scope, and every Rise fact in Work source and rendered output appears in the Requirement 4 allowlist.
- [ ] The Rise case-study copy in Work source and rendered output contains none of Node, Fastify, Cloud Run, GCP, MySQL, Inngest, 15 currencies, 10 networks, agent skills, or evals as Rise claims; MCP copy is limited to "built an internal MCP server for company-wide account and operations questions" and contains no context-backed escape hatch, provider data, BigQuery Kysely adapter, or other MCP implementation details; and no confidential Rise architecture beyond the allowlist appears.
- [ ] The PokeDojo case study summarizes the architecture using only facts already public in the existing post and About/Home copy and includes a same-tab link to `/blog/pokedojo-card-search/`.
- [ ] `/work/` includes `<a href="https://pokedojo.pro/toolbelt/card-search" target="_blank" rel="noopener noreferrer">` with accessible link text.
- [ ] `/work/` includes a same-tab link to `/blog/unix-principles-for-ai-agents/` in supporting-writing or AI developer tooling context, and no unapproved Rise claim appears around it.
- [ ] Neither Work source nor rendered output contains the string "Spanilla" (case-insensitive), and no link targets Spanilla or its package.
- [ ] `/about/` Selected work section contains exactly one same-tab link with visible text `Work` to `/work/`, and a diff of `about.astro` contains only that link addition inside the Selected work section.
- [ ] `/` Selected work section contains exactly one same-tab link with visible text `Work` to `/work/`, and a diff of `index.astro` contains only that link addition inside the Selected work section.
- [ ] Rendered `/work/`, `/about/`, and `/` header internal-links contain only `/blog` and `/about`, and `Header.astro` has no diff.
- [ ] Every added link has a non-empty accessible name and can receive keyboard focus; external new-tab links include `target="_blank"` and `rel="noopener noreferrer"`, while internal links have no `target="_blank"`.
- [ ] At a 375px viewport, `/work/`, `/about/`, and `/` show no horizontal overflow, and keyboard tab order reaches the new Work links and Work page links with a visible focus indicator.
- [ ] A grep or copy review of new copy in Work source, `about.astro`, and `index.astro` finds no em dash and no private job-search path or non-public job-search term.
- [ ] Rendered `/work/` `og:image` and `twitter:image` equal the shared default preview image URL emitted by `/` and `/about/` (currently `/placeholder-link-preview.png` until candidate 1's `/images/og-default.png` lands), and no Work-specific image prop or `public/` asset is added; `BaseHead.astro` has no diff.
- [ ] `git status --porcelain --untracked-files=all -- apps/dierkens.dev` reports only the new Work page under `apps/dierkens.dev/src/pages/`, `apps/dierkens.dev/src/pages/about.astro`, `apps/dierkens.dev/src/pages/index.astro`, and related test files under `apps/dierkens.dev`, and `git diff -- apps/dierkens.dev/src/components/Header.astro apps/dierkens.dev/src/components/Footer.astro apps/dierkens.dev/src/components/SocialLinks.astro apps/dierkens.dev/src/layouts apps/dierkens.dev/src/consts.ts apps/dierkens.dev/astro.config.mjs apps/dierkens.dev/src/pages/rss.xml.js apps/dierkens.dev/src/content/blog apps/dierkens.dev/src/pages/blog apps/dierkens.dev/public` outputs nothing, confirming no edits to header, footer, social links, layouts, consts, config, RSS, blog, Pulumi post, or public assets.
- [ ] `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build` pass.
- [ ] Every internal link added resolves to an existing route or asset in the build, and a verification request to `https://pokedojo.pro/toolbelt/card-search` succeeds.

## Non-goals

- No `/projects/` route, redirect, or "Projects" label.
- No top-level Work or Projects header navigation item; `Header.astro` stays at Blog and About.
- No edits to `BaseHead.astro`, preview assets, `astro.config.mjs`, sitemap, `consts.ts`, Person JSON-LD, or site metadata; the Work page relies on candidate 1's site-wide preview art.
- No Spanilla case study, link, package reference, or mention until public proof is separately approved.
- No unapproved Rise claims or confidential architecture, no non-public job-search data, and no changes to `../job-search` files.
- No edits to the Pulumi post, blog index or posts, RSS feed, blog tags, post hiring paths (candidate 3), canonical domain or link previews (candidate 1), or RSS draft filtering (candidate 2).
- No analytics, UTM tracking, contact form, visual redesign, or rebrand.
- No GitHub issue, label, or other tracker mutations, and no publication of parked drafts. Normal implementation branches and pull requests are allowed when authorized by the human integration gate.

## Decisions

- **Route and label: `/work/` and "Work".** The discovery allowed `/work/` or `/projects/` and "Work" or "Projects". Choose `/work/` and `Work` to match the existing "Selected work" copy on About and Home and avoid introducing a second "Projects" vocabulary. No `/projects/` redirect is added because neither route existed and both returned 404 on 2026-12-19.
- **Discoverability through Selected work sections, not header navigation.** The prior accepted spec keeps header navigation at Blog and About (`docs/specs/2026-12-19-staff-backend-platform-interviews.md:82`), and the active brief records the same constraint. Add a single same-tab `Work` link inside the existing Selected work section on About (`about.astro:39-62`) and Home (`index.astro:73-98`), leaving the rest of both pages untouched. Exact surrounding sentence is settled at H2 within Requirement 10, Requirement 11, and Requirement 15.
- **Two case studies only.** Cover Rise deposits and withdrawals outcomes and PokeDojo card search architecture. Link the live PokeDojo tool and the existing PokeDojo and Unix principles posts as supporting proof where accurate. Pulumi and success-job posts are not staff-level case studies. Spanilla remains out of scope until public proof is approved.
- **Use only the conservative approved Rise claim list.** The allowlist is the recorded 2026-12-19 approval in `docs/briefs/2026-12-19-staff-backend-platform-interviews.md:52` plus facts already public on About and Home. Resume items outside that list, including Node, Fastify, Cloud Run, GCP, MySQL, Inngest, 15 currencies, 10 networks, agent skills, and evals, are not approved for Work page copy unless separately approved. The approved MCP fact is limited to building an internal MCP server for company-wide account and operations questions; the resume bullet's context-backed escape hatch, provider data, BigQuery Kysely adapter, and other MCP implementation details are not approved unless separately approved. Do not infer or expand claims from the resume or other job-search files. Any new claim requires explicit approval before inclusion.
- **Do not add new Rise architecture detail.** The Rise case study summarizes approved outcomes and scope, not confidential architecture. PokeDojo architecture facts come only from the existing public post and existing About/Home copy; link the post for depth instead of duplicating its full text.
- **Reuse the existing site shell and layout pattern.** Follow `blog/index.astro` with `BaseHead`, `Header`, `Main`, `Footer`, `Html`, and `Body`, or use `BlogPost.astro` with `showPostMeta={false}`. Make no shared layout edits. Shared contact links in Header/Footer, resume link, and About/Home contact links are preserved as they are.
- **Preview art is inherited from candidate 1, not owned here.** The Work page defines no `image` or `hero` and adds no preview asset. Until candidate 1 ships its site-wide `/images/og-default.png` and updates `BaseHead.astro`, the Work page shares the current default `/placeholder-link-preview.png` with Home and About. This is a parallelization dependency, not a reason to edit `BaseHead.astro` or `public/` from this track.
- **Keep link safety and accessibility rules consistent with prior work.** External new-tab links, including the live PokeDojo tool, use `target="_blank"` with `rel="noopener noreferrer"`. Internal links, including `/work/`, `/blog/...`, `/about`, and `/`, use same-tab navigation. Every new link has a discernible accessible name, remains usable at 375px, and shows a focus indicator when tabbed to.
- **Copy voice and assumptions.** New copy uses no em dashes, names the approved full-stack backend and platform positioning already on the site, and avoids hype. Final case-study wording is settled during implementation and H2 copy review within these constraints.
- **Scope verification is app-scoped.** Check changed and untracked implementation files with `git status --porcelain --untracked-files=all -- apps/dierkens.dev`, and separately check unchanged component, layout, config, RSS, blog, and public paths with `git diff`. This keeps existing untracked lifecycle records under `docs/briefs/`, `docs/discoveries/`, `docs/reports/`, and `docs/specs/` from causing false scope failures while still catching any untracked or modified implementation file under the site app.

## Open questions

None blocking. Non-blocking review items:

- Final case-study wording and the exact sentence placement of the `Work` link in the two Selected work sections are reviewed at H2 within the requirements above.
- Whether candidate 1's site-wide preview art has landed before this Work page is implemented is a merge sequencing detail, not a spec blocker; the Work page inherits whatever shared default `BaseHead` emits.
- Spanilla public proof approval remains a separate decision outside this spec and track.

## Risks and rollback

- **Risk:** Work copy publishes an unapproved Rise claim or confidential architecture. Mitigation: constrain copy to the Requirement 4 allowlist, review at H2, and grep for the excluded items in Requirement 5 and source/output checks. Rollback: remove the affected copy or revert the Work page.
- **Risk:** Spanilla slips into copy or links because it was in `IDEAS.md:7`. Mitigation: Requirement 9 and the acceptance grep check. Rollback: remove the mention or link and rerun checks.
- **Risk:** About or Home edits disturb existing copy, contact links, or layout when adding the Work link. Mitigation: keep the diff to one link inside each Selected work section and verify rendered About and Home against pre-change outputs. Rollback: revert the two page edits.
- **Risk:** Shared header navigation drifts from the accepted Blog and About decision. Mitigation: keep `Header.astro` unchanged and verify header links on Work, About, and Home. Rollback: revert any accidental header change.
- **Risk:** The Work page shows placeholder preview art if it ships before candidate 1. Mitigation: record the dependency and confirm the Work page preview tags match Home and About at verification, then confirm they move to `/images/og-default.png` once candidate 1 lands. Rollback: no Work page change is required; coordinate merge order with candidate 1.
- **Risk:** New long-form case-study copy or links break mobile layout or keyboard focus at 375px. Mitigation: check `/work/`, `/about/`, and `/` at 375px and by keyboard tab order. Rollback: adjust markup or copy and rerun checks.
- **Risk:** `astro check` scans generated `dist/` and can run out of memory when `dist/` exists, as noted in `IDEAS.md:16`. Mitigation: run check with generated `dist/` absent, then run build. Rollback: not applicable to site code; clean generated output and rerun.
- **Rollback overall:** all changes are static Astro markup and copy with no data migration. Revert the implementation commit, delete the new Work page, and restore the About and Home Selected work sections to remove the links.
