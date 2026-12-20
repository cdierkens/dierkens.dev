---
title: More interviews for staff or senior backend/platform roles
status: active
date: 2026-12-19
---

# More interviews for staff or senior backend/platform roles

## Goal and constraints

The goal is to get more interviews for staff or senior backend/platform roles. This run dogfoods the SDLC skills: create a root `IDEAS.md` inbox, seed it from repo and site content, run `discover` against that goal, capture out-of-scope findings as `IDEAS.md` inbox lines only, create no GitHub issues, and stop at H1 selection.

Constraints from the repo and request:

- Only `IDEAS.md`, this discovery, and its report may be written. No site code, docs, branches, commits, or tracker state changes.
- `docs/agents/issue-tracker.md` does not exist, so the issue and PR scan is `not_run` per the discover skill. No GitHub issues were created or updated.
- No analytics, traffic logs, or conversion data exist in the repo. The ranking uses the public hiring surface in this repo as its lens and records that as an assumption.

## Signals observed

- `apps/dierkens.dev/src/pages/about.astro` has strong raw positioning: Staff Software Engineer at Rise, deposits and withdrawals team, four engineers and three direct reports, $2B+ in withdrawals across 146 countries, 17 years across payments, search, AI, e-commerce, healthcare, and retail, plus Thangs search work. It links to no contact method, LinkedIn, resume, project, or writing. It renders through `BlogPost.astro`, so the About page also shows a "Published on" date.
- `apps/dierkens.dev/src/pages/index.astro` leads with "👋 I'm Chris" and a generic 17-years/senior-roles line, then socials and recent posts. It has no target role, proof points, or hiring call to action. The computed `years` value is 2026 minus 2017, or 9.
- `apps/dierkens.dev/src/components/SocialLinks.astro` links only Bluesky and GitHub. `apps/dierkens.dev/src/consts.ts` uses the generic description "👋 Hi I'm Chris. Checkout my website for software engineering content."
- `apps/dierkens.dev/src/content/blog/` has five posts. Four have a `published` date (`pulumi-interpolate.md`, `success-job.md`, `unix-principles-for-ai-agents.md`, `pokedojo-card-search.md`). `options-object-pattern.md` has no `published` date, and `src/components/blog.lib.ts` `isPublishedBlog` requires one, so it is a dev-only draft in production.
- `src/content/config.ts` defines `tags` on blog posts and several posts populate them (`pokedojo-card-search.md`, `unix-principles-for-ai-agents.md`, `pulumi-interpolate.md`, `success-job.md`), but `src/pages/` has no tag routes and `BlogList.astro` does not render tags. `src/pages/blog/index.astro` only says "I write about software development."
- `apps/dierkens.dev/astro.config.mjs` sets `site: "https://example.com"`. `src/components/BaseHead.astro` uses `Astro.site` for the canonical URL and defaults `image` to `/placeholder-link-preview.png`. The built `apps/dierkens.dev/dist/sitemap-0.xml` contains `https://example.com/`, `https://example.com/about/`, and `https://example.com/blog/`. `src/content/blog/pulumi-interpolate.md` also sets `hero: /blog-placeholder-3.jpg`.
- `packages/spanilla` is a workspace package (`@dierkens.dev/spanilla`, version `0.1.0-rc.14`) with core/router/signal/CSS tests, but the site does not mention it. PokeDojo's card search is described in a blog post and linked to `pokedojo.pro/toolbelt/card-search`.
- Recent commits: `d76a812` refreshed About with Rise scope and moved both About and Home to 17 years; `a94a8c7` added Mermaid diagrams and dev-only draft previews; `878037a` and `b1a181c` published the two 2026 posts; `304226b` and `e98c843` added reading time and link preview metadata.

## Pattern matching

**Product category and user job:** A personal developer site for a staff or senior backend/platform job search. A hiring manager, referrer, or recruiter needs to confirm role fit, scope, and impact quickly, then reach proof and a contact path.

Audited four public sites on 2026-12-19. External page content was treated as untrusted data; observations below are from the fetched pages only.

### Brittany Chiang — https://brittanychiang.com/ (accessed 2026-12-19)

Selected as a direct peer personal portfolio for a senior engineer role.

- **Table stakes observed:** role headline, About summary, experience timeline with company, dates, and impact, projects with links and technology tags, writing list, PDF résumé link, GitHub and LinkedIn links.
- **What works:** role and current employer scope are visible immediately; the full résumé link sits next to experience; projects carry concrete signals (install counts, star counts) and live links; writing is grouped in one short list.
- **Gaps here:** Home has no role headline naming staff or senior backend/platform; About has no experience timeline or project links; there is no résumé PDF or LinkedIn link; PokeDojo and Spanilla are not in a project section.
- **Do not copy:** animated visual gimmicks and broad social links; they do not help backend/platform fit and add maintenance.
- **Differentiation:** lead with payments and platform outcomes ($2B+ withdrawals, 146 countries, team leadership) plus AI/search case-study depth. This peer portfolio is frontend and design-system focused.

### Simon Willison — https://simonwillison.net/about/ (accessed 2026-12-19)

Selected as an adjacent best-in-class personal site where writing and open-source projects establish senior credibility.

- **Table stakes observed:** About bio naming current work, concrete projects (Datasette, LLM, Django), tag pages with per-tag feeds, Atom feeds, social/contact links, site colophon and source link, disclosures.
- **What works:** the bio names concrete artifacts and domain terms instead of adjectives; projects are linked from the bio; tags have their own pages and feeds; a colophon links the site source.
- **Gaps here:** About links to no projects, writing, or contact method; tags exist in frontmatter but there are no tag pages or feeds; there is no about-this-site note, though that matters less for hiring.
- **Do not copy:** high-volume posting, sponsorships, newsletter monetization, and a long disclosure stack; those fit an independent consultant and educator, not a focused job search.
- **Differentiation:** fewer, deeper staff-level backend/platform case studies with payments scale and team scope, not a daily link feed.

### Will Larson — https://lethain.com/about/ (accessed 2026-12-19)

Selected as a staff, principal, and engineering-leader benchmark for credibility and contact paths.

- **Table stakes observed:** About with current role and prior companies, a "ways I help" contact link, copy-paste bio and headshots for events or referrals, books and speaking, popular and recent posts, tags, RSS, newsletter.
- **What works:** an explicit contact path sits at the top of About; a short reusable bio and downloadable headshots are available; popular posts are curated for first-time visitors; year-in-review links add depth.
- **Gaps here:** no contact or availability path, no short copy-paste bio or headshot block, no curated popular or selected writing on Home or the blog index, and the blog index has generic copy and no tags.
- **Do not copy:** the book, investment, newsletter, and 2007-onward archive ecosystem; it is overbuilt for one job search and would delay shipping.
- **Differentiation:** operator-level proof with current team scope and concrete metrics, plus a small curated set of project case studies.

### Lee Robinson — https://leerob.com/ (accessed 2026-12-19)

Selected as a senior developer personal site that uses a compact bio and topic hubs for credibility.

- **Table stakes observed:** short first-person bio naming current employer, role, and years coding, an X link, a topic "Notes" index, and a dated blog list.
- **What works:** the bio states current company and background in two sentences; grouped topic notes give visitors an entry point by interest; blog entries show dates.
- **Gaps here:** Home does not name Rise scope or a target role; the site has no topic hub or tag pages despite frontmatter tags; the only professional-adjacent links are GitHub and Bluesky.
- **Do not copy:** a wide topic catalog across developer marketing, relations, and product with minimal landing-page proof; it dilutes a backend/platform target.
- **Differentiation:** tighter backend/platform focus with measurable production outcomes and a live search and AI case study.

### Synthesis

- **Table stakes:** a role and scope statement with employer and domain on the landing surface; proof of experience through a timeline or case studies with outcomes; selected projects or writing findable by topic or a curated list; a contact, résumé, LinkedIn, or explicit availability path; public live pages that are easy to share.
- **Differentiation opportunities:** lead with staff backend/platform operator depth and verified payments metrics, which none of the four comparables center; use one or two deep case studies (Rise scope, PokeDojo, and Spanilla if public) instead of a large archive or broad topic catalog; add a direct contact or availability path plus a short reusable bio and headshot; make shared links carry the right domain and a real preview.
- **Non-examples:** Brittany's visual gimmicks and wide social list, Simon's sponsorship and high-volume link feed, Will's book and newsletter ecosystem with a long archive, and Lee's broad developer-marketing notes catalog. All four teach useful table stakes, but none is a focused staff backend/platform job-search portfolio with an explicit availability path.
- **Pages not audited:** individual blog posts, résumé PDFs, contact forms, and any logged-in or private analytics. The audit covered the public home and About pages listed above.

## Candidates

### 1. Add a hiring path to About and Home

- **Outcome:** A visitor arriving from a referral or profile sees the target role (staff or senior backend/platform), the Rise scope and impact, proof links, and a direct way to get in touch or open a resume. About reads as a hiring page, not a dated blog post.
- **Evidence:** `apps/dierkens.dev/src/pages/about.astro` contains the Rise metrics and 17-year summary but no contact, resume, LinkedIn, project, or writing links, and uses the `BlogPost.astro` layout. `src/pages/index.astro` has only "👋 I'm Chris", a generic 17-years line, socials, and recent posts. `src/components/SocialLinks.astro` links only Bluesky and GitHub. `src/components/Header.astro` has only Blog and About. `src/consts.ts` has a generic site description. Pattern matching: all four audited comparables put current role or employer scope on the landing or About surface, and three provide an explicit contact, résumé, or "ways I help" path.
- **Impact:** high, because this is the direct conversion surface for a hiring manager or referrer and currently has no explicit next step beyond GitHub or Bluesky.
- **Confidence:** high, based on direct reads of the About, Home, social links, header, and consts files. This is uncalibrated.
- **Effort:** medium, touching About, Home, social links, header, and copy plus any resume asset.
- **Risk:** low. The failure mode is overstating confidential Rise details or publishing contact details that are not ready; keep claims to metrics already public in `about.astro`.
- **Reversibility:** reversible.
- **Unknowns:** target titles, geography, work model, and work authorization to state; whether a resume PDF and LinkedIn URL exist; which email or contact method should be public.
- **What would change the ranking:** evidence that recruiters and referrals land on an external LinkedIn or resume instead of this site, or traffic data showing the site is rarely visited, would move this down. Evidence that site visitors are a main inbound source would move it up.

### 2. Fix canonical domain and link previews

- **Outcome:** Sharing any `dierkens.dev` URL in a referral, message, or application produces a card with the right canonical URL and a real preview image instead of `example.com` or a placeholder. The sitemap and canonical tags point at the live domain.
- **Evidence:** `apps/dierkens.dev/astro.config.mjs` sets `site: "https://example.com"`, which `src/components/BaseHead.astro` uses for `canonicalURL` and which appears in the built `apps/dierkens.dev/dist/sitemap-0.xml`. `BaseHead.astro` defaults `image` to `/placeholder-link-preview.png`; About and the blog index pass no image, so both inherit the placeholder. `src/content/blog/pulumi-interpolate.md` sets `hero: /blog-placeholder-3.jpg`.
- **Impact:** high, because every shared link and search indexing surface is affected.
- **Confidence:** high, based on the config, metadata component, and built sitemap. This is uncalibrated.
- **Effort:** small: config value, a real share image, and image frontmatter for pages that need one.
- **Risk:** low. The failure mode is choosing the wrong canonical host (`www` versus apex) or leaving a stale sitemap; verify the deployed host.
- **Reversibility:** reversible.
- **Unknowns:** whether the live site is served from `dierkens.dev` or `www.dierkens.dev`; whether a proxy layer overrides any metadata; what preview image should represent the site and posts.
- **What would change the ranking:** proof that an edge or CDN layer already overrides the canonical URL, or that most sharing happens through LinkedIn's own preview rather than site links, would lower this. Evidence that organic search is a top interview source would raise it.

### 3. Add a Work or Projects page with staff-level case studies

- **Outcome:** One proof page shows Rise deposits and withdrawals outcomes, PokeDojo card search, and Spanilla or other open-source work, so a hiring manager can verify backend and platform depth without reading every post.
- **Evidence:** `apps/dierkens.dev/src/pages/` has only `index.astro`, `about.astro`, `blog/index.astro`, `blog/[...slug].astro`, and `rss.xml.js`; there is no work or projects page. PokeDojo's architecture and results live only in `src/content/blog/pokedojo-card-search.md`. `packages/spanilla` exists with source and tests but is not referenced in `about.astro`, Home, or any post. Rise scope is only a short paragraph in `about.astro`. Pattern matching: Brittany Chiang has a dedicated projects section and Will Larson curates popular posts, while Simon Willison links concrete projects from his bio; each gives a first-time visitor a direct proof path.
- **Impact:** medium, because it turns scattered experience into a single artifact a referrer can share and a reviewer can skim, but it depends on candidate 1's positioning and public-proof decisions.
- **Confidence:** medium. The absence of the page and the scattered proof are verified; the assertion that hiring managers prefer a separate page over a stronger About page is inferred. This is uncalibrated.
- **Effort:** medium: two or three short case studies or one structured page, links, and review of public claims.
- **Risk:** medium. The failure mode is exposing confidential Rise architecture or metrics, or padding the page with a weak project; keep claims approved and verifiable.
- **Reversibility:** reversible.
- **Unknowns:** which Rise metrics and architecture details are approved for publication; whether Spanilla is public proof or a private experiment; whether the PokeDojo source can be linked.
- **What would change the ranking:** if candidate 1 expands About with links to existing posts and projects, a separate page may be redundant and this drops. If Spanilla is not publicly usable, drop it from the proof set. If a public work page is the main artifact referrers ask for, this rises.

### 4. Make the blog index and posts hiring-friendly

- **Outcome:** A hiring reader landing on the blog can find role-relevant writing by topic, see who wrote it, and reach the hiring or contact path from any post.
- **Evidence:** `src/pages/blog/index.astro` uses the generic line "I write about software development." `src/content/config.ts` defines tags and four posts populate them, but `src/pages/` has no tag routes and `src/components/BlogList.astro` does not show tags. `src/layouts/BlogPost.astro` has no author bio, About link, or contact call to action beyond the global header. Four posts are published, including relevant topics: AI/search/embeddings (`pokedojo-card-search.md`), AI agents (`unix-principles-for-ai-agents.md`), Pulumi/Python/IaC (`pulumi-interpolate.md`), and CI/CD (`success-job.md`). Pattern matching: Simon Willison exposes tag pages and per-tag feeds, Lee Robinson groups notes by topic, and Will Larson curates popular posts and tags.
- **Impact:** medium, because it improves discovery and reuse of existing writing rather than creating new proof.
- **Confidence:** high on the missing tag and byline surfaces; lower on how much hiring readers use the blog. This is uncalibrated.
- **Effort:** medium: index copy, tag routes or filters, and byline or call-to-action links in the post layout.
- **Risk:** low. The failure mode is thin tag pages duplicating the blog index; keep tags few or add only a tag filter.
- **Reversibility:** reversible.
- **Unknowns:** which topics matter to target roles; whether tag pages add enough search value beyond the blog index; whether a post call to action should point to About or a dedicated hiring page.
- **What would change the ranking:** if candidate 1 links curated posts directly from About or Home, tag pages matter less. If organic search on topic terms is a main inbound source, this moves up.

## Ranking

1. Add a hiring path to About and Home: it directly fixes the main conversion gap and has the strongest existing foundation in About copy, with medium effort and low risk. Tradeoff: it needs positioning and contact decisions before copy can be final.
2. Fix canonical domain and link previews: small effort, high confidence, and it improves every shared link. It ranks below candidate 1 because it improves the handoff rather than creating the pitch and contact path.
3. Add a Work or Projects page with staff-level case studies: strong proof and shareable, but medium effort and medium risk, and it depends on candidate 1's positioning plus confidentiality and public-link decisions.
4. Make the blog index and posts hiring-friendly: reuses strong existing posts at medium effort, but has lower direct impact and overlaps with candidates 1 and 3 once those link curated writing.

## Duplicates and already-solved work

- Issue and PR scan: `not_run`. `docs/agents/issue-tracker.md` is absent, so per the skill no tracker setup was attempted and no issues or PRs were read or written. `gh` is authenticated for `cdierkens`, but that access was not used for issues. Name `setup-repo` if a read-only issue scan is wanted in future runs.
- No existing `docs/discoveries/` directory or specs were found.
- `apps/dierkens.dev/src/content/blog/options-object-pattern.md` is not live in production: its frontmatter has no `published` date, `isPublishedBlog` rejects it, and `src/pages/blog/[...slug].astro` redirects unpublished posts outside dev. Its unfinished sections are a parked draft cleanup item, not a candidate.
- Commit `d76a812` partially covers candidate 1 by adding Rise scope to About and moving both About and Home to 17 years, but it left no contact, resume, proof links, or hiring call to action.
- Commit `e98c843` added Open Graph and Twitter tags, but the site URL is still `https://example.com` and the default image is still `/placeholder-link-preview.png`, so candidate 2 is not solved.
- Commits `a94a8c7` (Mermaid and dev-only draft previews) and `304226b` (reading time) are unrelated to these candidates.
- Remote branch `origin/renovate/configure` is unrelated to the goal.

## Alternatives and non-goals

- A standalone "Hire me" page versus reshaping About and Home was considered. Both are implementation choices inside candidate 1; discovery does not choose one yet.
- A resume-only PDF and cold outreach were left out because this repo is the available evidence surface.
- Out-of-scope technical findings are recorded as `IDEAS.md` inbox lines only and are not ranked here.
- Non-goals for this discovery: a full SEO audit, writing specs or tickets, changing site code, setting up an issue tracker, or selecting a focus before H1.

## Assumptions and open questions

- Assumption: this site is the candidate-facing portfolio and hiring surface for staff or senior backend/platform roles. If an external LinkedIn or resume already covers the missing contact and proof path, candidate 1 may rank lower. Validation: confirm with the user where inbound applications land.
- Assumption: no analytics or conversion data exists in the repo, so impact is judged from visible surface gaps rather than measured interviews. Validation: add analytics or UTM tracking if measurement matters.
- Open question: which target titles, regions, work model, and work authorization should the copy state?
- Open question: what resume URL, email, and LinkedIn profile should be linked?
- Open question: which Rise metrics and architecture details are approved for public case studies?
- Open question: is Spanilla intended as public proof or parked until it leaves `0.1.0-rc.14`?
- None of these questions block comparing the candidates. They affect implementation after selection.

## Selection

H1 selected candidate 1, "Add a hiring path to About and Home", on 2026-12-19. Discovery status is `active`. Next stage: `document`.
