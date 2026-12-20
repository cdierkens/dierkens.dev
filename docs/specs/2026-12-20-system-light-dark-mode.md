---
title: Honor system light and dark mode
status: active
date: 2026-12-20
---

# Honor system light and dark mode

## Problem

The dossier redesign shipped a light palette on CSS variables through issues #36 through #42, but readers with a dark system preference still receive the light theme on every public route. `apps/dierkens.dev/src/styles/global.css:18-54` defines light tokens only, `Html.astro:5` and `BaseHead.astro:47-81` emit no `color-scheme` or `theme-color` handling, and `MermaidLoader.astro:7-20` hardcodes light Mermaid colors. Code blocks use Shiki `github-dark` colors on a navy surface, while inline code and blockquotes use a light tint. Open issue #2 asks for system-driven light and dark mode through CSS variables (`https://github.com/cdierkens/dierkens.dev/issues/2`, body). This track closes that gap without a manual toggle or a redesign.

Night readers currently get a bright page despite their operating system setting. The light theme already serves daytime review, and there is no analytics or user research measuring how many readers want dark mode (`docs/discoveries/2026-12-20-post-discovery-and-theme-polish.md:147,193`). The change is still broad: every page, shared shell, card, band, tag, post code surface, table, Mermaid diagram, and focus state must stay readable and consistent under both preferences.

## Goals and success signals

- A reader whose system preference is `light` receives the shipped light dossier with the same token values, layout, copy, focus styling, and behavior as main `d5a1685`.
- A reader whose system preference is `dark` receives a coherent dark dossier on every public route, with dark paper and surface colors, readable cards and bands, dark code and diagram surfaces, and visible focus outlines.
- Browser UI color scheme and theme color match the active preference on every page through `color-scheme` and `theme-color` handling.
- Mermaid diagrams and Shiki code blocks remain readable in both preferences; dark mode has no leftover white or light-tint surfaces, and live system preference changes update CSS and existing Mermaid diagrams without a page reload.
- Approved copy, contact destinations, link safety, draft filtering and preview behavior, canonical and social metadata, and the no-manual-toggle constraint remain intact.
- Success signals:
  - Computed styles across `/`, `/work/`, `/about/`, `/blog/`, and the four published posts match the light tokens under light emulation and the dark token table under dark emulation.
  - Every public route at 1280px and 375px passes no-overflow, visible-control, contrast, and focus checks in both preferences.
  - `pnpm --filter @dierkens.dev/dierkens.dev check` passes with generated `apps/dierkens.dev/dist` removed first, and `pnpm --filter @dierkens.dev/dierkens.dev build` passes.
  - Rendered pages, RSS, draft routing, copy scans, and link-safety checks match the shipped baseline.

## Users and use cases

- **Primary:** a hiring manager, referrer, recruiter, or peer reading the dossier at night with a dark operating system preference, on desktop or a 375px phone. They should scan role, proof, case studies, writing, and contact actions on a dark surface without mixed bright panels or unreadable code and diagrams.
- **Primary light-preference reader:** sees the same shipped light theme as today, with no new toggle or layout shift.
- **Keyboard and screen-reader users:** reach the same controls in the same order with visible `:focus-visible` outlines on all surfaces in both preferences.
- **Chris sharing pages or stale links:** keeps the same URLs, copy, share metadata, contact links, resume link, and draft behavior. No reader-facing control or stored preference is introduced because issue #2 asks for system settings only.
- **Current workaround:** dark-preference readers get a bright light theme until they change their operating system appearance or use browser-level overrides.

## Requirements

1. `apps/dierkens.dev/src/styles/global.css` keeps the existing light color token values on `:root` as the default palette, with no change to the fourteen light values or the existing type and layout tokens.
2. `apps/dierkens.dev/src/styles/global.css` adds a `@media (prefers-color-scheme: dark)` `:root` block that overrides all fourteen color tokens to the exact dark values in the Decisions table.
3. `apps/dierkens.dev/src/styles/global.css` declares `color-scheme: light` on `:root` by default and `color-scheme: dark` on `:root` inside the dark media query, so computed `color-scheme` matches the active preference.
4. `apps/dierkens.dev/src/components/BaseHead.astro` emits `<meta name="color-scheme" content="light dark" />` in the head of every page without changing existing head tags.
5. `apps/dierkens.dev/src/components/BaseHead.astro` emits two `theme-color` meta tags on every page: content `#F6F8FC` for `media="(prefers-color-scheme: light)"` and content `#070D1C` for `media="(prefers-color-scheme: dark)"`.
6. In dark mode, every shared and page surface resolves through the dark tokens: `body` uses `--color-paper`, header and footer use `--color-surface`, `.card` uses `--color-surface` and `--color-border`, `.band` uses `--color-navy`, tags and rows use their existing token rules, Work stat tiles and meta rails use the dark tokens, About facts and work cards use dark tokens, and post hero frames use dark surface and border tokens.
7. In dark mode, the Home `.hiring-card .button-primary` text color resolves to `var(--color-navy)` through a page-local media rule in `apps/dierkens.dev/src/pages/index.astro`, while the light rule keeps `var(--color-on-navy)`.
8. In dark mode, the About contact `.about-contact .about-action-primary` background and border resolve to `var(--color-on-navy)` and its text color resolves to `var(--color-navy)` through a page-local media rule in `apps/dierkens.dev/src/pages/about.astro`, while the light rule stays unchanged.
9. The existing `:focus-visible` rules in `global.css:116-124` remain, and in dark mode focus outlines compute to `#8AB4FF` on light-text surfaces and `#C7B8FF` on `.band` or `[data-surface="navy"]` surfaces, with 2px width, 2px offset, no outline removal, and at least 3:1 contrast against adjacent surfaces.
10. Post code blocks keep `--color-code-surface` at `#0B1535` in both preferences, force the `pre.astro-code` background to that token, keep Astro's inline `github-dark` base code text `#E1E4E8` and syntax span colors unchanged, and keep the `#A6B4D6` comment override for `#6A737D` spans.
11. Every rendered token in code blocks, including syntax spans, base code text, and comment overrides, has at least 4.5:1 contrast against `--color-code-surface` in both preferences.
12. Post inline code and blockquotes use `--color-inline-code` for their background and `--color-ink` for text; in dark mode those resolve to `#1C294C` and `#E8EDF8`, and both meet at least 4.5:1 contrast with blockquote accent borders from `--color-cobalt` visible.
13. `apps/dierkens.dev/src/components/MermaidLoader.astro` keeps its conditional dynamic import, renders only when `pre.mermaid` exists, and adds no new dependency or separate script to the site.
14. Under a light system preference, Mermaid initializes with `theme: "base"`, the existing Atkinson sans `fontFamily`, and the existing light `themeVariables` unchanged.
15. Under a dark system preference, Mermaid initializes with `theme: "base"`, `darkMode: true`, the same Atkinson sans `fontFamily`, and the exact dark `themeVariables` listed under Decisions.
16. Mermaid diagrams match the active `prefers-color-scheme` at load and update to the matching palette when the system preference changes without a page reload, re-rendering from each diagram's original source with no duplicated SVG wrappers or uncaught errors.
17. No manual theme toggle, switch, stored preference, query parameter, cookie, `data-theme` control, or non-Mermaid theme JavaScript is added; CSS `prefers-color-scheme` is the only theme selector for layout and UI styles.
18. Existing approved visible copy, link destinations, external new-tab `target="_blank" rel="noopener noreferrer"` attributes, and internal, resume, and `mailto:` same-tab behavior remain unchanged on every route.
19. Existing head metadata (title, description, canonical URL, author meta, Person JSON-LD, Open Graph and Twitter tags, `og:type`, and preview images) remains unchanged except for the additive `color-scheme` and `theme-color` tags, and `astro.config.mjs`, `consts.ts`, `rss.xml.js`, `content/config.ts`, and `pages/blog/[...slug].astro` stay unchanged.
20. The unpublished draft `options-object-pattern.md` stays absent from Home Recent Writing, the blog index, Topics, and `/rss.xml`; non-dev `/blog/options-object-pattern/` still redirects to `/404`; its `astro dev` preview renders the active theme with one post title heading.
21. Added or modified source contains no em dash, double-hyphen punctuation between words, Spanilla name or link, unapproved Rise claim, private job-search data, analytics or UTM code, new asset, new webfont, or new external request; rendered copy scans exclude unchanged code blocks and Mermaid diagram source.
22. All site implementation changes stay within `apps/dierkens.dev/src/styles/global.css`, `apps/dierkens.dev/src/components/BaseHead.astro`, `apps/dierkens.dev/src/components/MermaidLoader.astro`, `apps/dierkens.dev/src/pages/index.astro`, and `apps/dierkens.dev/src/pages/about.astro`; no other site files, package manifests, lockfiles, assets, or prior dated docs under `docs/` are edited.
23. Desktop 1280px and mobile 375px verification covers every public HTML route (`/`, `/work/`, `/about/`, `/blog/`, `/blog/pokedojo-card-search/`, `/blog/unix-principles-for-ai-agents/`, `/blog/pulumi-interpolate/`, and `/blog/success-job/`) under both light and dark emulated preferences, with no horizontal overflow, no clipped header or footer controls, preserved desktop layout, and code, Mermaid, and hero media contained within their own scroll or max-width boxes.
24. A contrast audit covers every rendered token pairing in both preferences, including card and band text, muted text, links, tags, primary and secondary actions, inline code, blockquotes, code blocks, tables, Mermaid diagram text and borders, and focus outlines, with WCAG 2.1 AA text ratios recorded; dark UI boundaries, dark controls, and focus indicators meet at least 3:1, while unchanged light border tokens are recorded as the accepted shipped baseline.
25. `pnpm --filter @dierkens.dev/dierkens.dev check` passes after generated `apps/dierkens.dev/dist` is removed, and `pnpm --filter @dierkens.dev/dierkens.dev build` passes with no new dependency or lockfile diff.

## Acceptance criteria

- [ ] A1: `global.css` contains the fourteen existing light color tokens with their exact main `d5a1685` values on default `:root`, and computed light-preference values on all public routes equal those tokens.
- [ ] A2: `global.css` contains a `@media (prefers-color-scheme: dark)` `:root` block setting all fourteen color tokens to the exact dark values in the Decisions table, and dark-preference computed values match each token.
- [ ] A3: Computed `color-scheme` on `document.documentElement` is `light` under light emulation and `dark` under dark emulation.
- [ ] A4: Every rendered public page head contains `<meta name="color-scheme" content="light dark" />` and existing head meta tags remain present and unchanged except for the additive tags.
- [ ] A5: Every rendered public page head contains `<meta name="theme-color" content="#F6F8FC" media="(prefers-color-scheme: light)" />` and `<meta name="theme-color" content="#070D1C" media="(prefers-color-scheme: dark)" />`.
- [ ] A6: Under dark emulation, computed backgrounds and borders for body, header, footer, cards, bands, tags, blog rows and featured card, Work tiles and meta rails, About facts and work cards, and post hero frames match the dark token values, and no large surface computes to light `#F6F8FC`, `#FFFFFF`, or `#EAEFFA`.
- [ ] A7: Under dark emulation, Home Hiring `.button-primary` links compute text `#1A2B57` on background `#8AB4FF`; under light emulation they match the shipped `#F6F8FF` on `#1D4ED8` styling.
- [ ] A8: Under dark emulation, About contact `.about-action-primary` links compute background and border `#F6F8FF` with text `#1A2B57`; under light emulation they match the shipped `#FFFFFF` background and `#0B1535` text.
- [ ] A9: Keyboard focus on interactive controls across every public route in dark mode shows a 2px `#8AB4FF` outline with 2px offset on paper or surface and a 2px `#C7B8FF` outline with 2px offset inside `.band` or `[data-surface="navy"]`, with at least 3:1 contrast and no focus outline removed.
- [ ] A10: `pre.astro-code` computed background is `#0B1535` in both preferences; base code text computes `#E1E4E8`, comment spans compute `#A6B4D6`, and non-comment syntax spans keep their `github-dark` colors with no `astro.config.mjs` Shiki change.
- [ ] A11: Every code block token, base text, syntax span, and comment override has computed contrast of at least 4.5:1 against `#0B1535` in both preferences.
- [ ] A12: Inline code and blockquotes compute background `#1C294C` and text `#E8EDF8` in dark mode, keep shipped light values in light mode, meet at least 4.5:1 contrast, and render blockquote accent borders from `--color-cobalt`.
- [ ] A13: `MermaidLoader.astro` imports Mermaid dynamically only when `pre.mermaid` exists, has no new dependency or extra script tag on any route, and post routes without diagrams make no Mermaid request.
- [ ] A14: Under light emulation, Mermaid source keeps `theme: "base"`, the Atkinson sans font family, and the six existing light `themeVariables` with their exact values.
- [ ] A15: Under dark emulation, Mermaid source uses `theme: "base"`, `darkMode: true`, the Atkinson sans font family, and every dark `themeVariables` key and value listed under Decisions.
- [ ] A16: On `/blog/pokedojo-card-search/`, the four Mermaid diagrams render non-empty SVGs with dark fills and strokes matching the dark variables; switching emulated preference light to dark and dark to light updates all diagrams without reload, duplicate wrappers, or console errors.
- [ ] A17: Rendered pages contain no theme toggle, switch, select, or stored-preference control; source has no theme `localStorage`, `sessionStorage`, cookie, query-param, or `data-theme` switching, and only `MermaidLoader.astro` reads `matchMedia` for diagram theming.
- [ ] A18: Copy, link, and role checks show unchanged approved visible text, unchanged hrefs, `target="_blank" rel="noopener noreferrer"` only on external new-tab links, and no `target` on internal, resume, or `mailto:` links on all public routes.
- [ ] A19: Rendered head metadata, canonical URLs, descriptions, Person JSON-LD, Open Graph and Twitter tags, preview images, `astro.config.mjs`, `consts.ts`, `rss.xml.js`, `content/config.ts`, and `pages/blog/[...slug].astro` match main `d5a1685` apart from the two additive color meta changes.
- [ ] A20: `/blog/options-object-pattern/` stays absent from Home, blog index, Topics, and `/rss.xml`; in dev it renders the theme under both preferences with one post title heading; outside dev it returns the existing redirect to `/404`.
- [ ] A21: Grep and copy scans over changed files and rendered visible copy outside `<pre>` and `<code>` elements and outside Mermaid diagram source find no em dash, no double-hyphen punctuation between words, no Spanilla mention or link, no unapproved Rise claim, no private job-search data, no analytics or UTM code, no new asset or webfont, and no new external request; unchanged Markdown content and approved Mermaid edge syntax such as `DEC -- invalid` are excluded from the double-hyphen scan.
- [ ] A22: `git diff --name-only d5a1685` combined with `git status --porcelain --untracked-files=all` and `git ls-files --others --exclude-standard` shows only the five named site files plus new lifecycle docs under `docs/`, with no package manifest, lockfile, asset, or prior dated doc edits; prior dated docs under `docs/` match their pre-change SHA-256 checksums recorded at verification start.
- [ ] A23: Automated browser checks at 1280px and 375px under light and dark emulation on all eight public routes show no horizontal overflow, all header and footer controls visible, desktop layout preserved, and code, Mermaid, and hero media contained inside their scroll or max-width boxes.
- [ ] A24: A recorded contrast audit covers every token pairing in both preferences and reports all normal text at least 4.5:1, large text at least 3:1, dark UI boundaries, dark controls, and both preferences' focus indicators at least 3:1, and records unchanged light `--color-border` `#D6DDED` at 1.28:1 on paper, 1.36:1 on surface, and 1.18:1 on inline code as the accepted shipped baseline.
- [ ] A25: After removing `apps/dierkens.dev/dist`, `pnpm --filter @dierkens.dev/dierkens.dev check` exits 0; `pnpm --filter @dierkens.dev/dierkens.dev build` exits 0; `git diff -- package.json pnpm-lock.yaml apps/dierkens.dev/package.json` is empty.

## Non-goals

- No manual theme toggle, switch control, theme menu, stored preference, cookie, query parameter, or user-account setting.
- No redesign, layout change, type-scale change, spacing change, new component structure, or visible copy change.
- No new dark hero or share image variants; existing images stay at their current paths and files. The post frame uses dark tokens around the existing hero image.
- No change to Shiki highlight theme, `astro.config.mjs`, markdown plugins, content schema, post routes, RSS, sitemap, or canonical and social metadata.
- No change to contact destinations, resume content, PokeDojo, GitHub, LinkedIn, Bluesky, or external profile behavior.
- No 404 recovery page, skip link, post metadata, or image-weight work from the sibling candidates.
- No analytics, UTM parameters, theme usage measurement, framework, dependency, or webfont.
- No edits to prior dated specs, briefs, discoveries, plans, tickets, reports, or tracker state. H2 approval and later stages handle the new spec lifecycle separately.

## Decisions

### Dark token values

| Token | Light value (unchanged) | Dark override |
| --- | --- | --- |
| `--color-paper` | `#F6F8FC` | `#070D1C` |
| `--color-surface` | `#FFFFFF` | `#111C37` |
| `--color-navy` | `#0B1535` | `#1A2B57` |
| `--color-navy-raised` | `#132149` | `#22356A` |
| `--color-ink` | `#111A33` | `#E8EDF8` |
| `--color-muted` | `#4A5673` | `#B6C2DC` |
| `--color-border` | `#D6DDED` | `#667BB2` |
| `--color-cobalt` | `#1D4ED8` | `#8AB4FF` |
| `--color-lilac` | `#7C5CE6` | `#A78BFA` |
| `--color-lilac-soft` | `#C7B8FF` | `#C7B8FF` |
| `--color-on-navy` | `#F6F8FF` | `#F6F8FF` |
| `--color-on-navy-muted` | `#BCC7E6` | `#BCC7E6` |
| `--color-code-surface` | `#0B1535` | `#0B1535` |
| `--color-inline-code` | `#EAEFFA` | `#1C294C` |

**Chosen palette reason:** the dark tokens preserve the navy, cobalt, and lilac identity from the shipped design and preview art while inverting paper and ink for night reading. The navy band becomes a slightly raised dark surface (`#1A2B57`) above deeper paper (`#070D1C`), cards lift to `#111C37`, and borders step to `#667BB2`. Cobalt brightens to `#8AB4FF` for links and focus rings, while `#C7B8FF` stays the on-navy focus and Work action accent. Selected pairings: ink/paper 16.52:1, ink/surface 14.38:1, muted/paper 10.84:1, muted/surface 9.43:1, on-navy/navy 12.96:1, on-navy-muted/navy 8.15:1, cobalt/paper 9.28:1, cobalt/surface 8.07:1, cobalt/inline-code 6.83:1, navy/lilac-soft 7.68:1, surface/cobalt 8.07:1, navy/cobalt 6.58:1, ink/inline-code 12.17:1, lilac-soft/navy 7.68:1, border/paper 4.65:1, border/surface 4.05:1, border/navy 3.30:1, border/inline-code 3.43:1, and border/code-surface 4.30:1.

**Accepted light border baseline:** the shipped light `--color-border` `#D6DDED` stays unchanged as required by Requirement 1 and measures 1.28:1 on paper, 1.36:1 on surface, and 1.18:1 on inline code. Those decorative card, tag, row, table, header, footer, hero, Mermaid, and Work tile borders are recorded as the shipped baseline; the 3:1 boundary requirement in Requirement 24 and A24 applies to dark borders, dark controls, and focus indicators, not to these frozen light tokens.

### Color scheme and theme color

- **CSS and meta both declare color scheme.** `global.css` sets `:root { color-scheme: light; }` and `@media (prefers-color-scheme: dark) { :root { color-scheme: dark; } }` so browser controls, scrollbars, and form defaults match computed tokens. `BaseHead.astro` also emits `<meta name="color-scheme" content="light dark" />` so the browser can choose early before styles resolve.
- **Theme color follows paper canvas.** `BaseHead.astro` emits `<meta name="theme-color" content="#F6F8FC" media="(prefers-color-scheme: light)" />` and `<meta name="theme-color" content="#070D1C" media="(prefers-color-scheme: dark)" />`. These match body paper backgrounds at both preferences and avoid a mismatched browser bar on mobile.
- **Rejected single `theme-color`:** one fixed value cannot match both light and dark paper and would show a bright or dark mismatch in the opposite preference.
- **Rejected meta-only color scheme:** meta alone does not set computed color-scheme for CSS-dependent UA rendering without a matching property; both are cheap and testable.

### Accent contrast adjustments

- **Home Hiring primary actions** use `--color-cobalt` as background and originally use `--color-on-navy` as text. Once dark mode brightens cobalt to `#8AB4FF` for links, light `#F6F8FF` text on `#8AB4FF` is 1.97:1. A page-local `@media (prefers-color-scheme: dark)` rule in `index.astro` sets `.hiring-card .button-primary` color to `var(--color-navy)`, giving `#1A2B57` on `#8AB4FF` at 6.58:1. The light rule stays untouched.
- **About contact primary actions** use `--color-surface` as background and `--color-navy` as text inside a navy band. In dark mode both are dark (`#111C37` on `#1A2B57`), so a page-local dark rule in `about.astro` sets background and border to `var(--color-on-navy)` and text to `var(--color-navy)`, giving `#1A2B57` on `#F6F8FF` at 12.96:1. The light rule stays untouched.
- **About card primary actions** need no override: background `--color-cobalt` `#8AB4FF` with text `--color-surface` `#111C37` gives 8.07:1 in dark, while light keeps `#FFFFFF` on `#1D4ED8` at 6.70:1.
- **Focus outlines need no new selector:** dark cobalt `#8AB4FF` on paper/surface/inline surfaces ranges from 6.83:1 to 9.28:1, and dark lilac-soft `#C7B8FF` on navy is 7.68:1. Existing 2px outline and 2px offset remain in both preferences.

### Code and diagram treatment

- **Keep Shiki `github-dark` code surface `#0B1535` in both preferences.** Astro emits `github-dark` syntax colors with inline pre base text `#E1E4E8` (which overrides the non-important `global.css` pre color rule in rendered output), and the existing `global.css` already forces pre backgrounds to `#0B1535` and comments to `#A6B4D6`. Verified contrasts on `#0B1535`: base `#E1E4E8` 14.04:1, `#B392F0` 7.06:1, `#9ECBFF` 10.61:1, `#F97583` 6.74:1, `#79B8FF` 8.62:1, `#FFAB70` 9.64:1, `#A6B4D6` 8.63:1. Changing the code surface for dark mode would risk the syntax palette and is unnecessary.
- **Dark inline code and blockquotes use `--color-inline-code: #1C294C` and `--color-ink: #E8EDF8`.** This removes the light `#EAEFFA` tint from dark posts while keeping blockquote accent border `--color-cobalt` `#8AB4FF` at 6.83:1 against the tinted surface.
- **Mermaid dark theme variables** use `theme: "base"` with `darkMode: true` and these exact `themeVariables` when dark preference matches:
  - `primaryColor: "#1C294C"`
  - `primaryTextColor: "#E8EDF8"`
  - `primaryBorderColor: "#8AB4FF"`
  - `lineColor: "#BCC7E6"`
  - `secondaryColor: "#2A2455"`
  - `tertiaryColor: "#111C37"`
  - `background: "#111C37"`
  - `mainBkg: "#1C294C"`
  - `nodeBorder: "#8AB4FF"`
  - `textColor: "#E8EDF8"`
  - `nodeTextColor: "#E8EDF8"`
  - `actorBkg: "#1C294C"`
  - `actorBorder: "#8AB4FF"`
  - `actorTextColor: "#E8EDF8"`
  - `signalColor: "#BCC7E6"`
  - `signalTextColor: "#E8EDF8"`
  - `labelBoxBkgColor: "#1C294C"`
  - `labelBoxBorderColor: "#8AB4FF"`
  - `labelBoxTextColor: "#E8EDF8"`
  - `loopTextColor: "#BCC7E6"`
  - `noteBkgColor: "#2A2455"`
  - `noteBorderColor: "#8AB4FF"`
  - `noteTextColor: "#E8EDF8"`
  - `activationBkgColor: "#2A2455"`
  - `activationBorderColor: "#BCC7E6"`
  - `edgeLabelBackground: "#2A2455"`
  - `clusterBkg: "#111C37"`
  - `clusterBorder: "#667BB2"`
  - `altSectionBkgColor: "#111C37"`
  - `sectionBkgColor: "#111C37"`
  - `sectionBkgColor2: "#1C294C"`
  - `gridColor: "#667BB2"`

  The `background` and `tertiaryColor` variables match the dark `--color-surface` token, nodes and actor boxes use `#1C294C`, notes and secondary blocks use `#2A2455`, text is `#E8EDF8`, lines are `#BCC7E6`, and borders are `#8AB4FF`. Computed dark pairings: primary text/primary block 12.17:1, note text/note block 12.08:1, border/primary block 6.83:1, line/surface 10.00:1, border/surface 8.07:1, cluster border and grid line/surface 4.05:1, and cluster border/cluster background 4.05:1.
- **Light Mermaid variables stay exactly as shipped:** `primaryColor: "#E8ECFF"`, `primaryTextColor: "#111A33"`, `primaryBorderColor: "#1D4ED8"`, `lineColor: "#4A5673"`, `secondaryColor: "#EDE9FE"`, `tertiaryColor: "#F6F8FC"`, and the Atkinson font family.
- **Mermaid follows live system changes.** `MermaidLoader.astro` reads `window.matchMedia("(prefers-color-scheme: dark)")`, selects the matching config, stores each diagram's original source before Mermaid consumes it, and re-renders when the media query changes. This avoids a dark page with a stale light diagram until reload. The loader remains the only client-side theme-aware JavaScript and keeps its conditional dynamic import. Rejected reload-only behavior because it leaves a mixed surface after a system change; rejected a manual toggle because issue #2 requests system settings only.

### Scope and verification choices

- **Five-file implementation scope.** Changes stay in `global.css`, `BaseHead.astro`, `MermaidLoader.astro`, `index.astro`, and `about.astro`. Header, Footer, BlogList, FeaturedPostCard, Work, blog index, post layout, content, config, and assets need no edits because they already consume CSS variables.
- **No new automated test harness.** The repo has no test script (`apps/dierkens.dev/package.json` scripts are `dev`, `start`, `check`, `build`, `astro`). Verification uses temporary CDP/browser scripts outside tracked source, `curl` or built HTML checks, contrast math, and `pnpm` check/build. Optional verification reports stay under `docs/reports/` as lifecycle records.
- **Remove generated `dist` before `astro check`.** `IDEAS.md:16` records that `astro check` scans generated `dist/` JS and can OOM when `dist/` exists. Verification removes `apps/dierkens.dev/dist`, runs check, then runs build.
- **Public route matrix:** `/`, `/work/`, `/about/`, `/blog/`, `/blog/pokedojo-card-search/`, `/blog/unix-principles-for-ai-agents/`, `/blog/pulumi-interpolate/`, `/blog/success-job/`, plus the dev draft preview `/blog/options-object-pattern/` for draft checks. `/rss.xml`, metadata, and redirect checks run separately.
- **Verification viewports and preferences:** desktop `1280px` and mobile `375px`, with CDP emulated media `prefers-color-scheme: light` and `dark`. Checks cover computed style tokens, focus-visible keyboard states, overflow, control visibility, code token contrast, Mermaid SVG colors after initial load and live media change, and preserved light baseline values.
- **Assumption:** dark palette ratios in this spec were calculated from sRGB hex values using WCAG 2.1 relative luminance; implementation verification must recalculate from actual computed colors in the browser and stop if any required pairing falls below threshold.

## Open questions

None blocking. H2 reviews the exact dark palette, accent contrast adjustments, Mermaid live-update behavior, and additive `color-scheme`/`theme-color` metadata before planning.

## Risks and rollback

- **Risk:** the dark palette or local overrides leave a mixed light surface or fail AA on a specific component not obvious from source. **Mitigation:** Requirement 6, A6, A23, and A24 require computed-style coverage and screenshots across all routes, both viewports, and both preferences; adjust dark token values only in the media block or add a scoped dark rule within the five allowed files. **Rollback:** revert the five-file change; light theme remains untouched on main.
- **Risk:** shared semantic tokens collide on accent actions (`--color-surface` as text, `--color-navy` as text on light accents). **Mitigation:** A7 and A8 check the two known dark overrides at Home and About contact; A24 covers all action pairings. **Rollback:** remove local rules and reassign existing token roles within the dark media block.
- **Risk:** Shiki syntax colors or comments lose contrast if code surface changes. **Mitigation:** keep `#0B1535` across both preferences, preserve `#A6B4D6` comment override, and measure every rendered span at A11. **Rollback:** restore previous `global.css` code rules; no `astro.config.mjs` change exists to unwind.
- **Risk:** Mermaid live re-render duplicates SVGs, loses source, or errors on media change. **Mitigation:** store original diagram source before first render, rebuild from source on change, and test both light-to-dark and dark-to-light transitions at A16; no new dependency. **Rollback:** restore the prior `MermaidLoader.astro` and record a reload-only limitation if live re-render proves unstable before merge.
- **Risk:** additive `color-scheme` and `theme-color` meta tags break metadata parity expectations. **Mitigation:** preserve every existing head tag and verify parity against main `d5a1685` at A19. **Rollback:** remove the three additive meta tags; CSS color-scheme and dark palette remain functional.
- **Risk:** `astro check` OOMs when generated `dist/` exists. **Mitigation:** remove `apps/dierkens.dev/dist` before check and run build afterward per `IDEAS.md:16`. **Rollback:** clean generated `dist/` and rerun.
- **Risk:** live appearance preference and contrast remain uncalibrated against real readers because no analytics or user research exists. **Mitigation:** H2 reviews palette values now and implementation verification captures desktop and 375px rendered evidence. **Rollback:** tune dark token values within this spec without layout or copy changes.
