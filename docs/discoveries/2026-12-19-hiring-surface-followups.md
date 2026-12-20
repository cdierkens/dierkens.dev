---
title: Fix sharing metadata, feed correctness, and hiring paths around the blog
status: active
date: 2026-12-19
---

# Fix sharing metadata, feed correctness, and hiring paths around the blog

## Goal and constraints

The goal is to choose the next unit of work on `dierkens.dev` that helps staff or senior full-stack, backend, and platform roles lead to more interviews. The first hiring-path slice shipped, so this pass compares the remaining public hiring surfaces and site plumbing.

Constraints:

- Only this discovery and its report may be written. No site code, existing docs, issues, labels, branches, or commits are changed.
- `docs/agents/issue-tracker.md` exists. The open issue and PR scan ran read-only through `gh`.
- The repo has no analytics, traffic logs, or conversion data, so impact is judged from public page evidence and comparable sites. That lens is an assumption.
- The earlier discovery at `docs/discoveries/2026-12-19-staff-backend-platform-interviews.md` remains active and is not rewritten. Its selected candidate shipped through issues #7, #8, and #9 and commits `b8290d0`, `bed2c24`, and `ff99131`.
- Public copy avoids em dashes. Position remains full-stack with backend and platform depth, remote in the US, authorized without sponsorship. Spanilla stays unlinked until public proof is approved.

## Signals observed

- `apps/dierkens.dev/astro.config.mjs:16` still sets `site: "https://example.com"`. `src/components/BaseHead.astro:8` builds the canonical URL from `Astro.site`, so live pages emit `https://example.com/...` while `og:url` uses the real request URL, `https://dierkens.dev/...`.
- On 2026-12-19, live requests to `https://dierkens.dev/`, `/blog/`, and `/blog/pulumi-interpolate/` all returned `<link rel="canonical" href="https://example.com/...">`. The built `apps/dierkens.dev/dist/sitemap-0.xml` lists only `https://example.com/` URLs: `/`, `/about/`, and `/blog/`.
- Live `https://dierkens.dev/rss.xml` links the channel and every item to `https://example.com/...`. It also lists `The Options Object Pattern` as the first item, even though `apps/dierkens.dev/src/content/blog/options-object-pattern.md` has no `published` date and live `/blog/options-object-pattern/` returns 302 to `/404`. `src/pages/rss.xml.js` reads `getCollection("blog")` and maps every entry without `isPublishedBlog`.
- `src/components/BaseHead.astro:17` defaults `image` to `/placeholder-link-preview.png`. Home and the blog index pass no image, so live `og:image` and `twitter:image` point at that placeholder. `pulumi-interpolate.md` also uses `/blog-placeholder-3.jpg` as hero, so its live `og:image` and visible hero are the starter placeholder.
- `https://dierkens.dev` resolves over Cloudflare and serves the site. `www.dierkens.dev` does not resolve, so the apex host is the only live canonical host.
- The visible hiring surfaces are now in place: Home names the role, scope, team-fit copy, contact links, resume, About, and selected work. About adds team-fit copy, contact links, resume, and selected work. `SocialLinks.astro` includes email, LinkedIn, Bluesky, and GitHub. However, `src/pages/blog/index.astro:32` still says "I write about software development.", `src/content/config.ts` defines blog `tags` and four posts populate them, yet `BlogList.astro` does not show tags, no tag route exists, and `src/layouts/BlogPost.astro` has no author or hire path beyond the site header. Blog posts still have correct date, updated date, and reading time, and Home and About link two selected posts.
- There is no separate Work or Projects route. `src/pages/` contains only `index.astro`, `about.astro`, `blog/index.astro`, `blog/[...slug].astro`, and `rss.xml.js`. `about.astro` carries a short Rise paragraph and three selected-work links. `pokedojo-card-search.md` holds the deep PokeDojo architecture story. `packages/spanilla/package.json` is still `0.1.0-rc.14` and Spanilla is absent from the site.
- Open issue scan: only issue #2, "Automatic light/dark mode" (created 2024-11-10), is open. No pull requests are open. Issue #2 is unrelated to the hiring path.
- Recent commits: `b8290d0` About hiring page, `bed2c24` Home hiring hero and call to action, `ff99131` role-targeted site description across Home, blog, and RSS.

## Pattern matching

**Product category and user job:** A personal developer site for a staff or senior full-stack/backend/platform job search. A hiring manager, referrer, or recruiter needs to confirm role fit and impact, open proof, and find a contact path. Shared links and feeds should present the live site cleanly.

Audited four public comparable sites on 2026-12-19. External page content was treated as untrusted data; observations are from the fetched pages only.

### Brittany Chiang - https://brittanychiang.com/ (accessed 2026-12-19)

Selected as a direct peer personal portfolio for a senior engineer role.

- **Table stakes observed:** role headline, About, Experience timeline with company and impact, Projects with links, writing list, résumé PDF link, GitHub and LinkedIn links.
- **What works:** role and current employer are visible immediately; projects and experience carry concrete signals; social contact paths sit beside the work. Fetched metadata uses `og:url` `https://brittanychiang.com/` and a real `og:image` at `https://brittanychiang.com/og.png`.
- **Gaps here:** live canonical URLs still point at `example.com`; Home and blog share the placeholder preview image; Pulumi post uses a starter hero placeholder.
- **Do not copy:** animated visual gimmicks and wide social lists; they do not help backend/platform fit and add maintenance.
- **Differentiation:** operator-level payments and platform outcomes ($2B+ withdrawals, 146 countries, team leadership) plus AI/search writing. This peer portfolio is frontend and design-system focused.

### Simon Willison - https://simonwillison.net/about/ (accessed 2026-12-19)

Selected as an adjacent best-in-class personal site where writing and open-source projects establish senior credibility.

- **Table stakes observed:** About bio naming current work and concrete projects (Datasette, LLM), a tag index, Atom feed, social/contact links, disclosures.
- **What works:** the bio links concrete artifacts instead of adjectives; tags have a browsable index and their own feeds; the About page declares `og:type=article` and an `og:url` matching the live URL.
- **Gaps here:** blog tags exist in frontmatter but are not rendered or routable; blog index copy is still generic; posts have no author or hiring call to action.
- **Do not copy:** high-volume posting, sponsorships, newsletter monetization, and a long disclosure stack; those fit an independent consultant and educator, not a focused job search.
- **Differentiation:** fewer, deeper staff-level case studies with payments scale and team scope, not a daily link feed.

### Will Larson - https://lethain.com/about/ (accessed 2026-12-19)

Selected as a staff, principal, and engineering-leader benchmark for credibility and contact paths.

- **Table stakes observed:** About with current role and prior companies, a "ways I help" contact path, books and speaking, Popular and Tags links, RSS/feed, newsletter.
- **What works:** a clear next step sits at the top of About; Popular and Tags give first-time readers an entry point; metadata uses a real author image at `https://lethain.com/static/author.png`.
- **Gaps here:** no dedicated Work or case-study page; blog index has no curated selected or popular group; blog tags are not surfaced.
- **Do not copy:** the book, investment, newsletter, and long archive ecosystem; it is overbuilt for one job search.
- **Differentiation:** operator-level proof with current team scope and concrete metrics, plus a small curated set of project case studies.

### Lee Robinson - https://leerob.com/ (accessed 2026-12-19)

Selected as a senior developer personal site that uses a compact bio and topic hubs for credibility.

- **Table stakes observed:** short first-person bio naming current employer, role, and years; topic hubs for AI, developer experience, and other themes; grouped dated writing.
- **What works:** the bio states current company and background in two sentences; topic hubs give readers an entry point by interest; the served page declares canonical `https://leerob.com` and a real generated `opengraph-image.png`.
- **Gaps here:** no topic hub or tag pages despite frontmatter tags; blog index generic copy; no work page beyond About's selected work list.
- **Do not copy:** a wide topic catalog across developer marketing, relations, and product with minimal landing-page proof; it dilutes a backend/platform target.
- **Differentiation:** tighter backend/platform focus with measurable production outcomes and a live search and AI case study.

### Synthesis

- **Table stakes:** canonical and share metadata that resolves to the live host with a real preview image; a feed that lists only published material with live links; a role and scope statement on the landing surface; proof findable through selected work or topics; a contact or hire path within one click from hiring surfaces.
- **Differentiation opportunities:** lead with staff full-stack/backend/platform operator depth and verified payments metrics; keep proof curated around Rise scope, PokeDojo, and only publicly approved work; make shared links and feed items carry the right domain and real art.
- **Non-examples:** Brittany's visual gimmicks and wide social list, Simon's sponsorship and high-volume link feed, Will's book and newsletter ecosystem with a long archive, and Lee's broad developer-marketing notes catalog. All four teach useful table stakes, but none is a focused staff full-stack/backend/platform job-search portfolio.
- **Pages not audited:** individual blog post layouts, résumé PDFs, contact forms, and any logged-in or private analytics. The audit covered the public home and About pages listed above, plus our own live Home, About, blog index, Pulumi post, RSS, and sitemap for repo evidence.

## Candidates

### 1. Fix canonical domain and link previews

- **Outcome:** Any shared `dierkens.dev` URL carries a canonical link on the live domain, a real preview image instead of a starter placeholder, and a sitemap and feed that point at `https://dierkens.dev`. The Pulumi post uses real art instead of `blog-placeholder-3.jpg`.
- **Evidence:** `apps/dierkens.dev/astro.config.mjs:16` sets `site` to `https://example.com`; `src/components/BaseHead.astro:8` uses it for the canonical URL; live Home, blog, and Pulumi pages returned canonical `https://example.com/...`; `dist/sitemap-0.xml` contains only `example.com` URLs; live `/rss.xml` links channel and items to `example.com`. `BaseHead.astro:17` defaults preview image to `/placeholder-link-preview.png`; Home and blog index inherit it; `pulumi-interpolate.md` sets `hero: /blog-placeholder-3.jpg`, and live Pulumi `og:image` and hero both serve that placeholder. `https://dierkens.dev` is live and `www.dierkens.dev` does not resolve, so the apex host is confirmed. Comparable sites serve canonical or `og:url` with their live host and a real preview image.
- **Impact:** high, because every shared link, search canonical signal, sitemap entry, and current feed URL is wrong or uses starter art.
- **Confidence:** high, based on direct source reads, built sitemap, live HTTP responses across pages, and DNS checks. This is uncalibrated.
- **Effort:** small, touching `astro.config.mjs`, preview image assets, `BaseHead.astro` if image behavior needs adjustment, and `pulumi-interpolate.md`.
- **Risk:** low. The failure mode is choosing a canonical host that disagrees with the deployment domain or leaving a stale sitemap; the live apex already resolves and `www` does not. Keep the generated preview art aligned with the approved role wording.
- **Reversibility:** reversible.
- **Unknowns:** what preview art should look like, whether one site-wide image is enough or posts need per-post images, and whether `og:type=article` on blog posts should be included with this metadata cleanup.
- **What would change the ranking:** evidence that an edge proxy already rewrites canonical tags or that most sharing happens on LinkedIn with native previews rather than site links would lower this. Live responses show no edge rewrite.

### 2. Keep unpublished drafts out of the RSS feed

- **Outcome:** `/rss.xml` lists only published posts, in a clear order, with working live links and dates. The unfinished Options Object Pattern draft is not advertised to subscribers and does not hand them a 302 to `/404`.
- **Evidence:** `apps/dierkens.dev/src/pages/rss.xml.js` reads `getCollection("blog")` and maps every post without `isPublishedBlog`. Live `/rss.xml` lists `The Options Object Pattern` as its first item and links `/blog/options-object-pattern/`; that route returns 302 to `/404` because `options-object-pattern.md` has no `published` date and other routes filter through `isPublishedBlog`. The live feed items also lack dates. Fixing candidate 1 repairs the `example.com` host in feed links, but does not remove the draft.
- **Impact:** medium, because the public feed advertises unfinished content and dead links to subscribers and feed readers.
- **Confidence:** high, based on source read, live feed response, and live route status. This is uncalibrated.
- **Effort:** small, touching `src/pages/rss.xml.js` and reusing `isPublishedBlog`; sorting and date handling are local changes.
- **Risk:** low. The failure mode is an overly broad filter that drops all posts; verify the feed item count matches the published blog list.
- **Reversibility:** reversible.
- **Unknowns:** whether any feed readers subscribe today, whether items should emit `pubDate` from `published` or `updated`, and whether draft previews in dev affect the feed.
- **What would change the ranking:** evidence that no one uses the feed, or a deployed edge rule stripping draft items, would lower this. A complete fix for canonical feed links stays in candidate 1.

### 3. Make the blog index and posts work for hiring readers

- **Outcome:** A hiring reader landing on the blog sees what Chris writes about, can scan by topic, and can reach the hiring or About path from a post. The index no longer says only "I write about software development."
- **Evidence:** `src/pages/blog/index.astro:32` has the generic line. `src/content/config.ts` defines `tags`, and four published posts populate them (`pokedojo-card-search.md`, `unix-principles-for-ai-agents.md`, `pulumi-interpolate.md`, `success-job.md`), but `BlogList.astro` does not render tags and no tag route exists. `src/layouts/BlogPost.astro` has no author or hiring block beyond the shared header. Home and About now link two selected posts, so the remaining gap is browsing and handoff. Comparable sites use tag pages, topic hubs, or curated popular lists, and post pages declare content metadata.
- **Impact:** medium, because it improves discovery and reuse of existing staff-level writing rather than creating new proof.
- **Confidence:** high on the missing tag and byline surfaces; lower on how much hiring readers use the blog. This is uncalibrated.
- **Effort:** medium, touching `blog/index.astro`, `BlogList.astro`, `BlogPost.astro`, and either tag routes or a filter, plus copy.
- **Risk:** low. The failure mode is thin tag pages duplicating the blog index; keep tags few or use a filter and avoid overbuilding an archive.
- **Reversibility:** reversible.
- **Unknowns:** which topics matter to target roles, whether tag pages add enough value beyond a filter, and whether the post call to action should point to About, Home's hiring section, or a future Work page.
- **What would change the ranking:** analytics showing no hiring traffic reaches the blog or selected posts would lower this. If organic search on topic terms is a main inbound source, it moves up.

### 4. Add a Work or Projects page with staff-level case studies

- **Outcome:** One proof page lets a hiring manager verify backend and platform depth without reading every post: Rise deposits and withdrawals outcomes, PokeDojo card search architecture, and only publicly approved additional work.
- **Evidence:** `src/pages/` has no work or projects route. Rise scope is a short paragraph and three selected-work links in `about.astro`; PokeDojo's deep architecture story lives only in `src/content/blog/pokedojo-card-search.md`; `packages/spanilla/package.json` is `0.1.0-rc.14` and Spanilla is not linked from the site. Comparable portfolios have a dedicated projects section, curated popular list, or explicit ways-to-help page.
- **Impact:** medium, because it turns scattered proof into a shareable artifact, but About and Home already point to concrete proof after #7 and #8.
- **Confidence:** medium. The missing page and scattered proof are verified; the claim that a separate page beats the current About list is inferred. This is uncalibrated.
- **Effort:** medium, touching a new route, navigation and proof links, plus reviewed case-study copy.
- **Risk:** medium. The failure mode is exposing confidential Rise architecture or metrics, or padding the page with weak or not-yet-public projects. Keep claims approved and link Spanilla only after public proof is approved.
- **Reversibility:** reversible.
- **Unknowns:** which Rise metrics and architecture details are approved for case studies, whether Spanilla is public proof yet, and whether a separate page is worth it now that About has selected work.
- **What would change the ranking:** evidence that About's selected work is already the main proof referrers use would lower this. A public Spanilla release or a request from recruiters for one shareable work link would raise it.

## Ranking

1. Fix canonical domain and link previews: high impact on every shared link, feed, and sitemap entry, with high confidence and small effort. Tradeoff: it needs a real preview art decision before copy can be final.
2. Keep unpublished drafts out of the RSS feed: small, direct correctness fix with live evidence of an unfinished draft in the public feed. It ranks below candidate 1 because candidate 1 affects shared links and search more broadly, and candidate 1 fixes the feed's `example.com` links.
3. Make the blog index and posts work for hiring readers: reuses existing strong writing at medium effort and low risk, but its impact is narrower now that Home and About link selected posts.
4. Add a Work or Projects page with staff-level case studies: strong potential proof and shareable, but medium effort and risk, and it overlaps with the selected-work list already shipped on About and Home.

## Duplicates and already-solved work

- Issue and PR scan ran read-only through `docs/agents/issue-tracker.md`. `gh issue list --state open` returned only issue #2, "Automatic light/dark mode", created 2024-11-10 and unrelated to this hiring goal. `gh pr list --state open` returned no open pull requests.
- Earlier discovery `docs/discoveries/2026-12-19-staff-backend-platform-interviews.md` selected "Add a hiring path to About and Home". That work shipped in PR #10 (`b8290d0`), PR #11 (`bed2c24`), and PR #12 (`ff99131`); issues #7, #8, and #9 are closed. Its old candidate 1 is excluded. The old file remains active and is not rewritten.
- `IDEAS.md` still has unchecked lines for "Rework About and Home" and "Add LinkedIn and email to SocialLinks.astro", and a stale note that `docs/agents/issue-tracker.md` is missing. Those are already solved by #7 and #8 and by repo setup, so they are excluded.
- Commit `e98c843` added Open Graph and Twitter card tags, but the live canonical is still `https://example.com/...` and the default preview is still `/placeholder-link-preview.png`, so candidate 1 is not solved.
- Commit `304226b` added reading time to the blog list. It did not add tag surfaces or post author/hire paths, so candidate 3 is not solved.
- `apps/dierkens.dev/README.md` is still the Astro starter template, and `src/styles/global.css` and `Header.astro` contain old placeholder-era styling. Those are maintenance cleanup, not ranked candidates for this goal.

## Alternatives and non-goals

- Out-of-scope maintenance from `IDEAS.md`: dead `.social-links` rules in `Header.astro`, the `astro check` OOM when generated `dist/` exists, unused placeholder images in `public/`, `BaseHead.astro` emitting `og:type=website` on posts, and the Spanilla `prepack`/`postpack` scripts. These do not directly improve hiring conversion and are left out; the `og:type` and unused-asset cleanup could ride along with candidate 1 if it stays small.
- Broader "work in public" upleveling across PokeDojo, GitHub profile/README, LinkedIn, and DEV.to is a separate track outside this repo's evidence and is not ranked here.
- Open issue #2 automatic light/dark mode is a valid reader-experience feature but not tied to the hiring goal.
- Finishing the parked `options-object-pattern.md` draft, adding analytics or UTM tracking, and building Spanilla docs are parked in `IDEAS.md` and not candidates here.

## Assumptions and open questions

- Assumption: `dierkens.dev` is a candidate-facing portfolio and hiring surface for staff or senior full-stack/backend/platform roles. Validation: confirm where referrals and applications land.
- Assumption: impact is inferred from visible page gaps and comparable public sites because the repo has no traffic or conversion data. Validation: add analytics or UTM tracking and compare inbound sources with interviews.
- Assumption: the live apex `https://dierkens.dev` is the intended canonical host because it serves the site and `www.dierkens.dev` does not resolve. Validation: check Cloudflare Pages custom-domain settings before changing config.
- Open question: what preview art should replace `/placeholder-link-preview.png` and `/blog-placeholder-3.jpg`, and should posts get individual images?
- Open question: is Spanilla public proof yet for a future Work page?
- These questions affect implementation after selection and do not block comparing candidates.

## Selection

H1 selected all four candidates on 2026-12-19 for parallel tracks: canonical domain and link previews; RSS draft filtering; blog index and post hiring paths; and a Work or Projects page. Discovery status is `active`. Next stage: `document`.
