---
title: Reduce hero and share image weight
status: active
date: 2026-12-20
---

# Reduce hero and share image weight

## Source

- Spec: `docs/specs/2026-12-20-hero-share-image-weight.md`
- Brief: `docs/briefs/2026-12-20-hero-share-image-weight.md`
- Plan challenge: round 2 at `docs/reports/challenge-artifact-plan-2026-12-20-hero-share-image-weight-round-2.report.json` returned `pass`/`proceed` with no findings after round 1 findings were fixed. Plan is `status: active`.

## Approach and decisions

Reduce weight in place, then add responsive hero delivery in two vertical slices. Slice 1 recompresses the two stable PNGs at their existing `public/images/` paths so every page's default share image and the Pulumi hero fallback get smaller immediately without touching markup or metadata. Slice 2 adds three WebP hero variants and updates `BlogPost.astro` plus one small `global.css` rule so modern browsers select a right-sized WebP source while the stable PNG remains the `<img>` fallback and preview image.

This follows the approved spec decisions:

- Keep stable same-path PNGs at 1200x630 and 1200x600 for metadata and fallback compatibility (`docs/specs/2026-12-20-hero-share-image-weight.md` Requirements 2-3, 12-14; `docs/specs/2026-12-19-canonical-domain-link-previews.md:47,50,51,53`).
- Use WebP variants at 480w, 800w, and 1200w with layout-accurate sizes and eager/high-priority fallback attributes (`Requirements 4-9, 15`). AVIF, lazy hero loading, moving the hero to `src/assets`, and build-time image services are rejected in the spec.
- Register variants by exact hero path inside `BlogPost.astro`, so only `/images/pulumi-interpolate-hero.png` renders `<picture>` and future unregistered hero paths keep the plain fallback image (`Requirement 10`).
- Preserve the existing `1020x510` fallback attributes, framed figure, single `<h1>`, and hiring CTA (`Requirements 9-11`, `docs/specs/2026-12-19-site-design-direction.md:96,164,205`).
- Leave `BaseHead.astro`, content schema, post frontmatter, config, pages, and metadata behavior untouched (`Requirement 12-13`).
- H5 was approved on 2026-12-20 and the exact superseding wording is recorded in the spec's Decisions. No current-state doc, ADR, or glossary exists to edit.

## Rejected alternatives

- **Recompress only, no responsive markup:** rejected because mobile still downloads the full-width fallback PNG and the spec requires a right-sized modern hero on mobile and desktop.
- **AVIF plus WebP:** rejected for this pass because WebP easily meets the byte budgets with three variants and broad browser support; AVIF adds files and visual checks for marginal gain on one decorative hero.
- **Use Astro's `astro:assets` pipeline by moving the hero to `src/assets`:** rejected because metadata needs the stable `/images/pulumi-interpolate-hero.png` URL, the repo already stores public preview art as static binaries, and moving or duplicating the source creates unnecessary coupling.
- **Change `BaseHead.astro` to emit new image paths, dimensions, or WebP metadata:** rejected because stable PNG metadata and unchanged head files are required; canonical preview constraints stay satisfied.
- **Lazy-load the hero:** rejected because the hero sits above the post title and visible on load; loading it lazily would risk delaying visible content.
- **Add a build-time image generator or package script:** rejected because the spec limits changes to named assets, `BlogPost.astro`, and `global.css`, and static committed outputs keep the build deterministic with no new dependency.

## Repo facts

- `apps/dierkens.dev/public/images/og-default.png` is 464,519 bytes at 1200x630 RGB PNG; `pulumi-interpolate-hero.png` is 418,367 bytes at 1200x600 RGB PNG (`wc -c`; `file`). Both are served live as `image/png` at the same stable paths (live checks 2026-12-20).
- Only `apps/dierkens.dev/src/content/blog/pulumi-interpolate.md:5` sets `hero: /images/pulumi-interpolate-hero.png`; other posts render no hero figure or image (`grep -n '^hero:' apps/dierkens.dev/src/content/blog/*.md`; `apps/dierkens.dev/src/layouts/BlogPost.astro:49-55`).
- `BlogPost.astro:37-41` passes `hero` to `BaseHead` as the preview image, and `:49-55` renders `<figure class="post-hero"><img width={1020} height={510} src={hero} alt="" /></figure>` only when `hero` is truthy.
- `BaseHead.astro:15-19,74,81` defaults `image` to `/images/og-default.png` and resolves both `og:image` and `twitter:image` with `new URL(image, Astro.site)`.
- `global.css:48-60,132-138,205-219` defines `--container-max: 1120px`, mobile gutter `1rem`, 768px gutter `1.5rem`, `.site-container` box sizing/padding, framed `.post-hero`, and `.post-hero img` full-width block scaling. The content width is 343px at 375px and 1072px at 1280px, which matches the spec `sizes` formula.
- `Main.astro:4-7` wraps page content in `main.site-main > div.site-container`; `global.css:214-219` already makes the hero image block-level, so a `.post-hero picture { display: block; }` rule is the only new frame rule needed.
- `apps/dierkens.dev/package.json:5-10` defines `check` and `build` scripts; `docs/agents/issue-tracker.md:35-55` defines the read-only and issue operations used by later stages. `package.json` has no image tooling dependency; the lockfile contains `sharp@0.33.5` via Astro tooling and system `cwebp`/Chrome exist in this environment, but the plan does not add dependencies or scripts.
- **Hero-less posts keep Markdown body images:** Spec Requirement 10 and A10 are hero-scoped. A post without `hero` renders no `figure.post-hero` and no hero `<img>`, while Markdown body images remain untouched; `/blog/success-job/` keeps its three `../../assets/...png` images (`apps/dierkens.dev/src/content/blog/success-job.md:20,24,51`) served through `/_image?...&f=webp`. Verification asserts both the absence of hero markup and the continued presence of those body images.
- `IDEAS.md:16` records that `astro check` can run out of memory when generated `dist/` exists; remove `apps/dierkens.dev/dist` before check and build after.
- Live `/blog/success-job/` already serves `src/assets` Markdown images through Astro's `/_image` WebP endpoint, but the content hero is a public metadata asset with a stable URL (`BlogPost.astro:37-55`; `pulumi-interpolate.md:5`). This track does not alter that pipeline.
- Prior active specs protect the assets and metadata behavior for their dated tracks; the spec records the approved H5 supersession wording and baseline SHA-256 hashes for all six prior specs (`docs/specs/2026-12-20-hero-share-image-weight.md` Requirement 1 and Decisions).

## Slices

### Slice 1: Recompress the stable share and hero PNGs in place

- **Value:** Every page's default share image and the Pulumi hero fallback become much smaller without changing URLs, metadata, or markup.
- **Scope:** Re-encode `apps/dierkens.dev/public/images/og-default.png` at 1200x630 PNG and `apps/dierkens.dev/public/images/pulumi-interpolate-hero.png` at 1200x600 PNG from the current approved art, meeting the 122,880-byte budget each and preserving approved copy and visible quality. Excludes WebP variant creation, `BlogPost.astro`, and CSS changes.
- **Touches:** `apps/dierkens.dev/public/images/og-default.png`; `apps/dierkens.dev/public/images/pulumi-interpolate-hero.png`.
- **Acceptance criteria:** A1 document check is satisfied during plan/verification by verbatim wording and baseline spec hashes; Slice 1 covers A2, A3, A7 (PNG portion), A13 metadata unchanged so far, A14 stable PNG HTTP 200 `image/png` and dimensions/bytes, A16 files limited to the two images.
- **Verification:** Run `wc -c` and `file` on both PNGs expecting 1200x630 and 1200x600 PNGs at or below 122,880 bytes each; decode both with available image tooling and read them at full size to inspect approved copy, gradients, and text. Run `shasum -a 256 docs/specs/2026-12-19-*.md` and confirm all six baseline hashes in the spec Requirement 1 match, and confirm the spec H5 wording equals the active brief. Run a local dev server and request `/images/og-default.png` and `/images/pulumi-interpolate-hero.png` expecting HTTP 200, `image/png`, exact content length, and unchanged page metadata for `/` and `/blog/pulumi-interpolate/`. Run `git status --porcelain --untracked-files=all` and confirm site changes are only the two PNGs while package files and other site files remain unchanged. Failure case: any size over budget, dimension change, missing copy, visible degradation, hash mismatch, or out-of-scope file stops this slice for a better encoding or H2 budget revision.
- **Docs updates:** None. Approved H5 wording is already recorded in the spec; no current-state docs exist.
- **Depends on:** None.
- **Rollback or stop:** Restore both files from `d5a1685` (`git checkout d5a1685 -- apps/dierkens.dev/public/images/og-default.png apps/dierkens.dev/public/images/pulumi-interpolate-hero.png`) if quality or compatibility fails.

### Slice 2: Serve responsive WebP hero variants with the stable PNG fallback

- **Value:** Desktop, tablet, and mobile browsers load a right-sized modern WebP hero while social previews and non-WebP fallbacks keep the stable PNG.
- **Scope:** Add `apps/dierkens.dev/public/images/pulumi-interpolate-hero-480.webp` (480x240, at most 12,288 bytes), `pulumi-interpolate-hero-800.webp` (800x400, at most 24,576 bytes), and `pulumi-interpolate-hero-1200.webp` (1200x600, at most 40,960 bytes) generated from the Slice 1 hero art; update `BlogPost.astro` to register those variants for exact hero path `/images/pulumi-interpolate-hero.png` and render `<picture>` with `<source type="image/webp">` and the eager/high-priority PNG fallback; add `.post-hero picture { display: block; }` in `global.css`. Excludes metadata changes, content/schema changes, other posts, and AVIF.
- **Touches:** `apps/dierkens.dev/public/images/pulumi-interpolate-hero-480.webp`, `apps/dierkens.dev/public/images/pulumi-interpolate-hero-800.webp`, `apps/dierkens.dev/public/images/pulumi-interpolate-hero-1200.webp`; `apps/dierkens.dev/src/layouts/BlogPost.astro`; `apps/dierkens.dev/src/styles/global.css`.
- **Acceptance criteria:** A1, A4, A5, A6, A7 WebP and full rendered review, A8, A9, A10, A11, A12, A13, A14, A15, A16, A17, A18.
- **Verification:** Confirm the spec's H5-approved superseding wording matches the active brief exactly and run `shasum -a 256 docs/specs/2026-12-19-*.md` against all six baseline hashes in the spec Requirement 1. Confirm each WebP file's dimensions and bytes with available decode/file tooling and inspect all three outputs at full size. Check rendered `/blog/pulumi-interpolate/` HTML for one `<figure class="post-hero">`, `<picture>`, one `<source type="image/webp">` with exact 480w/800w/1200w srcset order and exact sizes string, and fallback `<img>` attributes `src="/images/pulumi-interpolate-hero.png"`, `width="1020"`, `height="510"`, `alt=""`, `loading="eager"`, `fetchpriority="high"`, no `loading="lazy"`. Confirm other posts render no `figure.post-hero` and no hero `<img>`, and specifically assert `/blog/success-job/` still renders its three Markdown body images through `/_image?...&f=webp`. Exercise the unregistered-hero fallback with a temporary uncommitted dev content fixture that sets `hero` to an unregistered path, fetch its dev preview route and assert the figure contains a plain `<img>` with that `src`, no `<picture>`, no `<source>`, and no `srcset` or nonexistent variant reference, then delete the fixture and confirm no content diff remains. Run `rm -rf apps/dierkens.dev/dist && pnpm --filter @dierkens.dev/dierkens.dev check && pnpm --filter @dierkens.dev/dierkens.dev build`; confirm all five image files under `dist/images/`. Start a local server or built worker and check HTTP 200 content types/lengths/dimensions for all five images. Compare rendered metadata for `/`, `/work/`, `/about/`, `/blog/`, `/blog/success-job/`, `/blog/pokedojo-card-search/`, `/blog/unix-principles-for-ai-agents/`, and `/blog/pulumi-interpolate/` against a pre-change baseline from `d5a1685` for title, description, canonical, author, `og:site_name`, `og:type`, Person JSON-LD, `og:image`, and `twitter:image`. Run headless browser checks at 1280x900 DPR 1, 375x812 DPR 1, and 375x812 DPR 2: assert `currentSrc` is `pulumi-interpolate-hero-1200.webp`, `-480.webp`, and `-800.webp` respectively; only that WebP response loads, with no fallback PNG request, no 404, no console error; assert computed `picture` display is `block`, `.post-hero` retains border, border radius, background, and overflow clipping, `.post-hero img` computes to block display, full content width, auto height, and 2:1 ratio, page `scrollWidth` does not exceed viewport, and title/hiring CTA text is unchanged; capture and inspect desktop/mobile screenshots. Confirm prior spec hashes with `shasum -a 256` against Requirement 1 baselines and that `git diff d5a1685 -- apps/dierkens.dev/src/components/BaseHead.astro apps/dierkens.dev/src/content/config.ts apps/dierkens.dev/src/content/blog/pulumi-interpolate.md apps/dierkens.dev/astro.config.mjs apps/dierkens.dev/src/pages/ apps/dierkens.dev/package.json pnpm-lock.yaml` is empty. Run `git status --porcelain --untracked-files=all` and confirm site changes are limited to the five named images, `BlogPost.astro`, `global.css`, optional verification/test files, and lifecycle docs, with no package script or dependency changes. Failure cases: any budget/dimension miss, wrong `currentSrc`, extra variant or PNG request, 404, missing fallback branch behavior, metadata drift, horizontal overflow, computed-style regression, out-of-scope file, or visible hero degradation stops the slice for fix or rollback.
- **Docs updates:** None. Spec and lifecycle reports only.
- **Depends on:** Slice 1: Recompress the stable share and hero PNGs in place (for the final compressed fallback PNG and shared art source).
- **Rollback or stop:** Revert `BlogPost.astro` and the `.post-hero picture` rule in `global.css`, delete the three WebP files, and keep Slice 1 PNGs if only responsive markup fails; if the whole change fails, restore both PNGs from `d5a1685`. Stop if browser or image tooling is unavailable and record the check as not run instead of claiming pass.

## Risks and stop points

- **Visual quality risk:** Palette PNG encoding or WebP compression could introduce text halos, gradient banding over copy, or color shifts. Stop if full-size or rendered desktop/mobile review shows visible degradation; adjust encoding within the same formats and stable paths or return to H2 for a budget change.
- **Metadata and preview risk:** Stable metadata paths and PNG compatibility are externally cached and constrained by prior specs. Stop if `BaseHead.astro`, content, or rendered metadata diffs are not empty or if local metadata URLs do not resolve to 200 `image/png`.
- **Browser selection risk:** The `sizes` formula must select 1200w at 1280px DPR 1, 480w at 375px DPR 1, and 800w at 375px DPR 2 with only the selected resource requested. Stop if headless Chrome is unavailable and record checks as not run; do not claim pass without browser evidence.
- **Shared-file conflict risk:** Candidates 1, 2, and 4 touch `BaseHead.astro`, `BlogPost.astro`, and `global.css`. Keep edits in this track minimal and confined to the approved files; after any sequential rebase rerun check, build, metadata parity, and browser checks. Stop if another track's changes conflict with the hero markup or CSS rule in a way that changes scope.
- **Spec wording clarification risk:** Spec A10's phrase "no `<img>` element" is hero-scoped, matching Requirement 10 and the non-goal against post body image changes. The plan explicitly verifies absence of hero markup while asserting `/blog/success-job/` body images remain, preventing an over-broad implementation check from deleting approved Markdown images.
- **Verification environment risk:** The isolated worktree may need dependencies installed to run pnpm check/build and browser tooling. Use local workspace tooling without adding dependencies or scripts; if a required check cannot run, record it as not run and stop for verification rather than weakening acceptance.
- **No analytics:** Field LCP and social crawler caching are unverified; pre-merge evidence is byte budgets, rendered markup, HTTP responses, and browser selection.

## Out of scope

- Any change to `BaseHead.astro`, metadata tags, `og:type`, Person JSON-LD, canonical URLs, RSS, sitemap, page copy, content schema, post frontmatter, `astro.config.mjs`, or pages.
- New art, copy edits, crops, dark-mode image variants, hero art for other posts, post body images, AVIF, PNG srcset, lazy hero loading, JavaScript lazy-loaders, build-time image services, package scripts, dependencies, or Cloudflare dashboard/deployment settings.
- Analytics, Search Console, Lighthouse setup, placeholder cleanup, skip link, 404 page, dark theme, post metadata, other parallel candidate work, or edits to prior dated docs and tracker state.
