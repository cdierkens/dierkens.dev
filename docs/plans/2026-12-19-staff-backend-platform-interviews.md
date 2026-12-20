---
title: Add a hiring path to About and Home
status: active
date: 2026-12-19
---

# Add a hiring path to About and Home

## Source

- Spec: `docs/specs/2026-12-19-staff-backend-platform-interviews.md` (active after H2 approval)
- Brief: `docs/briefs/2026-12-19-staff-backend-platform-interviews.md` (active)
- Challenge: `docs/reports/challenge-artifact-plan-2026-12-19-staff-backend-platform-interviews-round-2.report.json` (pass)

## Approach and decisions

Deliver the hiring path in three vertical slices: About as a complete hiring page with shared contact and resume links, Home with a role-led hero and call to action, and role-targeted site metadata across Home, blog, and RSS.

- **About presentation:** add an optional metadata flag to `apps/dierkens.dev/src/layouts/BlogPost.astro` defaulting to true, and pass false from About. This preserves the existing `Published on`, updated, and reading-time output for blog posts while removing blog metadata from About without duplicating the page shell. See the current layout metadata block at `apps/dierkens.dev/src/layouts/BlogPost.astro:49-62`.
- **Shared contact links:** extend `apps/dierkens.dev/src/components/SocialLinks.astro` with public email and LinkedIn links alongside Bluesky and GitHub. Keep the existing `sr-only` naming pattern and add `rel="noopener noreferrer"` to every existing or new external link that opens a new tab, including the current Bluesky and GitHub links.
- **Resume:** copy the approved two-page `../job-search/profile/resume.pdf` into `apps/dierkens.dev/public/resume.pdf` and link `/resume.pdf` from About and Home. The user approved the master resume's Rise claims for public site publication on 2026-12-19.
- **Role positioning:** use the approved H2 wording everywhere: Staff Software Engineer, full-stack with backend and platform depth, payments infrastructure, and AI developer tooling, remote in the United States, authorized to work without sponsorship.
- **Proof links:** link the live PokeDojo card search and the existing PokeDojo and Unix principles posts. Do not link Spanilla.
- **Home copy:** replace the computed senior-years value with stable 17-year copy and add visible calls to action. Keep the header navigation at Blog and About.
- **Site description:** update `SITE_DESCRIPTION` once in `apps/dierkens.dev/src/consts.ts` because Home meta, blog index meta, and RSS all share it.
- **Scope guard:** dead `.social-links` CSS in `Header.astro` is out of scope and already logged in `IDEAS.md` Inbox.

## Rejected alternatives

- **Dedicated About layout duplicating the full page shell:** rejected because an optional flag on the shared layout is smaller and keeps one source of truth for head, header, footer, and body wrappers.
- **New top-level header nav item:** rejected because the spec keeps header navigation at Blog and About; page content, calls to action, footer links, and shared contact links provide the hiring path without changing global navigation.
- **Contact form or client-side contact widget:** rejected because this is a static/server Astro site with no form backend, no analytics, and a public email/LinkedIn/resume path is simpler and reversible.
- **Fetching resume or profile data from `../job-search` at runtime:** rejected because `../job-search` is a separate private workspace with non-public data; only the approved static resume PDF and public contact block belong in this repo.
- **Keeping the computed senior-years value:** rejected because the existing calculation produces 9 in 2026 alongside the 17-year experience copy and adds annual staleness; stable copy matches the spec.
- **Cleaning up dead header CSS in this change:** rejected as unrelated scope not tied to the spec problem; tracked in `IDEAS.md` Inbox.

## Repo facts

- About uses `BlogPost.astro` (`apps/dierkens.dev/src/pages/about.astro:2`), passes a fixed published date (`about.astro:5-9`), has a page meta description at `about.astro:7` that still says "backend and platform" (pre-H2 wording), contains Rise scope at `about.astro:10-17` and Thangs search at `about.astro:19-25`, closes with generic copy at `about.astro:27-33`, and contains no anchor tags.
- Home computes `years` from 2017 at `apps/dierkens.dev/src/pages/index.astro:14`, renders the generic hero at `index.astro:32-39`, and renders only socials and recent posts at `index.astro:42-53`.
- `apps/dierkens.dev/src/components/SocialLinks.astro:5-31` currently has only Bluesky and GitHub anchors. Both use `target="_blank"` without `rel`. Existing accessible names come from `sr-only` spans at lines 11 and 24.
- `apps/dierkens.dev/src/components/Header.astro:10-14` has Blog and About links and mounts `SocialLinks` with `hidden md:flex`; `Footer.astro:11` mounts `SocialLinks` unconditionally. Dead `.social-links` rules at `Header.astro:48-55` are out of scope.
- `apps/dierkens.dev/src/layouts/BlogPost.astro:49-62` renders the dated metadata block. Blog index and post pages filter published posts through `isPublishedBlog`.
- `apps/dierkens.dev/src/consts.ts:4-6` holds the generic `SITE_DESCRIPTION`. Consumers are Home at `src/pages/index.astro:27`, blog index at `src/pages/blog/index.astro:23`, and RSS at `src/pages/rss.xml.js:9`.
- `apps/dierkens.dev/src/content/blog/pokedojo-card-search.md:14` links `https://pokedojo.pro/toolbelt/card-search`; `unix-principles-for-ai-agents.md` is another published post. `packages/spanilla/package.json:2-3` is not linked from any page and stays unlinked.
- `apps/dierkens.dev/public/` currently contains placeholder images, fonts, and favicon, with no `resume.pdf`.
- `apps/dierkens.dev/package.json:5-10` defines `check` as `astro check` and `build` as `astro build`. The site app has no test script, so verification uses those commands plus rendered-output, link, scope, and manual mobile/keyboard checks.
- `apps/dierkens.dev/astro.config.mjs:15-19` configures server output with the Cloudflare adapter and `site: "https://example.com"`. Canonical-domain and link-preview fixes are separate discovery candidates and must remain untouched.
- No repo `AGENTS.md`, `docs/agents/issue-tracker.md`, analytics, or prior plans exist. `docs/specs/2026-12-19-staff-backend-platform-interviews.md` is active and has no blocking open questions.

## Slices

### Slice 1: About is a complete hiring page with contact, resume, and proof

- **Value:** A visitor landing on About can read the full-stack staff positioning, see approved impact and proof links, download the public resume, and reach the public contact paths without seeing About presented as a dated blog post.
- **Scope:** Update About copy, About's page meta description, and links; separate About from blog post metadata; extend shared contact links with email and LinkedIn plus safe new-tab attributes on all external new-tab links; and add the public resume PDF. Excludes Home hero/CTA changes (slice 2) and global `SITE_DESCRIPTION` changes (slice 3).
- **Touches:** `apps/dierkens.dev/src/pages/about.astro` (including the page `description` prop at line 7), `apps/dierkens.dev/src/layouts/BlogPost.astro`, `apps/dierkens.dev/src/components/SocialLinks.astro`, `apps/dierkens.dev/public/resume.pdf` copied from `../job-search/profile/resume.pdf`. Revalidate paths before editing.
- **Acceptance criteria:**
  - About shows Staff Software Engineer, full-stack with backend and platform depth, payments infrastructure, AI developer tooling, remote US, and authorized to work without sponsorship.
  - About's rendered `meta name="description"` and `og:description` use the approved full-stack backend/platform depth, payments infrastructure, and AI developer tooling positioning instead of the pre-H2 "backend and platform" wording.
  - About preserves approved Rise and Thangs facts, uses only approved public Rise claims, and replaces the generic closing paragraph with role-fit and next-step copy.
  - About links PokeDojo card search and the selected PokeDojo and Unix principles posts; no Spanilla link appears.
  - About renders no "Published on" date or reading-time metadata; blog index and blog posts keep their existing date, updated, and reading-time display.
  - Public email, LinkedIn, GitHub, and `/resume.pdf` links appear on About and resolve as expected.
  - Shared contact links include email and LinkedIn, keep Bluesky and GitHub, have discernible accessible names, and every external link that opens a new tab includes `rel="noopener noreferrer"`; internal, resume, and `mailto:` links do not open a new tab.
  - `/resume.pdf` exists in the built output and matches the approved master resume; no private job-search paths or non-public data appear in site source or output.
- **Verification:**
  - Run `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build`; both must pass.
  - Run `cmp ../job-search/profile/resume.pdf apps/dierkens.dev/public/resume.pdf` and confirm `apps/dierkens.dev/dist/resume.pdf` exists after build.
  - Inspect rendered `/about/` and `/blog/` output or dev pages: confirm About role/proof/contact/links and no dated metadata; confirm About `meta name="description"` and `og:description` use the approved full-stack wording; confirm blog index and post pages still show published/updated dates and reading time.
  - Check source/output for `Spanilla`, private job-search paths, and anchor attributes: every external new-tab anchor has `target="_blank"` and `rel="noopener noreferrer"`, while internal, `/resume.pdf`, and `mailto:` anchors omit `target="_blank"`.
  - Manually check mobile widths and keyboard tab order for About and shared contact links.
- **Docs updates:** None.
- **Depends on:** None.
- **Rollback or stop:** Revert the slice commit to restore the prior About and social links. Stop for a human if the approved resume PDF does not match the recorded public claims or if preserving blog metadata requires changing blog post output.

### Slice 2: Home has a role-led hero and direct hiring call to action

- **Value:** A visitor landing on Home sees the target role, remote and work-authorization status, core proof, and direct contact, resume, and proof links, including a stable 17-year statement.
- **Scope:** Update Home hero copy and remove the stale computed senior-years value; add hiring call to action and proof links to About, PokeDojo, selected posts, contact links, and `/resume.pdf`. Reuse shared links and resume asset from slice 1. Excludes Work/Projects page, blog tags, header nav changes, and global description updates (slice 3).
- **Touches:** `apps/dierkens.dev/src/pages/index.astro`, reusing `apps/dierkens.dev/src/components/SocialLinks.astro` and `apps/dierkens.dev/public/resume.pdf`.
- **Acceptance criteria:**
  - Home hero uses the same full target role, positioning, remote, and work-authorization wording as Requirement 5, includes core proof, states 17 years of experience, and does not show a contradictory computed senior-years count.
  - Home provides a direct hiring call to action with contact and resume links plus proof links to PokeDojo, selected posts, and About.
  - Home links PokeDojo card search and selected posts and does not link Spanilla.
  - Home contact and proof links are keyboard reachable, have discernible accessible names, and follow the new-tab safety rule.
- **Verification:**
  - Run `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build`; both must pass.
  - Inspect rendered Home: confirm role wording, remote/work authorization, 17 years, no computed senior-years output, direct contact/resume links, proof links, and no Spanilla.
  - Verify all added internal links resolve to existing routes/assets and external proof URLs match the intended public URLs.
  - Manually check Home contact and proof links at mobile and desktop widths and with keyboard navigation.
- **Docs updates:** None.
- **Depends on:** Slice 1: About is a complete hiring page with contact, resume, and proof.
- **Rollback or stop:** Revert Home changes to restore the prior hero. Stop if removing the computed years breaks an unrelated reference or if a proof URL is unreachable in verification.

### Slice 3: Role-targeted site description across Home, blog, and RSS

- **Value:** Shared site metadata and the RSS feed describe the staff full-stack backend/platform positioning consistently instead of generic software engineering content.
- **Scope:** Update the shared `SITE_DESCRIPTION` and verify intended consumers at Home meta, blog index meta, and RSS. Run the final cross-surface link, scope, accessibility, and build verification for all slices. Excludes canonical-domain fix, link-preview placeholder fix, and any new per-page descriptions unless a consumer mismatch requires a documented override.
- **Touches:** `apps/dierkens.dev/src/consts.ts`, verification against `apps/dierkens.dev/src/pages/index.astro:27`, `apps/dierkens.dev/src/pages/blog/index.astro:23`, and `apps/dierkens.dev/src/pages/rss.xml.js:9`.
- **Acceptance criteria:**
  - Site description copy is role-targeted and consistent across Home meta, blog index meta, and RSS, or a page-specific override is documented.
  - `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build` pass.
  - Every internal link added or touched resolves to an existing route or asset; every external proof link points to the intended public URL and resolves successfully.
  - The changed-file list stays within Home, About, shared contact/header/layout/site-description files, the public resume asset, and related tests; unrelated pages and blog post date or reading-time presentation stay unchanged.
  - Every contact and proof link is reachable on mobile and desktop with keyboard access and a discernible accessible name.
- **Verification:**
  - Run `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build`; both must pass.
  - Inspect rendered Home, blog index, and RSS output for the new description on all three surfaces.
  - Check internal links against emitted routes/assets and check external proof links resolve; use manual browser verification where a service blocks automated requests.
  - Run `git diff --name-only` against the allowed file surfaces and confirm no unrelated pages, placeholder assets, canonical config, or blog metadata output changed.
  - Confirm keyboard and mobile access for contact, resume, and proof links on Home and About.
- **Docs updates:** None.
- **Depends on:** Slice 1: About is a complete hiring page with contact, resume, and proof; Slice 2: Home has a role-led hero and direct hiring call to action.
- **Rollback or stop:** Restore the prior `SITE_DESCRIPTION` if a consumer shows unexpected copy; stop if RSS or meta output cannot be verified.

## Risks and stop points

- Publishing the resume puts Rise claims on the public site; only the approved master resume and public contact block are allowed. Stop if the resume or copy includes unapproved metrics or internal details.
- Layout changes for About could affect blog post metadata; stop if blog posts lose date, updated, or reading-time output.
- The site app has no automated browser test suite; mobile, keyboard, and link checks rely on rendered-output inspection, build artifacts, and manual verification. Stop before merge if any link or accessibility check cannot be confirmed.
- External proof URLs may be login-gated or rate-limited in automated checks; verify intended URLs in code and check manually where automated requests fail.
- The resume copy is static and can drift from `../job-search/profile/resume.pdf`; recopy manually when the master changes. This does not block the plan.
- Do not touch `astro.config.mjs`, header navigation, dead `.social-links` CSS, PokeDojo, Spanilla, or non-public job-search files.

## Out of scope

- Work/Projects page, blog tags or filters, canonical domain fix, and link-preview placeholder fix.
- Editing PokeDojo or other public surfaces, or broader public-surface upleveling tracked in `IDEAS.md`.
- Analytics, UTM tracking, contact forms, visual redesign, new claims, Spanilla links, GitHub issues, tracker setup, and changes to `../job-search`.
