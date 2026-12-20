# Ticket drafts: Fix canonical domain and link previews

Source spec: `docs/specs/2026-12-19-canonical-domain-link-previews.md`
Source plan: `docs/plans/2026-12-19-canonical-domain-link-previews.md`
Status: approved at H3 and created as `cdierkens/dierkens.dev#15` and `cdierkens/dierkens.dev#16`. Draft text preserved below for traceability.

## 1. Feature Request: Replace the starter default link preview with a real branded image

**Spec and plan:** `docs/specs/2026-12-19-canonical-domain-link-previews.md`; `docs/plans/2026-12-19-canonical-domain-link-previews.md` (Slice 1: Real site-wide default preview on Home, About, blog index, and heroless posts)

**What to build:** Home, About, the blog index, and published posts without a hero share a real branded 1200x630 preview image at `https://dierkens.dev/images/og-default.png` for `og:image` and `twitter:image`, while the canonical host, sitemap, RSS feed, `#14` identity metadata, and Person JSON-LD stay correct.

**Blocked by:** None.

### Summary

A shared link to Home, About, the blog index, or a post without a hero shows real branded preview art on `https://dierkens.dev` instead of the starter placeholder, and the host and identity metadata from `#14` stay intact.

### Problem Statement

Home, About, the blog index, and heroless posts still emit the starter `/placeholder-link-preview.png` image for both preview tags. Anyone who shares or receives a `dierkens.dev` link, including hiring managers, recruiters, referrers, and peers, sees placeholder art. The apex host and `#14` identity metadata already work on main and in production and must not regress.

### Proposed Solution

Publish a new site-wide default preview PNG at `/images/og-default.png` whose copy uses the approved name and role wording, with no starter or placeholder text and no em dashes. Make the shared page head default to this image and emit absolute `https://dierkens.dev/images/og-default.png` URLs for both preview tags on default-preview pages, while still honoring an explicit image or hero override. Keep canonical links, query stripping, sitemap URLs, RSS host and membership, `og:type`, author metadata, `og:site_name`, and Person JSON-LD unchanged.

### Use Cases

- A hiring manager or peer receiving a shared Home, About, blog index, or heroless post link sees real branded preview art on the live host.
- Chris shares site links without starter placeholder images.
- Search engines and feed readers keep seeing canonical links, sitemaps, and RSS links on `https://dierkens.dev`.

### Acceptance Criteria

- [ ] The site publishes a site-wide default preview at `/images/og-default.png` as a valid 1200x630 PNG whose copy matches the approved name and role wording, contains no starter or placeholder text, and uses no em dashes. (Spec Requirement 6; Plan Slice 1)
- [ ] The shared page head defaults the preview image to `/images/og-default.png`, and `/placeholder-link-preview.png` is no longer the default. (Spec Requirement 7; Plan Slice 1)
- [ ] Fresh local responses for `/`, `/about/`, `/blog/`, `/blog/pokedojo-card-search/`, and `/blog/unix-principles-for-ai-agents/` emit `https://dierkens.dev/images/og-default.png` for both `og:image` and `twitter:image`. (Spec Requirement 8; Plan Slice 1)
- [ ] An explicit preview image or post hero still overrides the default preview on the page that sets it, and the override emits as an absolute `https://dierkens.dev/...` URL. (Spec Requirement 8; Plan Slice 1)
- [ ] Site host config keeps `https://dierkens.dev` and contains no `example.com` or `www.dierkens.dev`; canonical links for `/`, `/about/`, `/blog/`, and `/blog/pulumi-interpolate/` match the requested path on `https://dierkens.dev`, and `/?utm_source=test` canonicalizes to `https://dierkens.dev/` with the query stripped. (Spec Requirements 1 and 2; Plan Slice 1)
- [ ] The generated sitemap index points to `https://dierkens.dev/sitemap-0.xml`, every `<loc>` in the generated sitemap starts with `https://dierkens.dev/`, and neither sitemap file contains `example.com`. (Spec Requirement 3; Plan Slice 1)
- [ ] The generated RSS feed uses `https://dierkens.dev` for the channel link and every item link and guid, contains no `example.com`, and keeps the same item set, order, draft inclusion, and item metadata as the pre-change feed. (Spec Requirement 4; Plan Slice 1)
- [ ] Every checked page keeps `<meta name="author" content="Christopher Dierkens">`, `og:site_name` `Christopher Dierkens`, `og:type` `website`, and parseable Person JSON-LD matching the `#14` values, including `url` `https://dierkens.dev/`, `jobTitle` `Staff Software Engineer`, `worksFor` Rise, `address` `Solon, OH, US`, and the LinkedIn, GitHub, and Bluesky `sameAs` links. (Spec Requirement 5; Plan Slice 1)
- [ ] A direct request for `/images/og-default.png` returns HTTP 200 with an `image/png` content type from the fresh local runtime and from locally served build output. (Spec Requirement 12; Plan Slice 1)
- [ ] `pnpm --filter @dierkens.dev/dierkens.dev check` passes with generated build output absent, and `pnpm --filter @dierkens.dev/dierkens.dev build` passes and includes the new default preview asset. (Spec Requirement 13; Plan Slice 1)
- [ ] The changed surface stays within the default preview behavior, the new default preview asset, and related verification files; canonical, `og:url`, `twitter:url`, `og:type`, author, site name, Person JSON-LD, site host config, shared identity copy, page metadata, RSS logic, layout behavior outside the preview default, and TypeScript config stay unchanged. (Spec Requirement 15; Plan Slice 1)
- [ ] A human reviews the actual default preview PNG before merge and records approval of its copy and composition. (Spec Decision line 93; Plan Slice 1)

### Verification

- Before editing, start the dev server with `pnpm --filter @dierkens.dev/dierkens.dev dev --host 127.0.0.1 --port 4321`, save `curl -fsS http://127.0.0.1:4321/rss.xml` to a temporary path outside the repo, and record the item titles, order, draft inclusion, and metadata as the pre-change baseline.
- Verify the new default preview asset exists, is reported as PNG image data at 1200x630, and reports `pixelWidth: 1200` and `pixelHeight: 630` with `file` and `sips`.
- Verify the site host config still sets `https://dierkens.dev` and contains no `example.com` or `www.dierkens.dev`.
- Run `rm -rf apps/dierkens.dev/dist && pnpm --filter @dierkens.dev/dierkens.dev check`; expected pass with build output absent. Then run `pnpm --filter @dierkens.dev/dierkens.dev build`; expected pass, with the new preview asset present in built output. Confirm the built sitemap index contains `<loc>https://dierkens.dev/sitemap-0.xml</loc>`, every `<loc>` in the built sitemap starts with `https://dierkens.dev/`, and neither sitemap file contains `example.com`.
- Start a fresh dev server and `curl -fsS` the listed pages. Assert canonical tags and query stripping, default preview tags `https://dierkens.dev/images/og-default.png` on default-preview pages, and an absolute `https://dierkens.dev/...` override on the page with an explicit hero.
- On each checked page, assert `<meta name="author" content="Christopher Dierkens">`, `og:site_name` `Christopher Dierkens`, `og:type` `website`, parseable Person JSON-LD with the exact `#14` fields and values, and unchanged canonical, `og:url`, and `twitter:url` behavior.
- Fetch `/rss.xml` from the fresh dev server and compare it to the baseline: channel link `https://dierkens.dev/`, every item link and guid on `https://dierkens.dev`, no `example.com`, and unchanged item set, order, draft inclusion, and metadata. Note that `astro preview` is unsupported by the Cloudflare adapter, so use `astro dev` and a static server over build output.
- Serve the built output locally with `python3 -m http.server 4322 --directory apps/dierkens.dev/dist` and request `/images/og-default.png` with `curl -fsSI`; expected HTTP 200 and `Content-Type: image/png`. Confirm the fresh dev runtime returns the same status and content type.
- Review the changed-file list with `git diff --name-only` and `git status --short`: only the default preview change, the new default preview asset, and any related verification file may change. Confirm site host config, shared identity copy, page metadata, RSS logic, blog layout beyond the preview default, and TypeScript config are unchanged.
- Human review of the actual PNG before merge: confirm approved name and role wording, no starter or placeholder text, no em dashes, and acceptable composition for a large summary card; record the reviewer outcome.

### Additional Context

Main at `7913958` already sets the apex canonical host and ships the `#14` author, site name, and Person JSON-LD metadata. This ticket verifies those as regression guards rather than changing them. The generated preview image is a static asset; no build-time image generator, script, or new dependency is part of the change. Pulumi hero art and its frontmatter reference are handled in the next ticket.

### Potential Challenges

Editing shared head metadata for the default preview could accidentally drop or alter `#14` tags or Person JSON-LD, so fresh rendered output must be compared against the preserved values. Local output must emit absolute `https://dierkens.dev/...` preview tags rather than the local request origin. `astro check` can run out of memory when generated build output exists, so remove it before checking. Automated checks verify dimensions, paths, and tags, not art quality, so a human reviews the PNG before merge.

### Out of Scope

The Pulumi hero asset and Pulumi post hero reference (next ticket), dedicated preview art for other posts, deleting unused starter placeholder files, changing the canonical host config, RSS draft filtering or feed membership changes, page copy or layout changes, changing `og:type`, analytics or UTM measurement, Cloudflare DNS or deployment changes, post-deploy live confirmation, and editing the spec, plan, tickets, or tracker state.

---

Priority: High
Estimated Impact: Significant
Related Issues: None

---

## 2. Feature Request: Give the Pulumi post its own real hero and preview image

**Spec and plan:** `docs/specs/2026-12-19-canonical-domain-link-previews.md`; `docs/plans/2026-12-19-canonical-domain-link-previews.md` (Slice 2: Pulumi post shows and shares its own real hero image)

**What to build:** The Pulumi post shows a real 1200x600 hero image at root-relative `/images/pulumi-interpolate-hero.png` and shares the same image as absolute `https://dierkens.dev/images/pulumi-interpolate-hero.png` for both preview tags, while all published output is free of starter placeholder references and `example.com` metadata and the full change has recorded fresh local verification evidence.

**Blocked by:** Feature Request: Replace the starter default link preview with a real branded image.

### Summary

Readers of the Pulumi post see a real branded hero image instead of `/blog-placeholder-3.jpg`, and anyone sharing the post gets matching preview art on `https://dierkens.dev`. Published site output, RSS, and sitemaps contain no starter placeholder references or `example.com` metadata, and the full change is verified before merge.

### Problem Statement

The Pulumi post still uses `/blog-placeholder-3.jpg` for both its visible hero and its preview tags. Other published posts without a hero inherit the site-wide default preview delivered by the first ticket. After both changes, the whole site needs proof that no published page, feed, or sitemap still references starter placeholders or `example.com`, and that host and identity metadata from `#14` still hold.

### Proposed Solution

Publish a new Pulumi hero PNG at `/images/pulumi-interpolate-hero.png` with approved name and role wording, no starter or placeholder text, and no em dashes. Point the Pulumi post hero at this asset so the visible hero image stays root-relative while both preview tags are absolute on `https://dierkens.dev`. Run complete cross-surface verification for pages, RSS, sitemaps, image responses, build checks, preserved metadata, and changed-file scope, and record fresh local evidence in the pre-merge verification record.

### Use Cases

- A reader opens the Pulumi post and sees real branded hero art instead of starter placeholder art.
- Someone shares the Pulumi post and sees matching real preview art on `https://dierkens.dev`.
- A reviewer confirms the published site has no starter placeholder or `example.com` metadata references and stays within the approved scope.

### Acceptance Criteria

- [ ] The site publishes a Pulumi hero image at `/images/pulumi-interpolate-hero.png` as a valid 1200x600 PNG whose copy matches the approved name and role wording, contains no starter or placeholder text, and uses no em dashes. (Spec Requirement 9; Plan Slice 2)
- [ ] On `/blog/pulumi-interpolate/`, the visible hero `<img src>` is root-relative `/images/pulumi-interpolate-hero.png`, `og:image` and `twitter:image` are `https://dierkens.dev/images/pulumi-interpolate-hero.png`, and `/blog-placeholder-3.jpg` does not appear on that page. (Spec Requirement 10; Plan Slice 2)
- [ ] Home, About, the blog index, and published posts without a hero (`pokedojo-card-search`, `unix-principles-for-ai-agents`, and `success-job`) emit `https://dierkens.dev/images/og-default.png` for both preview tags. (Spec Requirement 8; Plan Slice 2)
- [ ] Fresh built and rendered output for Home, About, the blog index, the Pulumi post, other published posts, `/rss.xml`, and both sitemap files contains no head metadata, RSS, sitemap, or image or hero reference to `/placeholder-link-preview.png`, `/blog-placeholder-3.jpg`, or `example.com`. (Spec Requirement 11; Plan Slice 2)
- [ ] Requests for `/images/og-default.png` and `/images/pulumi-interpolate-hero.png` return HTTP 200 with image content types from both the fresh local runtime and locally served build output. (Spec Requirement 12; Plan Slice 2)
- [ ] All host, canonical, query-stripping, RSS host and baseline membership, `#14` metadata, Person JSON-LD, site config preservation, check, build, and changed-file scope criteria from the first ticket continue to pass. (Spec Requirements 1-5 and 13; Plan Slice 2)
- [ ] The changed surface stays within the shared preview default, the Pulumi post hero reference, the two new public image assets, and related verification files; site host config, shared identity copy, page metadata, RSS logic, blog layout beyond the hero reference, and TypeScript config stay unchanged. (Spec Requirement 15; Plan Slice 2)
- [ ] A pre-merge verification record captures fresh local evidence for canonical links, sitemap output, RSS host and baseline membership, `#14` author and site-name metadata, Person JSON-LD, default preview tags, the Pulumi root-relative hero `src` and absolute preview tags, placeholder and `example.com` absence, image asset responses, and check and build results; post-deploy live confirmation is excluded. (Spec Requirement 14; Plan Slice 2)
- [ ] A human reviews both actual preview PNGs before merge and records approval of their copy and composition. (Spec Decision line 93; Plan Slice 2)

### Verification

- Verify the Pulumi hero asset exists, is reported as PNG image data at 1200x600, and reports `pixelWidth: 1200` and `pixelHeight: 600` with `file` and `sips`. Confirm the Pulumi post hero reference points to `/images/pulumi-interpolate-hero.png`.
- Run `rm -rf apps/dierkens.dev/dist && pnpm --filter @dierkens.dev/dierkens.dev check`; expected pass with build output absent. Then run `pnpm --filter @dierkens.dev/dierkens.dev build`; expected pass, with both new preview assets present in built output.
- Start a fresh dev server and inspect `/blog/pulumi-interpolate/`: the rendered hero `<img>` `src` is root-relative `/images/pulumi-interpolate-hero.png`, both preview tags are `https://dierkens.dev/images/pulumi-interpolate-hero.png`, and neither `/blog-placeholder-3.jpg` nor `/placeholder-link-preview.png` appears.
- Confirm default preview tags remain `https://dierkens.dev/images/og-default.png` on `/`, `/about/`, `/blog/`, `/blog/pokedojo-card-search/`, `/blog/unix-principles-for-ai-agents/`, and `/blog/success-job/`.
- Fetch Home, About, the blog index, the Pulumi post, the three published heroless posts, and `/rss.xml` from the fresh dev server, combine the output, and scan for `placeholder-link-preview\.png`, `blog-placeholder-3\.jpg`, and `example\.com`; expected no matches. Confirm both built sitemap files contain no `example.com` and every `<loc>` in the built sitemap starts with `https://dierkens.dev/`.
- Re-run the canonical checks including `/?utm_source=test`, the site host config check, the RSS host and baseline membership comparison, and the `#14` author, `og:site_name`, `og:type`, and Person JSON-LD field checks; expected all pass unchanged.
- Serve the built output locally with `python3 -m http.server 4322 --directory apps/dierkens.dev/dist` and check `/images/og-default.png` and `/images/pulumi-interpolate-hero.png` with `curl -fsSI`; expected HTTP 200 with `Content-Type: image/png` for both. Confirm both assets return HTTP 200 with image content types from the fresh dev runtime.
- Record the fresh local evidence in the pre-merge verification record for canonical links, sitemap output, RSS host and baseline membership, `#14` metadata, Person JSON-LD, default preview tags, Pulumi hero `src` and preview tags, placeholder and `example.com` absence, image responses, and check and build results. Do not include post-deploy live confirmation in this record.
- Review the complete changed-file list with `git diff --name-only` and `git status --short`: only the shared preview default, the Pulumi post hero reference, the two new public preview assets, and any related verification file may change. Confirm site host config, shared identity copy, page metadata, RSS logic, blog layout beyond the hero reference, and TypeScript config are unchanged.
- Human review of both actual PNGs before merge: confirm approved name and role wording, no starter or placeholder text, no em dashes, and acceptable visual composition; record reviewer approval before merge.

### Additional Context

This ticket relies on the first ticket for the site-wide default preview and absolute apex preview URLs. Other published posts without a hero keep inheriting the single default preview. Starter placeholder files stay in the repository, so absence checks scan rendered pages, feeds, and sitemaps for references rather than requiring those files to be deleted. Post-deploy live confirmation and social preview cache refresh belong in a separate rollout follow-up after merge.

### Potential Challenges

Starter placeholder files remain in the source tree and can be copied into build output, so scans must check for references in published pages, RSS, and sitemaps rather than file existence. Editing the Pulumi hero reference must keep the visible hero root-relative while preview tags stay absolute on the apex host. The Cloudflare adapter does not support `astro preview`, so verification uses `astro dev` and a local static server over built output. Automated checks cannot judge art quality, so a human reviews both PNGs before merge. Another track may touch feed behavior in parallel, so re-run RSS host and baseline checks after any merge conflict.

### Out of Scope

Dedicated hero or preview art for other blog posts, deleting unused starter placeholder files, changing the canonical host config, RSS draft filtering, dates, sorting, or item membership, page copy or layout beyond the Pulumi hero reference, changing `og:type`, analytics or UTM measurement, Cloudflare DNS or deployment changes, post-deploy live confirmation and preview cache refresh, and editing the spec, plan, tickets, or tracker state.

---

Priority: High
Estimated Impact: Significant
Related Issues: Blocked by Feature Request: Replace the starter default link preview with a real branded image.
