---
title: Add a hiring path to About and Home
status: active
date: 2026-12-19
---

# Add a hiring path to About and Home

## Selected discovery

Selected discovery: `docs/discoveries/2026-12-19-staff-backend-platform-interviews.md`. Candidate 1, "Add a hiring path to About and Home", was selected at H1 on 2026-12-19 and recorded under `## Selection` of that active discovery. The discovery's Pattern matching section audits four comparable developer sites accessed 2026-12-19.

## Problem and current state

A hiring manager, referrer, or recruiter landing on Home or About can read strong Rise scope and impact, but there is no explicit hiring path. Home opens with a generic greeting and a tenure line, then offers only Bluesky and GitHub plus recent posts. About has the Rise metrics and Thangs search history but no contact, resume, LinkedIn, project, or writing links; it also renders through the blog post layout, so it shows a "Published on" date as if it were a dated post. The shared header only links Blog and About, and its social links use `hidden md:flex`, so they disappear below Tailwind's 768px `md` breakpoint while the nav stays; Footer's social links stay visible. The site description is generic and does not name staff backend or platform work.

The active discovery's pattern matching found that comparable staff and senior developer sites put role or employer scope, proof, and a contact, résumé, or "ways I help" path on the landing or About surface. This brief covers the selected candidate only: adding that hiring path to About and Home, including shared contact links and copy where needed, and fixing About's dated-blog presentation so it reads as a hiring page rather than a dated post. It does not cover the Work page candidate, blog tag pages, or the canonical domain fix.

## Verified evidence

- `apps/dierkens.dev/src/pages/about.astro:5-9` sets the page title to "About Me", the meta description to "Staff Software Engineer, backend and platform, payments infrastructure, AI developer tooling", and a fixed published date, and wraps content in `BlogPost.astro`.
- `apps/dierkens.dev/src/pages/about.astro:10-17` carries the Rise scope: Staff Software Engineer, deposits and withdrawals team, four engineers and three direct reports, $2B+ in withdrawals across 146 countries, 17 years, and AI developer tooling.
- `apps/dierkens.dev/src/pages/about.astro:19-25` describes Thangs.com backend search and semantic search work.
- `apps/dierkens.dev/src/pages/about.astro:27-33` closes with a generic passion and learning paragraph that does not name a target role or next step.
- `apps/dierkens.dev/src/pages/about.astro:1-34` contains no anchor tags, so no contact, résumé, LinkedIn, project, or writing links exist on About.
- `apps/dierkens.dev/src/pages/index.astro:14` computes `years` as the current year minus 2017, which is 9 in 2026, separate from the "17 years of experience" text in the hero.
- `apps/dierkens.dev/src/pages/index.astro:32-39` renders the hero "👋 I'm Chris" and the generic 17-years/senior-roles sentence, with no target role, proof point, or call to action.
- `apps/dierkens.dev/src/pages/index.astro:42-53` renders only the Socials block and Recent Blog Posts plus a link to the blog.
- `apps/dierkens.dev/src/components/SocialLinks.astro:5-31` links only Bluesky (`dierkens.dev`) and GitHub (`cdierkens`), with no LinkedIn, email, or résumé link.
- `apps/dierkens.dev/src/consts.ts:4-6` defines `SITE_TITLE` as "dierkens.dev" and `SITE_DESCRIPTION` as the generic "👋 Hi I'm Chris. Checkout my website for software engineering content."; `SITE_DESCRIPTION` is consumed by Home (`index.astro:27`), the blog index meta description (`blog/index.astro:23`), and the RSS feed description (`rss.xml.js:9`).
- `apps/dierkens.dev/src/components/Header.astro:10-14` has only Blog and About internal links and mounts `SocialLinks` with `class="hidden md:flex"`, which hides header social links below Tailwind's 768px `md` breakpoint. `Header.astro:48-55` styles `.social-links`, but no element uses that class, so those responsive rules are dead CSS. `Footer.astro:11` mounts `SocialLinks` without hiding, so footer social links stay visible on mobile.
- `apps/dierkens.dev/src/layouts/BlogPost.astro:49-62` renders "Published on" and optional updated/reading-time info, and `about.astro:2` imports this layout for About.
- `find apps/dierkens.dev/src/pages -type f | sort` lists only `about.astro`, `index.astro`, `blog/index.astro`, `blog/[...slug].astro`, and `rss.xml.js`, confirming there is no contact or hire page today.
- Existing proof links available for About or Home: `apps/dierkens.dev/src/content/blog/pokedojo-card-search.md:14` links the live PokeDojo card search, and `packages/spanilla/package.json:2-3` identifies `@dierkens.dev/spanilla` at `0.1.0-rc.14`; no page under `src/pages/` links either project.
- `docs/discoveries/2026-12-19-staff-backend-platform-interviews.md` Pattern matching (lines 30-86) records four comparables fetched 2026-12-19: Brittany Chiang, Simon Willison, Will Larson, and Lee Robinson. All four surface role or employer scope on the landing or About surface, and three offer an explicit contact, résumé, or "ways I help" path.
- `../job-search/profile/criteria.md:27-32` settles the target level as Staff Software Engineer, function as platform/product engineering with AI tooling and developer platforms as the differentiator, and location as remote only.
- `../job-search/profile/resume.md:3` publishes the contact block as Solon, OH (remote), `cjdierkens@gmail.com`, `linkedin.com/in/cjdierkens`, and `github.com/cdierkens`; `../job-search/profile/resume.pdf` exists as a two-page public resume PDF.
- `../job-search/applications/toast/answers.md:21-22,30-31` and `../job-search/applications/oura/answers.md:25-26` record work authorization as Yes in the United States and sponsorship required as No.
- `../job-search/profile/big-three.md:9-17` gives the staff backend/platform interview summary and the forward-looking target of platform work where AI tooling meets production reliability.
- `../job-search/.scratch/presence/spec.md:9-30` notes that the public surfaces were stale and undersold the master resume; `../job-search/.scratch/presence/github-profile-readme.md:1-23` holds drafted public GitHub profile copy linking `dierkens.dev`, LinkedIn, and Bluesky.

## Callers, dependencies, and prior art

Affected surfaces are Home (`apps/dierkens.dev/src/pages/index.astro`), About (`apps/dierkens.dev/src/pages/about.astro`), the shared header (`apps/dierkens.dev/src/components/Header.astro`), shared social/contact links (`apps/dierkens.dev/src/components/SocialLinks.astro`), and site description constants (`apps/dierkens.dev/src/consts.ts`). `SITE_DESCRIPTION` feeds Home (`index.astro:27`), the blog index meta description (`blog/index.astro:23`), and the RSS channel description (`rss.xml.js:9`); a revised global description is intended to update all three surfaces, and if only Home should change, use a page-specific description instead. `Header.astro` and `Footer.astro` both mount `SocialLinks`, so adding a link there also exposes it on blog pages. `BlogPost.astro` is shared by About and blog posts: removing the "Published on" blog presentation from About is in scope for this brief, done through a separate About layout or an optional blog-metadata flag that preserves the existing date and reading-time presentation on blog posts.

Prior commit `d76a812` added Rise scope to About and moved both About and Home to 17 years, but added no contact, résumé, proof links, or hiring call to action. These are the only prior changes touching this copy. Recent posts, including `pokedojo-card-search.md` and `unix-principles-for-ai-agents.md`, already exist as linkable proof.

## Constraints and accepted decisions

- The site is an Astro app in `apps/dierkens.dev` with server output and Cloudflare adapter (`apps/dierkens.dev/astro.config.mjs:15-19`).
- No repo `AGENTS.md` or repo docs define extra copy rules. The repository has no `docs/agents/issue-tracker.md` and no specs or prior briefs.
- Approved public Rise claims include the facts already in `about.astro` plus the Rise metrics and architecture details in the job-search master resume (`../job-search/profile/resume.md` and `../job-search/profile/resume.pdf`), explicitly approved by the user for public site publication on 2026-12-19: 5M+ requests a month, $2B+ in completed withdrawals across 146 bank-account countries, external errors from 0.94% to under 0.01%, v2 requirements service at $120M+ a month, 350k+ active withdrawal accounts, three payout rails with two state-regulated, direct deposits, internal MCP server details, and 204 agent co-authored merged PRs. Do not publish unrelated non-public job-search data such as criteria, applications, targets, evidence ledger, or internal notes.
- No analytics or conversion data exists in the repo, so impact cannot be measured from repo data.
- Accepted role copy from the user and job-search profile: Staff Software Engineer, remote in the United States, authorized to work in the US without sponsorship, with backend/platform and AI developer tooling focus (`../job-search/profile/criteria.md:27-32`; `../job-search/profile/resume.md:3`; `../job-search/applications/toast/answers.md:30-31`).
- Accepted contact path: public email `cjdierkens@gmail.com`, LinkedIn `https://www.linkedin.com/in/cjdierkens`, GitHub `https://github.com/cdierkens`, and a resume link backed by a public copy of `../job-search/profile/resume.pdf`. The user approved publication of the master resume's Rise claims on the public site; do not link private job-search paths or copy non-public job-search data beyond that master resume and contact block.
- Accepted proof links: highlight the live PokeDojo card search; link selected existing posts such as the PokeDojo write-up and Unix principles for AI agents. Spanilla stays off the hiring pages until it is approved as public proof.
- PokeDojo is approved as a proof link even though it is still being ironed out alongside `dierkens.dev`. Upleveling all public surfaces (PokeDojo, `dierkens.dev`, GitHub, LinkedIn, DEV.to) and working in public is follow-up work captured in `IDEAS.md` Inbox, not a reason to block this candidate.
- The selected discovery scope is candidate 1 only. Fixing About's dated-blog presentation is in scope because candidate 1's outcome says About reads as a hiring page, not a dated blog post; blog posts must keep their existing date and reading-time presentation. The canonical domain fix, Work page, and blog tag work remain separate discovery candidates and out of scope here.
- Out-of-scope technical findings stay in `IDEAS.md` Inbox; do not fold them into this work.

## Unknowns and unverified claims

- No traffic, referral, or conversion data is available to validate which hires arrive via the site. Assumption unchanged from the discovery: the site is the candidate-facing hiring surface and needs an explicit path.
- The resume PDF in `../job-search/profile/resume.pdf` is current as a source file and its Rise claims are approved for public site use, but how a public copy stays in sync with the job-search master is not defined; implementation can copy it once or add a sync step.
- PokeDojo is approved as proof, but its own upleveling timeline is not defined; linking it from About and Home does not require the PokeDojo cleanup to land first.
- Spanilla is not approved as public proof until its public state is decided.
- Live deployment behavior for the current site was not fetched; this brief relies on repository source and build artifacts.

## Current-state doc updates

None. No current-state docs exist beyond the active discovery and reports, which must not be rewritten.

## Durable changes (H5)

None. No accepted decisions, architecture rules, or glossary terms would change.

## Open questions

None blocking. The target role, remote and work-authorization wording, contact links, public resume claim approval, and proof-link choices are settled above. PokeDojo and broader public-surface upleveling are tracked as follow-up work in `IDEAS.md` Inbox.
