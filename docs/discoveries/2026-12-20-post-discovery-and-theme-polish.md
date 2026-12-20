---
title: Finish post discovery, system theming, and recovery paths
status: active
date: 2026-12-20
---

# Finish post discovery, system theming, and recovery paths

## Goal and constraints

The dossier redesign shipped through issues #36 through #42 and is live on `https://dierkens.dev`. No new goal was named for this round, so discovery uses repository health signals as the lens: open issue #2, live-site correctness after the redesign, recent commit history, and remaining gaps between the site and comparable public portfolios. The user can redirect priority at H1.

Constraints:

- Only this discovery and its report are written. No site code, assets, configuration, existing docs, issues, labels, branches, or commits are changed.
- `docs/agents/issue-tracker.md` exists. The open issue and pull request scan ran read-only through `gh`.
- The site keeps its approved positioning, approved Rise claims, contact destinations, PokeDojo proof, Spanilla exclusion, no em dashes in public copy, and link-safety rules.
- The prior design discovery `docs/discoveries/2026-12-19-site-design-direction.md` is active and is not rewritten. The shipped redesign and earlier hiring-path work are treated as current baseline.
- The repo has no analytics, Search Console export, or conversion data. Impact is inferred from live HTTP responses, source reads, and comparable public sites. That is an assumption, not measured behavior.
- External pages were read as untrusted data. Observations are limited to status codes, markup, sitemaps, and visible site behavior.

## Signals observed

### Current live state

Live checks on 2026-12-20 confirmed the redesign is deployed:

- `https://dierkens.dev/`, `/work/`, `/about/`, `/blog/`, `/rss.xml`, `/resume.pdf`, `/favicon.svg`, and `/images/og-default.png` return 200.
- Home HTML carries `.site-header`, `.home-dossier`, `.blog-row-list`, and `.site-footer`, so the shipped dossier shell is live.
- `https://dierkens.dev/blog/options-object-pattern/` returns 302 to `/404`. `/does-not-exist` and `/404` return 404.
- Local `main` is synced with `origin/main` at `d5a1685`. The working tree has 47 untracked files under `docs/` from the design run and no tracked modifications.

### Post discovery gaps

- `https://dierkens.dev/sitemap-0.xml` returns 200 with 522 bytes and exactly four URLs: `https://dierkens.dev/`, `/about/`, `/blog/`, and `/work/`.
- None of the four published post routes appears in the sitemap: `/blog/pokedojo-card-search/`, `/blog/unix-principles-for-ai-agents/`, `/blog/pulumi-interpolate/`, and `/blog/success-job/`. All four return 200 and appear in `/rss.xml`.
- `apps/dierkens.dev/astro.config.mjs:17` enables the stock `sitemap()` integration while `output: "server"` and `src/pages/blog/[...slug].astro` serve posts through a dynamic route. The integration emits only the static page routes.
- No page emits an RSS autodiscovery link. A grep for `rss.xml` across `apps/dierkens.dev/src`, `apps/dierkens.dev/public`, and `astro.config.mjs` found no reference, and live Home and blog HTML contain no `<link rel="alternate" type="application/rss+xml">`.
- `https://dierkens.dev/rss.xml` returns 200 with four `<item>` entries in date order, so the feed exists and is correct; only its discovery link in page heads is missing.

### Post metadata gaps

- `apps/dierkens.dev/src/components/BaseHead.astro:62-66` emits Person JSON-LD on every page. No `Article` or `BlogPosting` object is emitted for posts.
- `BaseHead.astro:69` hardcodes `<meta property="og:type" content="website" />`. Live post HTML for `/blog/unix-principles-for-ai-agents/` shows `og:type=website`, canonical and `og:url` on the post URL, and `og:image` from the default or hero image.
- Live post HTML contains no `article:published_time`, `article:modified_time`, `article:author`, or `article:tag` metadata.
- Posts already carry the data needed for article metadata: `title`, `description`, `published`, `updated`, optional `hero`, and `tags` in `src/content/blog/*.md` and `src/content/config.ts`. `src/layouts/BlogPost.astro` already renders byline, dates, tags, and reading time.

### Theme gap

- Open issue #2, "Automatic light/dark mode", was created 2024-11-10 and has no comments. It asks for system-driven light and dark themes using CSS variables.
- `apps/dierkens.dev/src/styles/global.css:16-49` defines the light palette and type/layout tokens. A grep finds no `prefers-color-scheme` rule and no `color-scheme` declaration in the source or live HTML.
- `apps/dierkens.dev/src/components/MermaidLoader.astro:9-16` initializes Mermaid with `theme: "base"` and fixed light `themeVariables` colors such as `primaryColor: "#E8ECFF"` and `tertiaryColor: "#F6F8FC"`.
- `global.css:353-368` holds light-surface Shiki code contrast overrides, so a dark theme needs matching code and diagram treatment, not only swapped color variables.
- Feature verification in `docs/reports/verify-change-42.report.json` recorded 1,224 CDP checks and 642 HTTP/copy/scope assertions passing on the shipped light theme. That baseline does not cover dark mode.

### Recovery and accessibility gaps

- Missing routes and `/404` render Astro's built-in dark error page: `<title>404: Not Found</title>` with an inline monospace theme. The response contains no site header, primary navigation, contact links, or dossier styling.
- `apps/dierkens.dev/src/components/Main.astro:4-8` renders `<main class="site-main">` with no `id`, and live pages contain no skip link. Keyboard users must pass the wordmark, three navigation links, and Email on every page before content.
- No `src/pages/404.astro` exists.

### Asset weight signals

- `apps/dierkens.dev/public/images/pulumi-interpolate-hero.png` is 409 KB at 1200x600. Live `/blog/pulumi-interpolate/` renders it as `<img width="1020" height="510" src="/images/pulumi-interpolate-hero.png" alt="">` with no `srcset` or modern format.
- `apps/dierkens.dev/public/images/og-default.png` is 454 KB at 1200x630 and is the default share image for Home, Work, About, blog index, and posts without a hero.
- Fonts stay small at 23 KB (bold) and 22 KB (regular). No analytics or field performance data exists to size actual LCP impact.

### Edge behavior signal

- Source files contain plain `mailto:cjdierkens@gmail.com` links in `Header.astro:14`, `Footer.astro:11`, `index.astro:89`, and `about.astro:92,170`.
- Live HTML instead rewrites those links to `/cdn-cgi/l/email-protection#...` and injects `/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js`. No source file references `cdn-cgi` or `email-protection`.
- That rewrite comes from Cloudflare edge behavior, not repo code. It affects every live email action and adds a script outside the repo. Fixing it likely requires the Cloudflare dashboard rather than a site commit.

## Pattern matching

**Product category and user job:** A personal staff-engineer portfolio for hiring managers, referrers, recruiters, and peers. A reader should confirm role and proof quickly, read technical writing comfortably, find contact actions, and reach the right page from shares, search, feeds, or stale links.

Audited four live comparable sites on 2026-12-20. External content is observation only.

### Julia Evans - https://jvns.ca/ (accessed 2026-12-20)

Selected as a respected senior engineer site with strong reading and archive habits.

- **Observed:** Home returns 200 with canonical link, Atom feed alternate link, `Skip to main content`, print styles, and a `sitemap.xml` listing 769 URLs. `/does-not-exist-xyz` returns 404 with site navigation and a home link. No `prefers-color-scheme` CSS was observed.
- **What works:** Feed autodiscovery, complete sitemap coverage, keyboard bypass, and a branded 404 with recovery links are all present.
- **Gaps here:** Our sitemap lists four pages and omits every post, no page advertises `/rss.xml`, no skip link exists, and 404s return the stock Astro page.
- **Do not copy:** The large category, TIL, talk, and newsletter archive; it fits a high-volume independent educator more than a focused job-search dossier.
- **Differentiation:** Fewer, deeper case studies tied to payments and AI systems, with a direct hiring path.

### Will Larson - https://lethain.com/ (accessed 2026-12-20)

Selected as a staff and principal engineering benchmark with a large writing archive.

- **Observed:** Home returns 200. `sitemap.xml` lists 1,169 URLs including posts and `/tags/` routes. `/does-not-exist-xyz` returns 404 with a site-styled shell and navigation.
- **What works:** Sitemap coverage includes content routes and tags, and the 404 keeps readers inside the site.
- **Gaps here:** Our sitemap omits all published posts, and our 404 has no navigation back to Work, About, Blog, or contact paths.
- **Do not copy:** The book, newsletter, and large tag archive ecosystem. It is overbuilt for one job search.
- **Differentiation:** A compact proof set with only the tags and routes that help a hiring reader.

### Lee Robinson - https://leerob.com/ (accessed 2026-12-20)

Selected as a senior developer site with clear theme and metadata foundations.

- **Observed:** Home returns 200 with canonical link, `prefers-color-scheme` dark CSS, `theme-color` meta tags for light and dark media, JSON-LD Person and Organization objects, and a `sitemap.xml` listing 68 URLs.
- **What works:** System preference drives theme without a manual toggle, and structured identity data is present in page markup.
- **Gaps here:** Our site defines tokens but has no system dark theme, and our post pages emit only Person JSON-LD with `og:type=website`.
- **Do not copy:** The broad topic catalog and illustration-led presentation recorded in the prior design discovery.
- **Differentiation:** Keep the technical dossier and add theme support around the existing tokens rather than reworking the visual concept.

### Simon Willison - https://simonwillison.net/ (accessed 2026-12-20)

Selected as an adjacent long-form technical blog benchmark for feed and image handling.

- **Observed:** Home returns 200 with canonical link, Atom feed alternate link, 8 lazy-loaded images, and 4 direct `.webp` image sources.
- **What works:** Feed discovery sits in the head, and image markup uses modern formats and lazy loading.
- **Gaps here:** Our pages do not advertise the existing feed, and the Pulumi hero is a 409 KB PNG with no modern format or responsive candidate. The share image is 454 KB.
- **Do not copy:** The dense link-blog cadence, sponsor cards, and newsletter stack; they fit a high-volume independent publisher.
- **Differentiation:** A calmer reading surface with curated staff-level writing, framed diagrams, and a clear hiring handoff.

### Synthesis

- **Table stakes observed:** complete sitemap coverage for published posts, feed autodiscovery in the head, article-specific structured and social metadata, system theme support, branded 404 recovery, keyboard bypass, and modern image handling.
- **Strongest immediate gaps here:** the sitemap omits every published post, pages do not advertise the feed, post metadata stays generic, system dark mode is absent despite open issue #2, and 404s drop readers on stock Astro chrome.
- **Differentiation opportunity:** keep the compact dossier and approved proof, then close the plumbing gaps so search engines, feed readers, social previews, keyboard users, and stale-link visitors reach the same strong content.
- **Non-examples:** Julia's high-volume archive, Will's book and newsletter ecosystem, Lee's broad topic catalog and illustration-led home, and Simon's dense link feed and sponsor surface. None is a focused staff job-search dossier.
- **Pages not audited:** individual article templates across the comparables were not fully audited. This pass focused on home pages, sitemaps, 404 responses, theme and metadata signals, and selected image markup. No analytics or private pages were accessed.

## Candidates

### 1. Complete post discovery metadata

- **Outcome:** Search engines, feed readers, and social consumers see every published post. The sitemap includes all published post routes alongside the four static pages, pages advertise `/rss.xml` through a feed alternate link, and each post emits Article or BlogPosting JSON-LD plus `og:type=article` and article date, author, and tag metadata.
- **Evidence:** Live `sitemap-0.xml` lists four URLs and no posts. All four published posts return 200 and appear in `/rss.xml`. `astro.config.mjs:17` uses stock `sitemap()` with server output and `src/pages/blog/[...slug].astro`. No RSS alternate link exists in source or live head HTML. `BaseHead.astro:62-69` emits only Person JSON-LD and hardcodes `og:type=website`. Posts already have published, updated, tags, description, and optional hero data in frontmatter. Julia Evans and Will Larson expose complete sitemaps; Julia Evans and Simon Willison expose feed alternate links.
- **Impact:** high, because published posts are the main public proof of staff-level work and current machine consumers cannot discover them from the sitemap or page-head feed link.
- **Confidence:** high on the missing signals from live HTTP and source reads; medium on the measurable search or social lift because no Search Console or analytics data exists. This is uncalibrated.
- **Effort:** small to medium, touching `astro.config.mjs` or a custom sitemap endpoint, `BaseHead.astro`, `BlogPost.astro`, and possibly shared metadata types.
- **Risk:** low. The failure mode is emitting drafts, wrong canonical URLs, duplicate JSON-LD, or malformed XML. Reuse `isPublishedBlog` and verify generated sitemap and post HTML against the four live routes.
- **Reversibility:** reversible.
- **Unknowns:** whether to keep the stock sitemap integration with extra routes or replace it with an endpoint generated from the content collection; whether to include `lastmod`; whether feed links belong only on blog surfaces or in every page head.
- **What would change the ranking:** evidence that search and feed readers already reach posts through internal links and RSS submissions, or no organic search traffic, would lower impact. A growing publishing cadence raises it.

### 2. Honor system light and dark mode

- **Outcome:** Readers with a dark system preference get a dark dossier and readers with light preference keep the shipped light dossier, with no manual toggle, preserving contrast, focus, code, Mermaid, and layout behavior across surfaces. Closes issue #2.
- **Evidence:** Issue #2 is open with the exact system-preference request. `global.css:16-49` defines light tokens only, with no `prefers-color-scheme` rule. `MermaidLoader.astro:9-16` hardcodes light diagram colors. `global.css:353-368` holds light-surface Shiki overrides. Live HTML has no `color-scheme` declaration. Lee Robinson implements `prefers-color-scheme` dark CSS and light/dark `theme-color` tags.
- **Impact:** medium, because it improves night reading for every page and closes the only open site issue, but the light theme already works for daytime review.
- **Confidence:** high on the gap and the existing token foundation; medium on how much readers need dark mode because there is no usage data. This is uncalibrated.
- **Effort:** medium, touching `global.css` dark token overrides, `Html.astro` or `BaseHead.astro` for `color-scheme`, `MermaidLoader.astro` theme selection or dark variables, code contrast overrides, and full desktop and mobile screenshot verification.
- **Risk:** medium. The failure mode is low contrast on navy, lilac, code comments, focus rings, or diagrams, or a mixed light and dark surface. Keep the existing tokens as the light baseline and test all surfaces at both preferences.
- **Reversibility:** reversible.
- **Unknowns:** how Mermaid should react to system preference without a reload; whether hero and share images need dark variants (likely not for share images); whether `theme-color` meta is desirable.
- **What would change the ranking:** a user decision to stay light-only would remove it. Reader reports about night reading or accessibility review would raise it.

### 3. Replace the default Astro 404 with a dossier recovery page

- **Outcome:** A missing URL or stale draft link returns status 404 inside the shared dossier shell with clear links to Home, Work, About, Blog, Email, and Resume, instead of a stock dark Astro error screen.
- **Evidence:** `https://dierkens.dev/does-not-exist` and `https://dierkens.dev/404` return 404 with `<title>404: Not Found</title>` and inline Astro error styling, no header, footer, or navigation. The unpublished draft route returns 302 to `/404`. No `src/pages/404.astro` exists. Julia Evans and Will Larson return site-styled 404 pages with navigation.
- **Impact:** medium, because stale draft links, old shared URLs, and typos currently strand a hiring reader on an off-brand dead end with no contact path.
- **Confidence:** high on the current behavior from live responses and source listing; medium on how often 404s occur because no analytics exists. This is uncalibrated.
- **Effort:** small, adding `src/pages/404.astro` or an equivalent error response that uses the shared shell and keeps HTTP 404 status.
- **Risk:** low. The failure mode is returning 200 for missing paths, accidentally indexing the 404 page, or disrupting the existing draft redirect to `/404`. Verify status codes and noindex metadata.
- **Reversibility:** reversible.
- **Unknowns:** whether the draft redirect should keep targeting `/404` or redirect to `/blog/`; whether 404 should include a search or list of recent posts.
- **What would change the ranking:** analytics or logs showing almost no 404 traffic would lower it. Evidence of shared stale links would raise it.

### 4. Add a skip link to main content

- **Outcome:** Keyboard and screen-reader users can jump directly to each page's main content without tabbing through the wordmark, Work, About, Blog, and Email on every route.
- **Evidence:** `Main.astro:4-8` renders `<main class="site-main">` with no `id`. Live pages contain no skip link. Julia Evans and Brittany Chiang expose a skip link.
- **Impact:** medium low, because it improves keyboard navigation on every page, especially long posts, without changing the visual design for pointer users.
- **Confidence:** high on the absence; medium on how many hiring readers rely on keyboard bypass. This is uncalibrated.
- **Effort:** small, touching the shared shell in `Main.astro` or `Header.astro` and adding visually-hidden-until-focused styles in `global.css`.
- **Risk:** low. The failure mode is a visible skip link at rest, a missing target `id`, or a focus state that does not show on navy surfaces. Verify with keyboard navigation and both light and eventual dark tokens.
- **Reversibility:** reversible.
- **Unknowns:** whether the target should be `<main>` itself or a focusable content wrapper for consistent browser behavior.
- **What would change the ranking:** an accessibility audit or keyboard-user feedback would raise it. If the site receives an accessibility review finding deeper issues, this could fold into a broader accessibility ticket.

### 5. Reduce hero and share image weight

- **Outcome:** The Pulumi post hero loads a right-sized modern image on mobile and desktop, and the default share image is compressed or resized without visibly degrading preview text.
- **Evidence:** `pulumi-interpolate-hero.png` is 409 KB at 1200x600 and is served as a plain `<img>` with no `srcset` or modern format on `/blog/pulumi-interpolate/`. `og-default.png` is 454 KB at 1200x630 and is the default share image sitewide. Simon Willison serves `.webp` images and lazy-loaded images; Brittany Chiang uses `srcset` and lazy images. No field performance data exists.
- **Impact:** medium low, because it affects one post hero and social preview fetch weight rather than every page, and current page weight is not measured.
- **Confidence:** medium on file weight and markup from assets and live HTML; low on real user speed impact because there is no performance measurement. This is uncalibrated.
- **Effort:** small, touching public images, `BlogPost.astro` image markup, and any `BaseHead` or content references. Keep stable URLs or add redirects if paths change.
- **Risk:** low. The failure mode is broken social previews, blurry hero output, or cached old URLs. Validate image format support and preview rendering.
- **Reversibility:** reversible.
- **Unknowns:** whether Cloudflare image resizing or Polish is enabled; whether share previews should remain PNG for compatibility; what target dimensions and quality are acceptable.
- **What would change the ranking:** real LCP or social preview evidence would raise it. If the redesign's performance is already comfortable, this stays below higher-signal gaps.

## Ranking

1. **Complete post discovery metadata:** direct, verified correctness gap across every published post, with high impact on search and sharing and low risk. Tradeoff: it touches metadata and sitemap generation, so draft exclusion and canonical behavior need explicit verification.
2. **Honor system light and dark mode:** the only open issue, with tokens already designed for it, but wider surface area and higher contrast risk than metadata work. Tradeoff: needs full cross-surface dark verification to avoid mixed themes.
3. **Replace the default Astro 404:** small, low-risk fix with clear evidence that missing routes land on off-brand stock chrome. Tradeoff: lower frequency than site-wide metadata or theming work.
4. **Add a skip link:** tiny, standards-aligned accessibility gain on every route. Tradeoff: low visible impact for most readers, and an audit could reveal a larger accessibility batch.
5. **Reduce hero and share image weight:** concrete large files and a modern-image pattern, but no measured performance problem and only one hero-bearing post. Tradeoff: asset changes can affect social previews if not verified.

## Duplicates and already-solved work

- Open issue #2 is not solved and is candidate 2. No other issues are open. The PR scan returned no open pull requests.
- The design discovery `docs/discoveries/2026-12-19-site-design-direction.md` and PRs #43 through #49 shipped the visual system, page templates, token foundation, dead starter cleanup, and full light-theme verification. This pass does not re-propose a visual redesign.
- The hiring follow-up discovery `docs/discoveries/2026-12-19-hiring-surface-followups.md` and issues #15 through #24 shipped canonical site config, branded preview art, draft RSS filtering, ordered RSS dates, blog hiring surfaces, and the Work page. Those are not candidates. The sitemap omission, missing feed alternate link, and generic post metadata remain.
- `IDEAS.md` still carries stale unchecked items for `example.com`, placeholder preview art, `SocialLinks.astro`, missing issue-tracker setup, and the Work page. Those shipped or changed in #7 through #42 and are not re-ranked.
- The GitHub profile README was checked read-only through `gh api` on 2026-12-20. It already has a focused staff bio, Rise scope, open-source list, projects, and links to `dierkens.dev`, LinkedIn, and Bluesky, so an external profile rewrite is not a repo candidate.
- The draft `options-object-pattern.md` remains parked and unpublished. Analytics and UTM tracking remain parked and are not ranked.
- The 47 untracked design-run docs on `main` are a records follow-up, not a public-site candidate.

## Alternatives and non-goals

- **Cloudflare email obfuscation:** live HTML rewrites every `mailto:` into `/cdn-cgi/l/email-protection` and injects Cloudflare's email decoder script. This affects contact actions but requires a Cloudflare dashboard setting outside the repo, so it is recorded as an operational item and open question rather than a ranked code candidate.
- **README and repo documentation cleanup:** `apps/dierkens.dev/README.md` is still the Astro Starter Kit template, and `IDEAS.md` has stale lines. Worth a short maintenance pass, but not ranked against public hiring surfaces.
- **Analytics and conversion measurement:** parked in `IDEAS.md`. It would replace inference with data but is not proposed here.
- **New design direction or extra pages:** the redesign just shipped and passed verification. No evidence supports another visual pass now.
- **Tag routes or search:** prior design work intentionally kept tags as non-link labels. With four published posts, tag archives and site search do not have enough content to justify the surface.
- **Completing the draft post and Spanilla documentation:** both remain parked in `IDEAS.md`.

## Assumptions and open questions

- Assumption: repository health signals are the right lens because the request named no new goal. Validation: the user can choose a different focus at H1.
- Assumption: the site is the primary hiring surface where these plumbing and reading-experience gaps matter. Validation: check where referrals and applications land, which is unknown without analytics.
- Assumption: issue #2 still means system-driven preference, not a manual toggle. Validation: issue title and body explicitly say "Using the systems settings, apply a dark or light theme."
- Assumption: no Search Console or analytics data exists for impact sizing. Validation: none found in repo or prior discovery reports.
- Open question: is Cloudflare Email Address Obfuscation intentional, or should it be disabled so live contact links stay plain `mailto:` links without an injected decoder script?
- Open question: should the Pulumi hero move to a modern format and responsive sources while `og-default.png` stays PNG for preview compatibility?
- Open question: if a light or dark preference is selected, should Mermaid diagrams follow system changes live or on reload only?
- These questions do not block ranking or H1 selection.

## Selection

H1 selected all five candidates on 2026-12-20 for parallel tracks: complete post discovery metadata; system light and dark mode; dossier 404 recovery page; skip link; and reduced hero and share image weight. Discovery status is `active`. Next stage: `document`.
