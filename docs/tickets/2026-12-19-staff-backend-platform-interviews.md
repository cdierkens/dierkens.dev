# Ticket drafts: Add a hiring path to About and Home

Source spec: `docs/specs/2026-12-19-staff-backend-platform-interviews.md`
Source plan: `docs/plans/2026-12-19-staff-backend-platform-interviews.md`
Status: approved at H3 and created as `cdierkens/dierkens.dev#7`, `cdierkens/dierkens.dev#8`, and `cdierkens/dierkens.dev#9`. Draft text preserved below for traceability.

## 1. Feature Request: Make About a complete hiring page

**Spec and plan:** `docs/specs/2026-12-19-staff-backend-platform-interviews.md`; `docs/plans/2026-12-19-staff-backend-platform-interviews.md` (Slice 1: About is a complete hiring page with contact, resume, and proof)

**What to build:** About becomes a complete hiring page with the approved staff full-stack positioning, approved impact and proof, public contact and resume links, and no dated-blog presentation.

**Blocked by:** None.

### Summary

A hiring reader landing on About can confirm role fit, see approved impact and proof, download the public resume, and contact Chris without interpreting About as a dated blog post.

### Problem Statement

About currently has strong Rise and Thangs facts but no contact, resume, project, or writing links, displays a "Published on" date through the blog post layout, and carries a pre-H2 backend-only meta description. Readers cannot see the full-stack positioning or take a hiring next step from the page.

### Proposed Solution

Present Staff Software Engineer, full-stack with backend and platform depth, payments infrastructure, and AI developer tooling, remote in the United States, authorized to work in the US without sponsorship. Keep approved Rise and Thangs facts, use only approved public Rise claims, and replace the generic closing paragraph with role-fit and next-step copy. Update the page meta description and social description to the approved full-stack positioning. Link PokeDojo card search and the selected PokeDojo and Unix principles posts. Link public email, LinkedIn, GitHub, and `/resume.pdf`. Extend shared contact links with email and LinkedIn, keep Bluesky and GitHub, give every contact link a readable accessible name, and make all external links that open a new tab use `target="_blank"` with `rel="noopener noreferrer"` while internal, resume, and `mailto:` links do not open a new tab. Separate About from blog date and reading-time metadata while preserving that metadata on blog posts. Publish the approved job-search master resume at `/resume.pdf`.

### Use Cases

- A recruiter or hiring manager opens About from an application or profile and finds role fit, proof, resume, and contact links in one place.
- Chris shares the About page or resume link in applications and conversations.
- A visitor checks selected writing or PokeDojo without hunting through the blog.

### Acceptance Criteria

- [ ] About shows Staff Software Engineer, full-stack with backend and platform depth, payments infrastructure, AI developer tooling, remote US, and authorized to work without sponsorship.
- [ ] About's rendered `meta name="description"` and `og:description` use the approved full-stack backend/platform depth, payments infrastructure, and AI developer tooling positioning instead of the pre-H2 "backend and platform" wording.
- [ ] About preserves approved Rise and Thangs facts, uses only approved public Rise claims, and replaces the generic closing paragraph with role-fit and next-step copy.
- [ ] About links PokeDojo card search and the selected PokeDojo and Unix principles posts; no Spanilla link appears.
- [ ] About renders no "Published on" date or reading-time metadata; the blog index and each blog post keep their existing date, updated, and reading-time display.
- [ ] About links public email, LinkedIn, GitHub, and `/resume.pdf`, and those links resolve as expected.
- [ ] Shared contact links include email and LinkedIn, keep Bluesky and GitHub, have discernible accessible names, and every external link that opens a new tab includes `rel="noopener noreferrer"`; internal, resume, and `mailto:` links do not open a new tab.
- [ ] `/resume.pdf` exists in the built output and matches the approved master resume; no private job-search paths or non-public data appear in site source or output.

### Verification

- Run `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build`; both must pass.
- Confirm `/resume.pdf` matches the approved master resume and exists in built output.
- Inspect rendered About and blog pages: confirm role, proof, contact, and proof links, approved meta and social descriptions, and no dated metadata on About; confirm blog index and posts still show published/updated dates and reading time.
- Check source and rendered anchors for Spanilla, private job-search paths, and link attributes: external new-tab links have `target="_blank"` and `rel="noopener noreferrer"`; internal, `/resume.pdf`, and `mailto:` links omit `target="_blank"`.
- Manually check mobile widths and keyboard tab order for About and shared contact links.

### Additional Context

Approved resume claims and public contact details are recorded in the active spec and brief. The public resume comes from the approved job-search master resume. Header navigation remains Blog and About.

### Potential Challenges

Publishing the resume must be limited to approved public claims, and layout separation must not remove dates or reading time from blog posts. Mobile access must remain available through shared footer links and page calls to action.

### Out of Scope

Home hero and call-to-action changes, global site description changes, Work or Projects page, blog tags, canonical domain or link-preview fixes, dead header CSS cleanup, Spanilla links, new claims, analytics, and changes to PokeDojo or the job-search workspace.

---

Priority: High
Estimated Impact: Significant
Related Issues: None

## 2. Feature Request: Give Home a role-led hero and direct hiring call to action

**Spec and plan:** `docs/specs/2026-12-19-staff-backend-platform-interviews.md`; `docs/plans/2026-12-19-staff-backend-platform-interviews.md` (Slice 2: Home has a role-led hero and direct hiring call to action)

**What to build:** Home leads with the approved full-stack staff role, remote and work-authorization status, core proof, stable 17-year experience copy, and direct contact, resume, and proof links.

**Blocked by:** Feature Request: Make About a complete hiring page.

### Summary

A visitor landing on Home immediately sees the target role and proof and can reach contact, resume, About, and selected proof links.

### Problem Statement

Home opens with a generic greeting and a computed senior-years line that reads 9 in 2026 alongside 17 years of experience. It offers only social links and recent posts, with no target role, proof points, or direct hiring call to action.

### Proposed Solution

Use the same full target role, positioning, remote, and work-authorization wording as the spec in the Home hero, add core proof, state 17 years of experience, and remove the stale computed senior-years count. Add a direct hiring call to action with public email, LinkedIn, GitHub, and `/resume.pdf`, plus proof links to PokeDojo card search, the selected PokeDojo and Unix principles posts, and About. Keep contact and proof links keyboard reachable with discernible accessible names and the same safe new-tab rules. Reuse the shared contact links and public resume asset from the About slice.

### Use Cases

- A hiring manager opens Home from a profile or referral and gets the role, proof, and next step without navigating elsewhere first.
- A visitor moves from Home to About, the resume, PokeDojo, or selected writing.

### Acceptance Criteria

- [ ] Home hero uses the same full target role, positioning, remote, and work-authorization wording as Requirement 5 of the spec, includes core proof, states 17 years of experience, and does not show a contradictory computed senior-years count.
- [ ] Home provides a direct hiring call to action with contact and resume links plus proof links to PokeDojo, selected posts, and About.
- [ ] Home links PokeDojo card search and selected posts and does not link Spanilla.
- [ ] Home contact and proof links are keyboard reachable, have discernible accessible names, and follow the safe new-tab rule: external new-tab links include `target="_blank"` and `rel="noopener noreferrer"`, while internal, resume, and `mailto:` links do not open a new tab.

### Verification

- Run `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build`; both must pass.
- Inspect rendered Home: confirm role wording, remote and work-authorization text, 17 years, no computed senior-years output, direct contact and resume links, proof links, and no Spanilla link.
- Verify all added internal links resolve to existing routes or assets and external proof URLs match the intended public URLs.
- Manually check Home contact and proof links at mobile and desktop widths and with keyboard navigation.

### Additional Context

Depends on the shared contact links and public resume asset delivered by the About ticket. Header navigation stays Blog and About; the hiring path is in page content, shared contact links, and calls to action.

### Potential Challenges

Removing the computed years value must not break unrelated copy, and external proof links may need manual verification if automated requests are blocked.

### Out of Scope

Global site description changes, Work or Projects page, blog tags, header navigation changes, dead header CSS cleanup, canonical domain or link-preview fixes, Spanilla links, new claims, analytics, and changes to PokeDojo or the job-search workspace.

---

Priority: High
Estimated Impact: Significant
Related Issues: Blocked by Feature Request: Make About a complete hiring page.

## 3. Feature Request: Make site description role-targeted across Home, blog, and RSS

**Spec and plan:** `docs/specs/2026-12-19-staff-backend-platform-interviews.md`; `docs/plans/2026-12-19-staff-backend-platform-interviews.md` (Slice 3: Role-targeted site description across Home, blog, and RSS)

**What to build:** Shared site metadata and the RSS feed describe the staff full-stack backend/platform positioning consistently instead of generic software engineering content, with final cross-surface verification.

**Blocked by:** Feature Request: Make About a complete hiring page; Feature Request: Give Home a role-led hero and direct hiring call to action.

### Summary

Home metadata, blog index metadata, and the RSS feed consistently describe the target role and positioning, and the whole hire-path change is verified within scope.

### Problem Statement

The shared site description is generic and does not name the staff full-stack backend/platform and AI developer tooling positioning. After the About and Home changes, the site also needs final verification that links, accessibility, build output, and changed scope all hold together.

### Proposed Solution

Update the shared site description to role-targeted hiring copy and verify it appears consistently in Home metadata, blog index metadata, and the RSS feed description, using a page-specific override only if a consumer should differ and documenting that choice. Run final cross-surface verification: type check, build, internal and external link resolution, keyboard and mobile access for every contact and proof link, and changed-file scope against the allowed surfaces.

### Use Cases

- A visitor shares Home or a blog link and sees role-targeted metadata.
- A subscriber or reader sees the role-targeted description in the RSS feed.
- A reviewer confirms the full change stays within the approved scope and preserves blog post metadata.

### Acceptance Criteria

- [ ] Site description copy is role-targeted and consistent across Home meta, blog index meta, and RSS, or a page-specific override is documented.
- [ ] `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build` pass.
- [ ] Every internal link added or touched resolves to an existing route or asset; every external proof link points to the intended public URL and resolves successfully.
- [ ] The changed-file list stays within Home, About, shared contact/header/layout/site-description files, the public resume asset, and related tests; unrelated pages and blog post date or reading-time presentation stay unchanged.
- [ ] Every contact and proof link is reachable on mobile and desktop with keyboard access and a discernible accessible name.

### Verification

- Run `pnpm --filter @dierkens.dev/dierkens.dev check` and `pnpm --filter @dierkens.dev/dierkens.dev build`; both must pass.
- Inspect rendered Home, blog index, and RSS output for the new description on all three surfaces.
- Check internal links against emitted routes and assets and check external proof links resolve; use manual browser verification where a service blocks automated requests.
- Review the changed-file list against the allowed surfaces and confirm no unrelated pages, placeholder assets, canonical config, or blog metadata output changed.
- Confirm keyboard and mobile access for contact, resume, and proof links on Home and About.

### Additional Context

Depends on the About and Home tickets being complete. Canonical domain and link-preview placeholder fixes are separate discovery candidates and must stay untouched.

### Potential Challenges

The shared description affects three consumers at once, so a mismatch or unintended blog/RSS copy change must be caught by inspecting all three surfaces. Some external services may block automated link checks.

### Out of Scope

Work or Projects page, blog tags, header navigation changes, dead header CSS cleanup, canonical domain or link-preview fixes, Spanilla links, public-surface upleveling, analytics, new claims, and changes to PokeDojo or the job-search workspace.

---

Priority: Medium
Estimated Impact: Moderate
Related Issues: Blocked by Feature Request: Make About a complete hiring page and Feature Request: Give Home a role-led hero and direct hiring call to action.
