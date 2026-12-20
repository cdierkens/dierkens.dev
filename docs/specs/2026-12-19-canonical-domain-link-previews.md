---
title: Fix canonical domain and link previews
status: active
date: 2026-12-19
---

# Fix canonical domain and link previews

## Problem

Main is now at commit `7913958` ("Lead with full name in home metadata and add Person schema (#14)"). That commit already corrected the canonical host and added structured identity metadata:

- `apps/dierkens.dev/astro.config.mjs:16` sets `site: "https://dierkens.dev"`, and no `example.com` or `www` host remains in the config.
- `BaseHead.astro:13,54` builds canonical links from `Astro.site` plus the request pathname and emits them on `https://dierkens.dev`.
- `BaseHead.astro` imports `SITE_AUTHOR` from `consts.ts:5`, emits `<meta name="author">` at line 60, emits `og:site_name` at line 71, and renders Person JSON-LD at lines 21-44 and 62-66 naming Christopher Dierkens, Staff Software Engineer at Rise, with the site URL and public profile links.
- `index.astro` and `about.astro` use the full name in page titles and Home heading copy.

Fresh live checks during this spec update confirm the repository and production agree on the host. `https://dierkens.dev/`, `/about/`, `/blog/`, and `/blog/pulumi-interpolate/` return canonical URLs on `https://dierkens.dev`; live `sitemap-index.xml` points to `https://dierkens.dev/sitemap-0.xml`; live `sitemap-0.xml` URLs use `https://dierkens.dev`; live `rss.xml` channel and item links and guids use `https://dierkens.dev`; and live pages include the author meta, `og:site_name`, and Person JSON-LD matching `7913958`. The host fix is already in place and must not regress.

The remaining defect is starter preview art. `BaseHead.astro:18` still defaults the preview image to `/placeholder-link-preview.png`. Home (`src/pages/index.astro`), blog index (`src/pages/blog/index.astro:23`), About (`src/pages/about.astro`), and posts without a hero inherit that default for `og:image` and `twitter:image`. The Pulumi post still sets `hero: /blog-placeholder-3.jpg` (`src/content/blog/pulumi-interpolate.md:5`), so its visible hero (`BlogPost.astro:48-50`) and both preview tags use that starter image. Both assets are 960x480 starter placeholders in `public/`. Fresh live checks still show `/placeholder-link-preview.png` on Home, About, and blog index, and `/blog-placeholder-3.jpg` on the Pulumi post.

Anyone who shares or receives a `dierkens.dev` link sees this: hiring managers, referrers, recruiters, and peers. Search engines and feed readers still need the host and metadata behavior from `7913958` to stay correct, and Pulumi readers see the placeholder hero. The repo has no analytics or conversion data, so impact is inferred from public output rather than measured.

## Goals and success signals

- Canonical links, sitemap URLs, and RSS links and guids stay on `https://dierkens.dev` after this change.
- Home, About, blog index, and posts without a hero share one real branded preview image instead of a starter placeholder.
- The Pulumi post shows and shares its own real hero image instead of `/blog-placeholder-3.jpg`.
- The `#14` metadata and Person JSON-LD stay intact on every page.
- No generated head metadata, sitemap, RSS link, or image reference points at `example.com`, `/placeholder-link-preview.png`, or `/blog-placeholder-3.jpg`.
- The site type check and production build pass, and pre-merge verification records fresh local output evidence. Post-deploy live confirmation is tracked separately after merge.

## Users and use cases

- **Primary:** a hiring manager, recruiter, referrer, or peer who receives a shared `dierkens.dev` link in chat, email, a feed reader, or a social preview and sees the live-host attribution and real preview art.
- **Secondary:** Chris sharing Home, About, blog posts, or the feed without starter placeholder images.
- **Search engines and feed readers:** consumers reading canonical links, `sitemap-index.xml`, `sitemap-0.xml`, and `rss.xml` that must stay on the production host.
- **Current workaround:** none. The host and identity metadata already work on `main` and in production; only the preview art and Pulumi hero remain placeholder assets.

## Requirements

1. `apps/dierkens.dev/astro.config.mjs` keeps `site` set to `https://dierkens.dev` and contains no `example.com` or `www.dierkens.dev` site host.
2. Every HTML page rendered through `BaseHead.astro` emits a `<link rel="canonical">` whose origin is `https://dierkens.dev` and whose path matches the requested pathname with query strings stripped.
3. The generated sitemap index points to `https://dierkens.dev/sitemap-0.xml`, and every `<loc>` in the generated sitemap uses the `https://dierkens.dev` origin.
4. The generated RSS feed uses `https://dierkens.dev` for the channel `<link>` and for every item `<link>` and `<guid>`, without changing the feed's item set, draft inclusion, ordering, or item metadata.
5. Every page rendered through `BaseHead.astro` preserves the `#14` identity metadata: `<meta name="author">` and `og:site_name` equal `SITE_AUTHOR` (`Christopher Dierkens`), and the inline Person JSON-LD keeps its `@context`, `@type`, `name`, `alternateName`, `url`, `jobTitle`, `worksFor`, `address`, and `sameAs` values from `BaseHead.astro:21-44`.
6. A real site-wide default preview image exists at `apps/dierkens.dev/public/images/og-default.png` as a 1200x630 PNG whose copy uses the approved name and role wording from `src/consts.ts` and `src/pages/index.astro`, contains no starter or placeholder text, and uses no em dashes.
7. `BaseHead.astro` defaults `image` to `/images/og-default.png` instead of `/placeholder-link-preview.png`.
8. Home, About, blog index, and blog posts without a hero emit `https://dierkens.dev/images/og-default.png` for both `og:image` and `twitter:image`, while an explicit `image` prop or post `hero` still overrides the default.
9. A real Pulumi hero and preview image exists at `apps/dierkens.dev/public/images/pulumi-interpolate-hero.png` as a 1200x600 PNG whose copy uses the approved name and role wording, contains no starter or placeholder text, and uses no em dashes.
10. `apps/dierkens.dev/src/content/blog/pulumi-interpolate.md` sets `hero` to `/images/pulumi-interpolate-hero.png`, so the post's visible hero `<img src>` is root-relative `/images/pulumi-interpolate-hero.png` while its `og:image` and `twitter:image` are absolute `https://dierkens.dev/images/pulumi-interpolate-hero.png`.
11. Built and rendered page output for Home, About, blog index, the Pulumi post, and other published posts contains no head metadata, RSS, sitemap, or image/hero reference to `/placeholder-link-preview.png` or `/blog-placeholder-3.jpg`, and no metadata reference to `example.com`.
12. Fresh built or preview requests for `/images/og-default.png` and `/images/pulumi-interpolate-hero.png` return HTTP 200 with image content types.
13. `pnpm --filter @dierkens.dev/dierkens.dev check`, run with generated `dist/` absent, and `pnpm --filter @dierkens.dev/dierkens.dev build` both pass.
14. Pre-merge verification records fresh local evidence for canonical links, sitemap output, RSS host, `#14` author and site-name metadata, Person JSON-LD, default preview tags, the Pulumi root-relative hero `src` and absolute preview tags, placeholder absence, and asset responses. Post-deploy live confirmation is recorded separately in a rollout or follow-up record after merge, outside pre-merge acceptance.
15. Implementation changes stay limited to `BaseHead.astro`, new files under `public/images/`, `pulumi-interpolate.md` frontmatter, and related test or verification files; `astro.config.mjs` `site`, `src/consts.ts`, `index.astro` and `about.astro` metadata changes from `#14`, Person JSON-LD behavior, RSS logic, unrelated page presentation, and `og:type` stay unchanged.

## Acceptance criteria

- [ ] `apps/dierkens.dev/astro.config.mjs` still sets `site: "https://dierkens.dev"`, and the same file contains no `example.com` or `www.dierkens.dev` host.
- [ ] Fresh local responses for `/`, `/about/`, `/blog/`, and `/blog/pulumi-interpolate/` emit canonical URLs `https://dierkens.dev/`, `https://dierkens.dev/about/`, `https://dierkens.dev/blog/`, and `https://dierkens.dev/blog/pulumi-interpolate/`; a request with a query string such as `/?utm_source=test` emits canonical `https://dierkens.dev/`.
- [ ] The fresh build's `dist/sitemap-index.xml` points to `https://dierkens.dev/sitemap-0.xml`, and every `<loc>` in `dist/sitemap-0.xml` starts with `https://dierkens.dev/`; neither file contains `example.com`.
- [ ] A fresh `/rss.xml` response has channel `<link>` `https://dierkens.dev/`, every item `<link>` and `<guid>` on the `https://dierkens.dev` origin, and no `example.com`; the item set, order, and draft inclusion match the pre-change feed.
- [ ] Fresh local responses for `/`, `/about/`, `/blog/`, and `/blog/pulumi-interpolate/` each include `<meta name="author" content="Christopher Dierkens">`, `og:site_name` `Christopher Dierkens`, and a parseable Person JSON-LD script whose fields and values match `BaseHead.astro:21-44`, including `url` `https://dierkens.dev/`, `jobTitle` `Staff Software Engineer`, `worksFor` Rise, address `Solon, OH, US`, and the LinkedIn, GitHub, and Bluesky `sameAs` links.
- [ ] `apps/dierkens.dev/public/images/og-default.png` exists and reports 1200x630 pixels; its copy matches the approved name and role wording, with no starter text, placeholder text, or em dashes.
- [ ] `BaseHead.astro` defaults `image` to `/images/og-default.png`, and its default image path is not `/placeholder-link-preview.png`.
- [ ] Home, About, blog index, and a published post without a hero (for example `pokedojo-card-search` or `unix-principles-for-ai-agents`) emit `https://dierkens.dev/images/og-default.png` for both `og:image` and `twitter:image`, while an explicit image or hero still changes the preview image on that page.
- [ ] `apps/dierkens.dev/public/images/pulumi-interpolate-hero.png` exists and reports 1200x600 pixels; its copy matches the approved name and role wording, with no starter text, placeholder text, or em dashes.
- [ ] The Pulumi post's visible hero `img src` is root-relative `/images/pulumi-interpolate-hero.png`, its `og:image` and `twitter:image` are `https://dierkens.dev/images/pulumi-interpolate-hero.png`, and `/blog-placeholder-3.jpg` does not appear on that page.
- [ ] No head metadata, RSS, sitemap, or image/hero reference in built or rendered published output contains `/placeholder-link-preview.png`, `/blog-placeholder-3.jpg`, or `example.com`.
- [ ] Fresh local requests for `/images/og-default.png` and `/images/pulumi-interpolate-hero.png` return HTTP 200 with image content types.
- [ ] `pnpm --filter @dierkens.dev/dierkens.dev check` passes with `apps/dierkens.dev/dist` absent, and `pnpm --filter @dierkens.dev/dierkens.dev build` passes.
- [ ] A pre-merge verification record captures the fresh local evidence above, including preserved `#14` metadata and Person JSON-LD, the Pulumi root-relative hero `src` and absolute preview tags, and absence of `example.com` metadata and starter placeholder references. Post-deploy live confirmation is not part of this pre-merge criterion and is recorded separately after merge.
- [ ] The changed-file list stays within `BaseHead.astro`, `public/images/` assets, `pulumi-interpolate.md` frontmatter, and related test or verification files; `astro.config.mjs` `site`, `consts.ts`, `index.astro` and `about.astro` metadata from `#14`, Person JSON-LD fields, RSS draft logic, page copy or layout outside the hero, and `og:type` stay unchanged.

## Non-goals

- Reverting or reworking the canonical host configuration or `#14` metadata and Person JSON-LD. They are already correct and should be preserved.
- RSS draft filtering, item dates, sorting, or feed content changes. Those belong to candidate 2. The feed host check is a regression guard and must leave item membership unchanged.
- Blog index copy, tag pages or filters, post hiring blocks, and a Work or Projects page. Those belong to candidates 3 and 4.
- Dedicated preview images for every blog post. Other posts inherit the site-wide default.
- Changing `og:type` on blog posts from `website` to `article`.
- Deleting unused starter placeholder images in `public/`, cleaning up `README.md`, dead header CSS, or fixing the `astro check` `dist/` scan/OOM issue in `tsconfig`.
- Visual redesign or rebrand beyond the new default preview art and Pulumi hero art.
- Cloudflare DNS, custom-domain, redirect, or deployment-pipeline changes. Those settings are outside the repository.
- Analytics, UTM tracking, or conversion measurement.

## Decisions

- The canonical host remains the apex `https://dierkens.dev`. Commit `7913958` already set it in `astro.config.mjs`, and live DNS and HTTP confirm the apex serves the site over Cloudflare while `www.dierkens.dev` does not resolve. Do not edit the site config in this change; verify canonical, sitemap, and RSS output stay on the apex as regression checks.
- Preserve `#14` as shipped: `SITE_AUTHOR`, `<meta name="author">`, `og:site_name`, Person JSON-LD, and the Home and About title changes. Editing `BaseHead.astro` for the default preview image must not alter those tags or the JSON-LD payload, and the scope keeps `consts.ts`, `index.astro`, `about.astro`, and the JSON-LD fields untouched.
- Use new asset paths under `public/images/` instead of overwriting the starter placeholder files. This makes the change visible in diffs and avoids reusing placeholder filenames or paths. Removing the old unused placeholder files stays out of scope.
- Use one 1200x630 PNG default preview at `/images/og-default.png` for the `summary_large_image` card, and a separate 1200x600 PNG Pulumi hero at `/images/pulumi-interpolate-hero.png`. The 2:1 Pulumi image matches the existing 1020x510 hero display box without distortion. Preview copy follows the approved name and role wording in `src/consts.ts` and `src/pages/index.astro`, with no em dashes. H2 approves these art constraints (paths, dimensions, copy requirements, and no em dashes) before implementation; exact visual composition is left to implementation, and a human reviews the actual generated PNG files during implementation and before merge, outside H2.
- Give the Pulumi post a dedicated hero and preview image rather than inheriting the site-wide default. Other posts inherit the default, and per-post art for the remaining posts is deferred.
- RSS host correctness already comes from the shared `context.site` value through the `7913958` config. `rss.xml.js` receives no behavioral change in this track, which keeps candidate 2 (draft filtering and feed detail) independent; coordinate when both tracks touch deployment.
- Pre-merge verification checks a fresh build from the updated commit and confirms the preserved `#14` metadata and JSON-LD alongside the new preview and hero URLs. Run `astro check` with generated `dist/` absent because `IDEAS.md:16` records that `astro check` OOMs when `dist/` exists, then run the build and inspect its output. Because no deployment workflow exists in the repo and production updates only after merge, post-deploy live confirmation belongs in a separate rollout or follow-up record rather than merge-blocking acceptance criteria.
- Leave `og:type`, page redesign, and unused starter asset deletion out of scope because they are not needed for real preview art or the Pulumi hero.

## Open questions

None blocking. H2 approves the art constraints (asset paths, dimensions, copy aligned with approved name and role wording, and no em dashes); the actual generated PNG files get a separate human review during implementation and before merge. Post-deploy live confirmation is a separate rollout follow-up after merge, and Cloudflare deployment settings and preview caches remain outside the repository.

## Risks and rollback

- **Risk:** editing `BaseHead.astro` for the default image could accidentally drop or alter the `#14` author meta, `og:site_name`, or Person JSON-LD. Mitigation: compare rendered head metadata and JSON-LD fields against `BaseHead.astro:21-44,60,71` in fresh output. Rollback: revert the `BaseHead.astro` edit for the default image while keeping the existing `#14` code.
- **Risk:** new preview or hero art conflicts with approved role wording or brand expectations. Mitigation: H2 approves the art constraints (paths, dimensions, approved name and role wording, and no em dashes), and a human reviews the actual PNG files during implementation and before merge against `src/consts.ts` and Home copy, re-checking that no em dash or starter text appears. Rollback: replace the image files while keeping the same paths.
- **Risk:** a wrong asset path or content type breaks link previews or the Pulumi hero. Mitigation: verify HTTP 200 image responses and inspect all preview and hero tags in fresh output. Rollback: revert the affected path or asset change.
- **Risk:** candidate 2 also edits `src/pages/rss.xml.js` or deployed output around the feed, causing merge or verification conflicts. Mitigation: this track leaves feed behavior and the already-correct `site` value untouched; coordinate merges and re-run feed host checks. Rollback: revert this track's changes without touching the config.
- **Risk:** `astro check` OOMs when generated `dist/` from a previous build exists. Mitigation: remove generated `dist/` before running `check`, then run `build`. Rollback: not applicable to site code; clean generated output and rerun.
- **Risk:** social platforms and browsers cache old placeholder preview images after deployment. Mitigation: record live post-deploy confirmation in the separate rollout follow-up and re-fetch with a preview debugger or fresh URL after merge and deploy. This is operational and does not change repo output.
- **Risk:** a later change regresses the host fix from `7913958`. Mitigation: the verification requirements keep canonical, sitemap, and RSS host assertions as regression checks. Rollback: restore the `site` value to `https://dierkens.dev`.
- **Rollback overall:** the change updates one head default, one post hero path, and new static image files with no data migration; revert the implementation commit to restore the prior behavior.
