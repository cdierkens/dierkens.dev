# Ticket drafts: Reduce hero and share image weight

Source spec: `docs/specs/2026-12-20-hero-share-image-weight.md` (`status: active` after H2 approval on 2026-12-20 and spec challenge round 2 pass)
Source plan: `docs/plans/2026-12-20-hero-share-image-weight.md` (`status: active`, plan challenge round 2 pass)
Stable artifact key: `2026-12-20-hero-share-image-weight`
Status: approved at H3 and created as `cdierkens/dierkens.dev#50` and `cdierkens/dierkens.dev#51`. Draft text preserved below for traceability.

Dependency order: ticket 1 has no blockers. Ticket 2 is blocked by `cdierkens/dierkens.dev#50`.

## 1. Feature Request: Recompress the default share PNG and Pulumi hero PNG in place

**Spec and plan:** `docs/specs/2026-12-20-hero-share-image-weight.md`; `docs/plans/2026-12-20-hero-share-image-weight.md` (Slice 1: Recompress the stable share and hero PNGs in place)

**What to build:** Every page's default share image and the Pulumi post hero fallback keep their stable PNG URLs, dimensions, approved copy, and artwork while dropping sharply in byte weight. The 1200x630 default share PNG and 1200x600 Pulumi hero PNG are recompressed in place to at most 120 KiB each, from 454 KiB and 409 KiB, without changing metadata or markup.

**Blocked by:** None.

### Summary

The two stable preview PNGs lose most of their weight at the same paths and dimensions. Social previews, non-hero pages, and the future hero fallback all benefit immediately while metadata and preview compatibility stay unchanged.

### Problem Statement

The Pulumi hero PNG is 409 KiB at 1200x600 and the default share PNG is 454 KiB at 1200x630. Every page that inherits the default preview fetches the large PNG, and Pulumi post readers fetch a full-width PNG hero. Existing art and approved copy need to stay intact, and prior preview decisions require stable PNG paths, dimensions, and compatible responses.

### Proposed Solution

Re-encode the existing approved art in place at the same public paths and dimensions. Keep the files as PNG with the same approved wording and visual composition, meeting the 120 KiB budget each. Do not alter metadata, content, pages, config, or markup in this slice.

### Use Cases

- **Shared-link recipient or social crawler:** fetches the default share PNG at the same stable URL with much less weight and unchanged preview copy.
- **Pulumi post reader on a browser without WebP support or before fallback markup lands:** still receives a valid 1200x600 PNG hero at the stable path, now much smaller.
- **Maintainer reviewing preview compatibility:** confirms stable paths, dimensions, content types, and metadata values are unchanged.

### Additional Context

Satisfies spec Requirements 1-3, 7 (PNG visual review), 12-14, and 16 for this asset-only slice, and the PNG portions of acceptance criteria A1, A2, A3, A7, A12 (no metadata file changes yet), A13, A14, and A16. The H5-approved supersession wording is already recorded in the spec and must match the active brief. Prior dated specs stay unchanged and their baseline hashes must still match the six hashes recorded in spec Requirement 1.

### Acceptance Criteria

- [ ] The spec H5-approved superseding wording matches the active brief verbatim, and all six prior dated specs match their recorded SHA-256 baseline hashes.
- [ ] `/images/og-default.png` remains a 1200x630 PNG at the same path, preserves approved copy and artwork, and is at most 122,880 bytes.
- [ ] `/images/pulumi-interpolate-hero.png` remains a 1200x600 PNG at the same path, preserves approved copy and artwork, and is at most 122,880 bytes.
- [ ] Full-size visual review of both recompressed PNGs confirms legible approved wording and no visible blur, halo, clipping, gradient banding over text, or color shift that obscures copy or changes approved art.
- [ ] Both stable image URLs return HTTP 200 with `image/png`, content length matching file bytes, and decoded dimensions 1200x630 and 1200x600.
- [ ] Page metadata stays unchanged: non-hero pages keep the default absolute preview URL and the Pulumi post keeps the absolute hero PNG URL.
- [ ] Site changes in this slice are limited to the two named PNG assets; package files, lockfile, metadata files, content, pages, config, and other site files are unchanged.

### Verification

- Run `wc -c` and `file` on both PNGs and expect 1200x630 and 1200x600 PNGs at or below 122,880 bytes each.
- Decode both images and inspect them at full size for approved copy and visible quality.
- Run `shasum -a 256` on the six prior specs and compare each result with the baseline hashes in spec Requirement 1; confirm the spec H5 wording equals the active brief.
- Start a local dev server and fetch `/images/og-default.png` and `/images/pulumi-interpolate-hero.png`; expect HTTP 200, `image/png`, exact content length, and unchanged metadata on `/` and `/blog/pulumi-interpolate/`.
- Run `git status --porcelain --untracked-files=all` and confirm site changes are only the two PNGs, with package files and lockfile unchanged.
- Failure case: any over-budget or wrong-dimension file, missing or degraded copy, hash mismatch, metadata drift, or out-of-scope file stops the slice.

### Out of Scope

WebP variants, responsive picture markup, styling changes, metadata changes, content or schema changes, new art or copy edits, build-time image generators, package scripts, dependencies, and Cloudflare settings.

### Potential Challenges

Palette or compressed PNG encoding can introduce text halos or gradient banding. Choose encoding that meets the budget without visible degradation, and stop for an H2 budget revision if quality cannot be preserved. Social preview caches may keep old bytes after deployment even when paths and dimensions stay stable.

---

**Priority**: Low
**Estimated Impact**: Moderate
**Related Issues**: None.

## 2. Feature Request: Serve responsive WebP Pulumi hero variants with the PNG fallback

**Spec and plan:** `docs/specs/2026-12-20-hero-share-image-weight.md`; `docs/plans/2026-12-20-hero-share-image-weight.md` (Slice 2: Serve responsive WebP hero variants with the stable PNG fallback)

**What to build:** Modern browsers on desktop, tablet, and mobile load a right-sized WebP Pulumi hero variant while the stable PNG stays the root-relative image fallback and social preview. The post hero keeps its framed layout, single title, and hiring CTA, and no other post or metadata behavior changes.

**Blocked by:** cdierkens/dierkens.dev#50.

### Summary

The Pulumi post hero gains 480w, 800w, and 1200w WebP variants and a responsive `<picture>` source with layout-accurate sizes. Desktop loads the 1200w variant, mobile DPR 1 loads 480w, and mobile DPR 2 loads 800w, with the compressed PNG available as the fallback and preview image.

### Problem Statement

The Pulumi post renders a plain `<img>` at the full selected PNG URL with no `srcset`, modern format, or loading hint. Every viewport downloads the same full-width PNG even when the post container is only about 343px wide on a 375px phone. Readers need a faster right-sized hero without changing stable preview URLs, metadata, frame layout, or other posts.

### Proposed Solution

Generate three WebP variants from the approved hero art at 480x240, 800x400, and 1200x600 within 12, 24, and 40 KiB budgets. Register them only for the exact Pulumi hero path in the post layout and render a `<picture>` with one WebP source listing the 480w, 800w, and 1200w candidates and the approved sizes formula, plus the stable PNG fallback as an eager, high-priority image with empty alt text and preserved width and height attributes. Add only the minimal picture block display rule so the framed figure, single heading, and hiring CTA stay unchanged. Leave metadata, content, pages, config, and other posts untouched.

### Use Cases

- **Mobile reader at 375px DPR 1:** loads the 480w WebP variant with no desktop PNG download and no horizontal overflow.
- **High-density mobile reader at 375px DPR 2:** loads the 800w WebP variant with legible text and no fallback PNG request.
- **Desktop reader at 1280px DPR 1:** loads the 1200w WebP variant in a 2:1 framed hero with unchanged title and hiring CTA.
- **Future unregistered hero or non-hero post:** hero-less posts keep no hero markup and existing body images, while an unregistered hero path renders the plain fallback image without requesting missing variants.

### Additional Context

Satisfies spec Requirements 1, 4-18 and acceptance criteria A1, A4-A18. It depends on Slice 1's compressed stable PNG fallback. Prior dated specs stay untouched, metadata and page/config/content behavior stays unchanged, and no new dependency, package script, or build-time image service is added.

### Acceptance Criteria

- [ ] `/images/pulumi-interpolate-hero-480.webp` is 480x240 WebP, at most 12,288 bytes; `/images/pulumi-interpolate-hero-800.webp` is 800x400 WebP, at most 24,576 bytes; `/images/pulumi-interpolate-hero-1200.webp` is 1200x600 WebP, at most 40,960 bytes; all preserve the approved artwork without cropping.
- [ ] Visual review of both PNGs and all three WebP variants at full size plus rendered desktop and mobile screenshots shows legible approved wording and no visible blur, halo, clipping, gradient banding over text, or color shift obscuring copy.
- [ ] Rendered `/blog/pulumi-interpolate/` contains one framed post hero figure, a `<picture>`, and one WebP `<source>` with exact 480w, 800w, and 1200w srcset order and the exact sizes formula from spec Requirement 8.
- [ ] The fallback `<img>` has `src="/images/pulumi-interpolate-hero.png"`, `width="1020"`, `height="510"`, `alt=""`, `loading="eager"`, and `fetchpriority="high"`, with no `loading="lazy"`.
- [ ] Only the exact Pulumi hero path is registered for variants; other posts render no hero figure or hero image and keep their existing Markdown body images, including all three body images on `/blog/success-job/`; an unregistered hero path renders the plain fallback with no picture, source, srcset, or missing variant reference.
- [ ] Computed styles show the picture is block-level, the post hero frame keeps its border, radius, background, and clipping, and the hero image is block-level, full-width, auto-height, and 2:1 with no inline gap.
- [ ] Head metadata for `/`, `/work/`, `/about/`, `/blog/`, `/blog/success-job/`, `/blog/pokedojo-card-search/`, `/blog/unix-principles-for-ai-agents/`, and `/blog/pulumi-interpolate/` matches the pre-change baseline, with default pages on `https://dierkens.dev/images/og-default.png` and Pulumi on `https://dierkens.dev/images/pulumi-interpolate-hero.png` for both `og:image` and `twitter:image`.
- [ ] Local requests for both stable PNGs and all three WebP variants return HTTP 200 with correct content type, exact file byte length, and decoded dimensions; metadata image URLs resolve to real HTTP 200 image responses.
- [ ] Browser checks at 1280x900 DPR 1, 375x812 DPR 1, and 375x812 DPR 2 select `currentSrc` ending in `pulumi-interpolate-hero-1200.webp`, `-480.webp`, and `-800.webp`; only the selected WebP response loads, with no fallback PNG request, no 404, and no console error; hero ratio is 2:1 in frame, page has no horizontal overflow, and title and hiring CTA are unchanged.
- [ ] Removing generated `dist/` then running package check and build passes, and the build contains all five image files.
- [ ] Spec H5 wording matches the active brief, six prior spec SHA-256 hashes match baseline, metadata/config/page/content/package files and lockfile are unchanged, and site changes are limited to the three WebP assets, post hero layout, minimal hero CSS, optional verification files, and lifecycle docs.
- [ ] A pre-merge verification record captures asset metadata and byte sizes, rendered markup and metadata parity, prior-spec baseline hash equality, local HTTP responses, browser-selected variants at all three viewport and DPR cases, network requests, overflow and console results, screenshot review, and visual quality findings for both PNGs and all three WebP variants (spec A18).

### Verification

- Confirm spec wording equality and six prior-spec baseline hashes.
- Decode each WebP file, confirm dimensions and bytes, and inspect all three at full size visually.
- Fetch rendered `/blog/pulumi-interpolate/` and assert the exact figure, picture, source srcset, sizes, and fallback img attributes; assert other posts have no hero figure or hero image and `/blog/success-job/` keeps its three `/_image?...&f=webp` body images.
- Create a temporary uncommitted dev content fixture with an unregistered hero path, fetch its dev preview route, assert plain fallback image with no picture/source/srcset or missing variant references, delete the fixture, and confirm no content diff remains.
- Run `rm -rf apps/dierkens.dev/dist && pnpm --filter @dierkens.dev/dierkens.dev check && pnpm --filter @dierkens.dev/dierkens.dev build`; confirm exit 0 and all five images under `dist/images/`.
- Start local server or built worker and check HTTP 200 content types, byte lengths, dimensions, and metadata image URL responses for all five assets.
- Compare rendered metadata for the eight named routes against a pre-change baseline from `d5a1685`.
- Run headless browser checks at 1280x900 DPR 1, 375x812 DPR 1, and 375x812 DPR 2 for `currentSrc`, network requests, no 404/console errors, computed picture/figure/img styles, 2:1 ratio, `scrollWidth`, title and CTA, plus captured screenshots for review.
- Confirm `git diff d5a1685` is empty for metadata file, content config, Pulumi frontmatter, site config, pages, package files, and lockfile; run `git status --porcelain --untracked-files=all` to confirm allowed file scope.
- Write the pre-merge verification record with the evidence above, including the A18 asset, metadata, HTTP, browser, overflow, console, screenshot, and visual quality results.
- Failure cases: any byte or dimension miss, wrong variant selection, extra variant or PNG request, missing fallback behavior, metadata drift, overflow, computed-style regression, out-of-scope file, or visible degradation stops the slice.

### Out of Scope

Metadata changes, content or schema changes, page copy edits, new art or crops, hero art for other posts, post body image changes, AVIF, PNG srcset, lazy hero loading, build-time image services, package scripts, dependencies, Cloudflare settings, and other parallel candidate work.

### Potential Challenges

Responsive selection depends on the exact `sizes` formula matching the container and gutters; verify all three browser cases. Encoding quality must stay legible at mobile scales. Picture wrapping must not add an inline gap or overflow at 375px. Shared files with parallel tracks need sequential rebases and rerun checks after rebase.

---

**Priority**: Low
**Estimated Impact**: Moderate
**Related Issues**: Blocked by cdierkens/dierkens.dev#50 (Feature Request: Recompress the default share PNG and Pulumi hero PNG in place).
