---
title: Rebuild the public site with a compact technical dossier design
status: active
date: 2026-12-19
---

# Rebuild the public site with a compact technical dossier design

## Goal and constraints

The user said the site still feels like "hot garbage" after the hiring content, metadata, and feed work shipped. The request is to audit the current design and propose a concrete direction.

Constraints:

- Only this discovery and its report are written. No site code, config, assets, issues, labels, branches, or existing docs are changed.
- `docs/agents/issue-tracker.md` exists. The issue and PR scan ran read-only through `gh`.
- The site keeps its approved role positioning, approved Rise claims, contact path, PokeDojo proof, Spanilla exclusion, no em dashes in copy, and link-safety rules.
- `docs/discoveries/2026-12-19-hiring-surface-followups.md` and the prior hiring-path records remain active and are not rewritten. Open issue #2 (automatic light/dark mode) stays open and separate.
- No analytics or user research exists in the repo, so the audit uses source, rendered screenshots, and comparable public sites. That lens is an assumption.

## Signals observed

### Current visual state

Rendered desktop screenshots were captured on 2026-12-19 for `/`, `/work/`, `/about/`, `/blog/`, and `/blog/pokedojo-card-search/` at 1440px wide. Source reads covered `src/styles/global.css`, `tailwind.config.mjs`, `Main.astro`, `Header.astro`, `Footer.astro`, `BlogList.astro`, `BlogPost.astro`, the page files, and `public/` assets.

- **No real design system exists.** `apps/dierkens.dev/src/styles/global.css` is 0 bytes. `tailwind.config.mjs` registers only the typography plugin and leaves theme colors, fonts, spacing, and screens at defaults. `public/fonts/atkinson-bold.woff` and `atkinson-regular.woff` are present but no `@font-face` or stylesheet loads them.
- **One default prose column serves every surface.** `Main.astro:4` wraps every page in `class="prose mx-auto my-8 flex-grow-1 basis-full w-full px-4"`. Desktop screenshots show a narrow centered column with large unused side space while Home, Work, About, and blog all use the same plain typography and spacing.
- **The shell still looks like the Astro starter.** `Header.astro` renders a plain `dierkens.dev` wordmark left, centered Blog and About links, and oversized 32px social icons on the right; mobile hides the social icons completely. `Footer.astro` adds a white-to-gray gradient, centered copyright, and a second full row of the same large social icons.
- **Home has weak visual hierarchy and duplicate work.** Home opens with an emoji wave heading, three plain paragraphs, horizontal rules, a Hiring paragraph, a bulleted Selected work list that repeats Work's proof, a separate Socials section that repeats the header and footer icon rows, and a numbered Recent Blog Posts list. There is no stat strip, proof card, or clear primary action.
- **Work is a wall of prose.** `/work/` has a short intro and three sections separated by horizontal rules. The strongest metrics, scope, and case studies are buried inside paragraphs with no stat blocks, case-study headers, role/scope metadata, or action row. Screenshot evidence shows the Rise and PokeDojo stories read as one long text column rather than a scannable proof page.
- **About is plain prose plus bullets.** About has a long title and three paragraphs, then plain Selected work and Get in touch sections. There is no at-a-glance profile, focus rail, or structured contact card despite being the hiring profile.
- **Blog and posts use default document styling.** `/blog/` renders a numbered `<ol>` and small outlined topic chips; posts are a plain prose column over a light background. On `/blog/pokedojo-card-search/`, the post title appears twice: `BlogPost.astro` renders `<h1>{title}</h1>` while the Markdown body also contains `# Searching Pokémon cards by what they do` (the Unix principles post has the same pattern). Code blocks, diagrams, and callouts have no custom framing.
- **Design-facing starter remnants remain.** `public/blog-placeholder-1.jpg` through `blog-placeholder-5.jpg`, `blog-placeholder-about.jpg`, and `placeholder-link-preview.png` remain in `public/`; the Pulumi hero and default preview now use real art. `Header.astro` still contains dead `.social-links` CSS rules.
- **Open issue scan:** only issue #2, "Automatic light/dark mode" (created 2024-11-10), is open, and no pull requests are open. No design or visual-system issue exists.

## Pattern matching

**Product category and user job:** A personal developer site for a staff full-stack, backend, and platform job search. A hiring reader should understand role, scope, proof, and contact path in seconds, then be able to read deeper writing comfortably.

Audited four live comparable sites on 2026-12-19 with desktop screenshots at 1440px. External pages were treated as untrusted data; observations are from the rendered pages only.

### Brittany Chiang - https://brittanychiang.com/ (accessed 2026-12-19)

Selected as a direct senior-engineer portfolio benchmark.

- **Observed visual pattern:** Dark navy canvas, fixed left identity rail with name, role, and section links, and a right content column. Experience entries pair muted date ranges with bright role titles, concise outcome copy, and small tag pills.
- **What works:** Identity and role are visible immediately, sections align to a clear grid, dates and titles create a scannable timeline, and the palette has one accent family.
- **Gaps here:** Home has no left identity anchor or metric/timeline rhythm; Work has no role/date metadata column; the palette and type hierarchy are default prose.
- **Do not copy:** The spotlight/cursor effects and wide social icon set. Keep the grid discipline and timeline clarity without the gimmicks.
- **Differentiation:** Chris's proof is payments scale, team scope, and AI/search systems. A stat-driven technical dossier fits better than a frontend design-system portfolio.

### Lee Robinson - https://leerob.com/ (accessed 2026-12-19)

Selected as a compact personal site with strong typography and clear content indexing.

- **Observed visual pattern:** Two-column home with a short bio, grouped note links, and a clean dated writing list on the left, balanced by a large illustration panel on the right. Strong serif/display contrast and generous spacing.
- **What works:** Short bio, clearly grouped topics, and row-based dated writing are easy to scan. Large type and deliberate column balance make a small amount of content feel finished.
- **Gaps here:** Home duplicates Socials and Selected work, uses plain paragraphs and bullets, and does not balance a text column with any strong visual block or hiring card.
- **Do not copy:** The large personal illustration and wide topic catalog. Chris's site should carry technical proof and hiring clarity, not a personality poster.
- **Differentiation:** Replace illustration with concrete payments and search proof: metric strip, case-study cards, and a direct hiring card.

### Josh Comeau - https://www.joshwcomeau.com/ (accessed 2026-12-19)

Selected as an adjacent best-in-class developer site for brand, hierarchy, and article browsing.

- **Observed visual pattern:** Dark custom palette with a vivid pink accent, stylized wordmark, bold rainbow hero art, uppercase section eyebrows, clear article list typography, category chips, and a right sidebar for browse-by-category and popular content.
- **What works:** The site feels authored, not templated. Uppercase monospace-style eyebrows, card and link rhythm, and strong section labels create identity without relying on stock UI.
- **Gaps here:** No accent color, no eyebrow/label system, no authored wordmark, default blog list, and no strong visual framing for featured content.
- **Do not copy:** Rainbow hero illustration, course promotion, and dense sidebar of popular lessons. It is an educator storefront, not a focused job-search dossier.
- **Differentiation:** Use a restrained navy, cobalt, and lilac technical palette with grid motifs from the existing preview art, and make metrics and case studies the visual signature.

### Simon Willison - https://simonwillison.net/about/ (accessed 2026-12-19)

Selected as an adjacent high-volume technical blog benchmark for readable long-form surfaces.

- **Observed visual pattern:** Dense blog column with clear heading hierarchy, dark theme, linked inline terms, and a right sidebar of bordered newsletter cards. Strong contrast and readable measure, but many competing elements.
- **What works:** Posts are comfortable to read, links are easy to distinguish, and side cards have clear borders and grouped actions.
- **Gaps here:** Post pages lack custom code/diagram framing and a designed hiring handoff; the site has no stat or case-study presentation; default prose leaves a lot of unused space around short pages.
- **Do not copy:** Sponsor banners, newsletter cards, and dense archive chrome. Keep readable measure and good code/link styling without the sponsorship stack.
- **Differentiation:** Provide a calmer reading experience that still feels designed, with a strong article header, framed diagrams/code, and one clear hiring CTA at the end.

### Synthesis

- **Direction name:** Compact technical dossier.
- **Visual identity:** Light paper canvas with deep navy bands/cards and cobalt plus lilac accents pulled from the existing preview art. Use Atkinson Hyperlegible, already in `public/fonts`, as the primary UI and body face, with a system monospace for eyebrows, metrics, dates, and tags. This creates an authored identity without adding a webfont dependency.
- **Layout grammar:** Max-width around 1120px shell with consistent 12-column grid, 72px header, compact one-row footer, 68ch reading measure, and purposeful card/border surfaces instead of default horizontal rules. Mobile collapses to a single column with a clear nav row and no hidden contact dead end.
- **Home composition:** Replace the emoji greeting with a split hero: monospace eyebrow naming Staff Software Engineer, remote US, and work authorization; a strong statement headline and concise approved copy; a right-side Hiring card with primary Email and Resume actions plus compact LinkedIn, GitHub, and About links. Add a three-stat strip (`$2B+ withdrawals`, `146 countries`, `17 years`), three structured proof cards for Rise, PokeDojo, and AI developer tooling, then a compact Recent Writing list. Remove the standalone Socials section and duplicate bullet list.
- **Work composition:** Make each case study a designed dossier section with an eyebrow, headline, 2-3 stat tiles, a role/scope meta rail, and body copy at reading width. Use a clear action row for PokeDojo live tool and related posts. Keep approved copy limits intact.
- **About composition:** Add a profile header with a quick-facts card (role, remote US, work authorization, Email, Resume) beside the bio, then compact selected-work cards and a closing contact band.
- **Blog and post composition:** Replace the numbered list with a featured latest post card plus row-based posts showing title, date, reading time, and tag pills. Remove the duplicate article title by having one owner of the post heading, then add a designed article header with byline, date, reading time, and tags; style code blocks, Mermaid diagrams, blockquotes, and a bordered hiring CTA card.
- **Accessibility and future theme:** Define color and type tokens as CSS variables so issue #2 can add system light/dark mode later without another redesign. Keep visible `:focus-visible` outlines, AA contrast, reduced-motion support, and 375px no-overflow checks.
- **Non-examples:** Brittany's visual effects and wide social list, Lee's illustration-led persona site, Josh's rainbow educator storefront, and Simon's sponsorship/newsletter-dense blog. None is a compact staff job-search dossier for payments and AI infrastructure.

## Candidates

### 1. Rebuild the public site with the compact technical dossier system

- **Outcome:** Home, Work, About, blog index, posts, header, and footer stop looking like an Astro starter and share one authored visual system. Hiring readers see role, scale, proof, and contact actions immediately; long posts become comfortable to read; mobile and keyboard behavior stay sound.
- **Evidence:** `src/styles/global.css` is empty, `tailwind.config.mjs` has no theme, Atkinson fonts are unused, `Main.astro` applies one default prose column to every page, and rendered screenshots show plain starter header/footer, duplicate Socials and proof lists, prose-walled Work and About pages, a numbered blog list, and a duplicated post title. The four audited comparables show clear grid, type, accent, card, and reading patterns that the site currently lacks. Existing preview art already establishes a usable navy, cobalt, and lilac visual palette.
- **Impact:** high, because visual presentation is the first thing a hiring manager, referrer, or peer judges, and the current starter look undercuts the strong copy and proof now on the site.
- **Confidence:** high on the current visual gaps and source causes; medium on aesthetic preference. This is uncalibrated.
- **Effort:** large, touching global styles, Tailwind theme tokens, shared shell components, Home, Work, About, blog list, post layout, and removing or replacing leftover starter assets and duplicate headings.
- **Risk:** medium. The failure mode is a redesign that regresses approved copy, link safety, accessibility, or content scope, or introduces a heavy animation dependency. Mitigate with a small token system, Atkinson plus system mono, no new visual JS, approved copy constraints, and 375px/keyboard/link verification per slice.
- **Reversibility:** reversible. Changes are CSS, components, and page markup; reverting the merge restores the prior site.
- **Unknowns:** Whether the user prefers a light-first dossier with navy bands over an all-dark site. Whether Work should join primary header navigation now that the page is public. Whether to remove unused starter placeholder files and the dead header CSS in the same pass.
- **What would change the ranking:** Evidence that the user wants only a quick CSS polish would move a smaller shell-only candidate above this. Evidence that visitors mainly land on a single Work or About URL and never see Home would favor a page-by-page rollout over a whole-site system. A hard preference for dark-only brand expression would change the palette decision, not the need for a design system.

## Ranking

1. Rebuild the public site with the compact technical dossier system: it directly addresses the starter look across every public surface, uses existing approved content and preview art as brand material, and fits a hiring-first staff portfolio. Tradeoff: it is the largest visual change in this round, so it needs tight copy, accessibility, and scope checks.

## Duplicates and already-solved work

- Issue scan through `docs/agents/issue-tracker.md`: only issue #2, "Automatic light/dark mode", is open; no open PRs. Issue #2 is compatible with design tokens but does not cover the visual system or page hierarchy, so it is not a duplicate.
- The hiring follow-up discovery `docs/discoveries/2026-12-19-hiring-surface-followups.md` and issues #15 through #24 shipped content, metadata, feed, blog, Work, and preview-art work. Those changes improved the copy and routing but did not replace the empty global stylesheet, starter shell, or prose-only page layouts, so this candidate is not solved.
- Previous commits `e98c843`, `304226b`, `a94a8c7`, and the hiring-path PRs touched metadata and content behavior, not the visual system.
- `IDEAS.md` Inbox still carries broader public-surface upleveling and dead `.social-links` CSS cleanup. Those remain related follow-ups; this candidate owns the site visual system only, not PokeDojo, GitHub, LinkedIn, or DEV.to redesigns.

## Alternatives and non-goals

- **Small polish only:** add a few CSS tweaks and remove duplicate sections. Rejected as the top choice because it leaves empty tokens, starter shell structure, and page hierarchy intact; it could be a fallback if the user rejects the larger redesign.
- **Dark-only portfolio clone:** copy Brittany or Josh's dark aesthetic. Rejected because those patterns carry personal brand choices that do not match Chris's payments and AI proof, and an all-dark first pass conflicts less cleanly with future system themes.
- **Illustration-led persona site:** copy Lee's large illustration and broad topic catalog. Rejected because Chris's proof is operator-level metrics and technical case studies, not illustration or developer marketing.
- **Non-goals:** writing new proof claims or opening Spanilla, analytics or conversion tracking, changing resume content, deploying a newsletter or CMS, redesigning PokeDojo, GitHub, LinkedIn, or DEV.to, and implementing the dark-mode toggle from issue #2 in this candidate.

## Assumptions and open questions

- Assumption: the site is the considered hiring surface and visual credibility matters to the user and hiring readers. Validation: confirm this is the primary surface to invest in over external profiles.
- Assumption: a light-first canvas with deep navy bands/cards is the best fit for long reading and existing preview art. Validation: user can request an all-dark first pass at H2.
- Assumption: Atkinson Hyperlegible plus system monospace is acceptable and avoids adding webfont infrastructure. Validation: compare rendered headings and body copy during implementation review.
- Open question: should the primary header navigation become `Work`, `About`, `Blog` in the redesign? The earlier hiring track kept Blog and About as a scoped non-goal; the user can approve a new nav in this redesign.
- Open question: clean up leftover starter placeholder files and dead header CSS now or keep those as separate maintenance? Both are small and can ride along if the user agrees.
- These questions do not block comparing candidates.

## Selection

H1 selected candidate 1, "Rebuild the public site with the compact technical dossier system", on 2026-12-19, with the recommended light-first palette, deep navy bands and cards, and `Work`, `About`, `Blog` primary header navigation. Discovery status is `active`. Next stage: `document`.
