---
title: Add a hiring path to About and Home
status: active
date: 2026-12-19
---

# Add a hiring path to About and Home

## Problem

A hiring manager, recruiter, or referrer who lands on Home or About can read strong Rise scope and impact, but there is no explicit hiring path. Home opens with a generic greeting and a tenure line, then shows only Bluesky and GitHub links plus recent posts. About has the Rise metrics and Thangs search history, but no contact, resume, LinkedIn, project, or writing links, and it renders through the blog post layout with a "Published on" date. The shared header only links Blog and About, and site description copy is generic. The public profile does not yet corroborate the staff-level resume.

## Goals and success signals

- A visitor can identify the target role and fit from Home and About: Staff Software Engineer, full-stack with backend and platform depth, payments infrastructure and AI developer tooling, remote in the United States, authorized to work in the US without sponsorship.
- A visitor can reach proof and a contact path from both pages: PokeDojo card search, selected posts, public email, LinkedIn, GitHub, and a public resume PDF.
- About reads as a hiring profile rather than a dated blog post, while blog posts keep their dates and reading time.
- Success signals:
  - Both Home and About show the target role, remote/work-authorization wording, approved proof links, and contact links.
  - About no longer renders blog post date or reading-time metadata; blog index and post pages do.
  - The public resume link resolves to the approved master resume, and no private job-search paths or data appear in site source or output.
  - Existing site checks and build pass, and the contact and proof links are usable on mobile and desktop.
- Conversion data is not available in the repo; interview attribution is outside this change.

## Users and use cases

- **Primary:** a hiring manager, recruiter, or referrer arriving at Home or About from an application, referral, or profile link and deciding whether to reach out.
- **Secondary:** Chris sharing the site, resume, or proof links in applications and conversations.
- **Current workaround:** visitors must infer fit from About and find contact or proof through GitHub, Bluesky, or the blog, because no direct hiring path is present.

## Requirements

1. About states the target role and availability: Staff Software Engineer, full-stack with backend and platform depth, payments infrastructure and AI developer tooling, remote in the United States, authorized to work in the US without sponsorship.
2. About preserves approved Rise scope and Thangs search facts, uses only approved public Rise claims from `about.astro` and the job-search master resume, and replaces the generic closing paragraph with role-fit and next-step copy.
3. About and Home each link to PokeDojo card search and selected existing posts as proof, and neither page links Spanilla.
4. About no longer presents blog post metadata or a "Published on" date; blog post pages and the blog index keep their existing date, updated, and reading-time presentation.
5. Home names the target role and positioning (Staff Software Engineer, full-stack with backend and platform depth, payments infrastructure and AI developer tooling), core proof, remote US, and authorized to work in the US without sponsorship in the hero area, instead of only a generic greeting and tenure line.
6. Home states 17 years of experience without rendering a stale computed senior-years count alongside it.
7. Home provides a direct hiring call to action with contact and resume links, plus proof links to PokeDojo, selected posts, and About.
8. About and Home link to public email `cjdierkens@gmail.com`, LinkedIn `https://www.linkedin.com/in/cjdierkens`, GitHub `https://github.com/cdierkens`, and the public resume at `/resume.pdf`.
9. The shared social/contact links include email and LinkedIn while preserving Bluesky and GitHub, expose readable accessible names, and remain reachable on mobile through the footer and page calls to action.
10. A public copy of the approved job-search master resume is served at `/resume.pdf` and linked from About and Home; no private job-search paths, criteria, applications, targets, evidence ledger, or internal notes are copied or linked.
11. The global site description uses role-targeted hiring copy and is consistent across Home meta, blog index meta, and RSS feed description, or a page-specific description is used if a surface should differ.
12. Every contact and proof link, including the existing Bluesky and GitHub links in `SocialLinks.astro`, is keyboard reachable and has a discernible accessible name; every external link that opens a new tab uses `target="_blank"` with `rel="noopener noreferrer"`, while internal, resume, and `mailto:` links use standard navigation without a new-tab target.
13. The Astro type check and production build pass.
14. Every internal link added or touched resolves to an existing route or asset, and every external proof link uses the intended public URL.
15. The change is limited to Home, About, shared contact, header, layout, and site-description files, the public resume asset, and related tests; unrelated pages and blog post date or reading-time presentation stay unchanged.

## Acceptance criteria

- [ ] Home and About each show Staff Software Engineer, full-stack with backend and platform depth, payments infrastructure and AI developer tooling, remote US, and authorized to work without sponsorship.
- [ ] About keeps approved Rise and Thangs facts, replaces the generic closing paragraph with role-fit and next-step copy, and uses only approved public claims.
- [ ] About and Home each link PokeDojo card search and selected posts, and no Spanilla link appears on either page.
- [ ] About renders no "Published on" date or reading-time metadata; blog index and each blog post keep their existing date, updated, and reading-time display.
- [ ] Home hero uses the same target role, positioning, remote, and work-authorization wording as Requirement 5, includes core proof, states 17 years of experience, and does not show a contradictory computed senior-years count.
- [ ] Home contains a direct contact/resume call to action and proof links to PokeDojo, selected posts, and About.
- [ ] Public email, LinkedIn, GitHub, and `/resume.pdf` links appear on both About and Home and resolve as expected.
- [ ] Shared social/contact links include email and LinkedIn, keep Bluesky and GitHub, have discernible accessible names, and the existing Bluesky and GitHub links include `rel="noopener noreferrer"` when they open a new tab.
- [ ] `/resume.pdf` exists in the built site and matches the approved job-search master resume; site source and build contain no private job-search paths or non-public data.
- [ ] Site description copy is role-targeted and consistent across Home, blog index meta, and RSS, or a page-specific override is documented.
- [ ] Every contact and proof link is reachable on mobile and desktop with keyboard access and has a discernible accessible name; every external link that opens a new tab, including the existing Bluesky and GitHub links, includes `rel="noopener noreferrer"`, while internal, resume, and `mailto:` links do not open a new tab.
- [ ] `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build` pass.
- [ ] Every internal link added or touched resolves to an existing route or asset, and every external proof link points to the intended public URL and resolves successfully.
- [ ] The changed-file list stays within Home, About, shared contact/header/layout/site-description files, the public resume asset, and related tests; unrelated pages and blog post date or reading-time presentation stay unchanged.

## Non-goals

- No Work or Projects page, blog tag pages or filters, canonical domain fix, or link-preview placeholder fix. Those remain separate discovery candidates.
- No edits to the PokeDojo repository or other public surfaces. Broader public-surface upleveling and working in public is tracked in `IDEAS.md` Inbox.
- No analytics or UTM tracking.
- No visual redesign or rebrand beyond the hiring path changes.
- No new claims beyond approved public Rise claims and the existing approved about facts.
- No linking or copying of non-public job-search data.
- No source changes to `../job-search`, no GitHub issues, and no tracker setup.

## Decisions

- Use the job-search master resume (`../job-search/profile/resume.md` and `profile/resume.pdf`) as the source for the public `/resume.pdf`; the user explicitly approved its Rise claims for public site publication on 2026-12-19.
- Keep target copy specific: Staff Software Engineer, full-stack with backend and platform depth, payments infrastructure and AI developer tooling, remote US, authorized to work without sponsorship. H2 review feedback on 2026-12-19 corrected the earlier backend/platform-only spin; full-stack range is a strength, matching `../job-search/profile/criteria.md:28` and `../job-search/profile/resume.md:7`.
- Highlight PokeDojo card search and the recent PokeDojo and Unix principles posts as proof; leave Spanilla off until its public state is approved.
- Separate About's hiring presentation from blog post metadata rather than removing dates or reading time from blog posts.
- Keep the header navigation at Blog and About; the hiring path lives in page content, shared contact links, and calls to action instead of a new top-level nav item. Dead `.social-links` header CSS cleanup is out of scope and tracked in `IDEAS.md` Inbox.
- Use a stable 17-year statement on Home instead of the computed senior-years value.
- Update the global site description to role-targeted hiring copy because Home, blog index meta, and RSS all intentionally share it.
- Every external link that opens a new tab, including the existing Bluesky and GitHub links in `SocialLinks.astro`, carries `target="_blank"` with `rel="noopener noreferrer"`; internal, resume, and `mailto:` links navigate normally without a new-tab target, and every contact and proof link has a discernible accessible name.

## Open questions

None blocking. PokeDojo and broader public-surface upleveling timeline is follow-up work tracked in `IDEAS.md` Inbox.

## Risks and rollback

- **Risk:** publishing resume claims beyond the previously public About copy could expose unapproved detail. Mitigation: only approved master resume claims and public contact block are allowed; the confirmation is recorded in the active brief. Rollback: remove `/resume.pdf` and its links.
- **Risk:** separating About from blog post metadata could accidentally remove dates or reading time from blog posts. Mitigation: verify blog index and post rendering in tests or manual checks. Rollback: revert the layout or presentation change.
- **Risk:** contact links hidden on small screens could make the hiring path unreachable. Mitigation: keep shared links in the footer and add visible page-level calls to action; test mobile widths. Rollback: revert the header/social changes.
- **Risk:** external proof links rot or point at a work-in-progress surface. Mitigation: link the live PokeDojo card search and stable blog posts, and verify URLs during review. Rollback: update or remove the affected link.
- **Risk:** global description change affects blog meta and RSS unexpectedly. Mitigation: verify all three consumers and document expected copy. Rollback: restore the prior constant or use a page-specific description.
- **Rollback overall:** all changes are static content, components, and assets with no data migration; revert the implementation commit to restore the current site.
