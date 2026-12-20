# Ideas

## Inbox

- [ ] Uplevel all public surfaces and work in public: `dierkens.dev`, PokeDojo, GitHub profile/README, LinkedIn, DEV.to; keep hiring proof current as each surface improves.
- [ ] Rework About and Home for staff/senior backend/platform roles: name target roles, lead with Rise scope ($2B+ withdrawals, 146 countries, 4 engineers, 3 reports), add contact and resume links, and link proof (PokeDojo, writing).
- [ ] Add a Work/Projects page with case studies for Rise deposits/withdrawals, PokeDojo card search, and Spanilla.
- [ ] Fix `apps/dierkens.dev/astro.config.mjs` `site` set to `https://example.com`; canonical URLs and the built sitemap inherit it.
- [ ] Replace the default `/placeholder-link-preview.png` share image and `/blog-placeholder-3.jpg` hero on the Pulumi post with real preview art.
- [ ] Add LinkedIn and email to `SocialLinks.astro`; today only Bluesky and GitHub are linked.
- [ ] Make the blog index and posts work for hiring readers: replace the generic "I write about software development." copy, add tag pages or filters for existing frontmatter tags, and add an author/hire link on posts.
- [ ] Out of scope: `src/pages/rss.xml.js` includes unpublished drafts because it skips `isPublishedBlog`, and its links use `example.com` via the site config.
- [ ] Out of scope: `apps/dierkens.dev/README.md` is still the Astro blog starter template.
- [ ] Out of scope: repo has no `AGENTS.md` and no `docs/agents/issue-tracker.md`; discovery issue scan is `not_run`.
- [ ] Out of scope: remove dead `.social-links` rules in `Header.astro:48-55`; no element uses that class, and `hidden md:flex` does the mobile hiding.
- [ ] Out of scope: `astro check` scans generated `dist/` JS and OOMs when `dist/` exists because site tsconfig allows JS and does not exclude `dist`; exclude `dist` or run check before build.
- [ ] Out of scope: `BaseHead.astro` always emits `og:type=website`, including on blog posts.
- [ ] Out of scope: unused placeholder images remain in `public/` (`blog-placeholder-1.jpg` through `blog-placeholder-5.jpg`, `blog-placeholder-about.jpg`).
- [ ] Out of scope: `packages/spanilla/package.json` `prepack`/`postpack` scripts mutate `package.json` in place with `sed` and `mv`.

## Next

- [ ] Add a hiring path to About and Home (H1 selected 2026-12-19, active discovery: `docs/discoveries/2026-12-19-staff-backend-platform-interviews.md`).

## Parked

- [ ] Finish the draft post `options-object-pattern.md`: it is unpublished (no `published` date), and three sections are "This section will demonstrate" stubs plus an empty conclusion.
- [ ] Add site analytics or UTM tracking to learn which pages or sources lead to interviews; no analytics exists in the repo today.
- [ ] Add a Spanilla documentation site once the package leaves `0.1.0-rc.14`.

## Done

- [x] Recent staff-level posts are live: PokeDojo card search (`b1a181c`) and Unix principles for AI agents (`878037a`).
- [x] About and Home refreshed to name Rise and 17 years (`d76a812`).
- [x] Mermaid diagrams and dev-only draft previews shipped (`a94a8c7`).
- [x] Reading time added to the blog list (`304226b`).
- [x] Open Graph and Twitter card tags added (`e98c843`), though the site URL and default image still need fixing.
