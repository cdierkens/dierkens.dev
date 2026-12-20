---
title: Reduce hero and share image weight
status: active
date: 2026-12-20
---

# Reduce hero and share image weight

## Source change

- Merged PR: `cdierkens/dierkens.dev#59` at https://github.com/cdierkens/dierkens.dev/pull/59, state `MERGED` at `2026-12-20T15:59:42Z`, merge commit `a9efa55a7f46abc1076870717b67d5e5b8f7e99e`, PR `headRefOid` `1a6e7179dc63f23f278360a7467d9da328755ecf`, branch `candidate-5-image-weight` based on `5a8390d`. `git merge-base --is-ancestor a9efa55a7f46abc1076870717b67d5e5b8f7e99e origin/main` succeeds.
- Closed issues: `cdierkens/dierkens.dev#50` (Recompress the default share PNG and Pulumi hero PNG in place) and `cdierkens/dierkens.dev#51` (Serve responsive WebP Pulumi hero variants with the PNG fallback), both `CLOSED` at `2026-12-20T15:59:43Z`.
- Integration report: `docs/reports/integrate-change-59.report.json` outcome `pass`, recommendation `proceed`, with `merge` and `post-state` checks pass. Verification: `docs/reports/verify-change-candidate-5-image-weight.report.json` outcome `pass`, 18/18 criteria pass, `head-match` `1a6e7179dc63f23f278360a7467d9da328755ecf`. Review: `docs/reports/review-change-candidate-5-image-weight-round-2.report.json` outcome `pass`, recommendation `proceed`, no findings, `head-match` `1a6e7179dc63f23f278360a7467d9da328755ecf`. Cloudflare Pages check `SUCCESS` at `2026-12-20T15:59:23Z`.
- Source artifacts are on merged main at squash commit `a9efa55`. Branch commits `1026c0e`, `c26fa4f`, and `1a6e717` were squash-merged into `a9efa55` and are not themselves ancestors of `origin/main`: `docs/discoveries/2026-12-20-post-discovery-and-theme-polish.md`, `docs/briefs/2026-12-20-hero-share-image-weight.md`, `docs/specs/2026-12-20-hero-share-image-weight.md`, `docs/plans/2026-12-20-hero-share-image-weight.md`, `docs/tickets/2026-12-20-hero-share-image-weight.md`.

## Verified facts

- Stable PNGs remain at their original paths and dimensions with much smaller bytes: `apps/dierkens.dev/public/images/og-default.png` is 1200x630 PNG at 90,277 bytes (down from 464,519), and `apps/dierkens.dev/public/images/pulumi-interpolate-hero.png` is 1200x600 PNG at 101,573 bytes (down from 418,367). Verified against merged main blobs `git cat-file -s origin/main:<path>` and spec Requirements 2-3 (`docs/specs/2026-12-20-hero-share-image-weight.md:37-38`).
- Three responsive WebP hero variants exist on merged main: `apps/dierkens.dev/public/images/pulumi-interpolate-hero-480.webp` 9,910 bytes at 480x240; `pulumi-interpolate-hero-800.webp` 18,830 bytes at 800x400; `pulumi-interpolate-hero-1200.webp` 31,190 bytes at 1200x600. Verified via `git cat-file -s origin/main:<path>`, implementation report `docs/reports/implement-ticket-51.report.json`, and spec Requirements 4-6 (`:39-41`).
- `apps/dierkens.dev/src/layouts/BlogPost.astro:33-51` registers the three WebP variants only for exact hero path `/images/pulumi-interpolate-hero.png` with sizes `(min-width: 1120px) 1072px, (min-width: 768px) calc(100vw - 3rem), calc(100vw - 2rem)`. Lines `:69-92` render `<figure class="post-hero">` with `<picture>`, one `<source type="image/webp">`, and fallback `<img>` attributes `width="1020" height="510" src="/images/pulumi-interpolate-hero.png" alt="" loading="eager" fetchpriority="high"`, or the existing plain `<img>` for unregistered hero paths.
- `apps/dierkens.dev/src/styles/global.css:227-245` on current `origin/main` keeps the framed `.post-hero` rules and adds only `.post-hero picture { display: block; }`; existing `.post-hero img` block scaling remains. At merged commit `a9efa55` the same rules were lines 205-223 before later PR #60 skip-link CSS shifted them.
- Rendered metadata is unchanged across `/`, `/work/`, `/about/`, `/blog/`, `/blog/success-job/`, `/blog/pokedojo-card-search/`, `/blog/unix-principles-for-ai-agents/`, and `/blog/pulumi-interpolate/`: titles, descriptions, canonical URLs, author metadata, `og:site_name`, `og:type`, Person JSON-LD, `og:image`, and `twitter:image` matched the pre-change baseline. Non-hero pages keep `https://dierkens.dev/images/og-default.png`; the Pulumi post keeps `https://dierkens.dev/images/pulumi-interpolate-hero.png`. Verified in `docs/reports/verify-change-candidate-5-image-weight.report.json` and review round 2.
- Browser checks at desktop 1280x900 DPR 1, mobile 375x812 DPR 1, and mobile 375x812 DPR 2 selected `pulumi-interpolate-hero-1200.webp`, `pulumi-interpolate-hero-480.webp`, and `pulumi-interpolate-hero-800.webp` respectively; only the selected WebP was requested, with no fallback PNG request, no 404/console error, 2:1 rendered ratio, no horizontal overflow, and unchanged title and hiring CTA. Verified in verify-change and review round 2 reports; sources `docs/specs/2026-12-20-hero-share-image-weight.md:50` and `docs/reports/verify-change-candidate-5-image-weight.report.json`.
- PR #59's own merged diff (`git diff --name-only a9efa55^1 a9efa55`) touches only the five public images, `BlogPost.astro`, `global.css`, and lifecycle docs; it leaves `BaseHead.astro`, `src/content/config.ts`, `src/content/blog/pulumi-interpolate.md`, `astro.config.mjs`, pages, sitemap files, package files, and lockfile untouched and adds no dependency, package script, or build-time image service, matching spec Requirements 12 and 16-17 (`:47,51-52`). Broader merged main contains other PRs (#57, #58, and `5a8390d`) that changed BaseHead/config/sitemap/package files; those changes are not part of PR #59. Fresh check and build passed at reviewed head per `docs/reports/verify-change-candidate-5-image-weight.report.json`.

## Current-state updates

None. No current-state architecture doc, ADR, glossary, or `evals/` exists in this repo; `docs/agents/issue-tracker.md`, dated lifecycle records, and `IDEAS.md` working backlog are not current-state docs changed by this feature. `apps/dierkens.dev/README.md` remains the generic Astro starter text and makes no claim contradicted by this change. No existing doc was edited.

## Eval updates

None. No `evals/` directory or scenario files exist in this checkout.

## Durable changes (H5)

None pending. The durable supersession was approved at H5 on 2026-12-20 during the document stage after fresh brief challenge round 2 passed, and its exact wording is already recorded in `docs/specs/2026-12-20-hero-share-image-weight.md:90`. No ADR, architecture rule doc, or glossary exists in the repo to create or edit. No silent durable change is applied by this knowledge record. Fresh knowledge challenge round 3 passed on 2026-12-20 with no findings, so this record is `active`.

## Supersession

For this image-weight track only, `docs/specs/2026-12-20-hero-share-image-weight.md:90` supersedes the prior dated track-scoped asset-immutability clauses in `docs/specs/2026-12-19-site-design-direction.md:96,113,164,178,191,208` and the per-track changed-file allowlist in `docs/specs/2026-12-19-canonical-domain-link-previews.md:56,74`. The canonical preview spec's stable paths, dimensions, copy, preview-tag, and PNG-response requirements remain satisfied. No ADR exists to supersede or mark status on, prior dated spec bodies remain unmodified, and all six prior spec SHA-256 hashes match spec Requirement 1 (`:36`).

## Left out and unverified

- Post-deploy live production headers, Cloudflare deployment refresh, and external social preview caches or platform previews after merge were not verified beyond the green PR Cloudflare Pages check; validate live asset responses and preview debuggers after deploy.
- No analytics or field performance data exists; success evidence is byte budgets, markup, local HTTP responses, metadata parity, and browser selection rather than measured LCP.
- Local main was not edited per the user's worktree instruction; the knowledge record and reports live in the isolated worktree checkout and were not pushed or merged. The remote branch was deleted after merge and the local branch delete was skipped because it is checked out here.
- `IDEAS.md` still contains stale working-backlog lines (including preview art at `:9` and placeholder images at `:18`) from earlier tracks; it is not a current-state doc and was not edited.
- No ADR, glossary, or evals existed to update; none was created.
