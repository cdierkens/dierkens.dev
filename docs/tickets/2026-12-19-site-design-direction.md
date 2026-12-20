# Ticket drafts: Rebuild the public site with the compact technical dossier system

Source spec: `docs/specs/2026-12-19-site-design-direction.md` (`status: active`)
Source plan: `docs/plans/2026-12-19-site-design-direction.md` (`status: active`, plan challenge round 3 pass)
Stable artifact key: `2026-12-19-site-design-direction`
Status: approved at H3 and created as `cdierkens/dierkens.dev#36`, `cdierkens/dierkens.dev#37`, `cdierkens/dierkens.dev#38`, `cdierkens/dierkens.dev#39`, `cdierkens/dierkens.dev#40`, `cdierkens/dierkens.dev#41`, and `cdierkens/dierkens.dev#42`. Draft text preserved below for traceability.

Dependency order: ticket 1 is the foundation. Tickets 2, 3, and 4 can proceed in parallel after ticket 1. Ticket 5 follows tickets 1 and 2. Ticket 6 follows tickets 1 and 4. Ticket 7 follows all earlier tickets.

## 1. Feature Request: Establish the shared dossier tokens, shell, header navigation, and compact footer

**Spec and plan:** `docs/specs/2026-12-19-site-design-direction.md`; `docs/plans/2026-12-19-site-design-direction.md` (Slice 1: Shared dossier tokens, shell, header navigation, and compact footer render on every page)

**What to build:** Every public route loads the two existing Atkinson Hyperlegible font files, paints the paper and ink palette, centers content in a 1120px shell with shared grid and reading-measure primitives, exposes semantic landmarks and visible focus outlines, renders the approved `Work`, `About`, `Blog`, and `Email` header controls with correct active states, and shows a compact footer with the shared contact destinations and no starter chrome or repeated social icon rows.

**Blocked by:** None.

### Summary

The site gets one authored visual foundation and shared shell for every route. Readers see the light paper canvas, deep navy and cobalt and lilac palette from the existing preview art, Atkinson Hyperlegible typography, a clear primary header with a direct Email action, and a compact footer carrying the shared contact and social links.

### Problem Statement

The public site still looks like the Astro starter. The stylesheet has no tokens or rules, the existing Atkinson fonts are never loaded, every page sits in one default prose column, the header hides social icons on mobile and uses starter styling, and the footer repeats a centered 32px social icon row. Readers cannot quickly find primary navigation or a direct contact action, and mobile visitors lose contact access. The visual layer undercuts the approved content and proof already on the site.

### Proposed Solution

Define the specified light-first color tokens, local Atkinson font faces, type stack and type tokens, layout tokens, body and heading line heights, mono label rules, focus-visible rules, reduced-motion rule, and reusable grid, card, band, eyebrow, tag, stat, and reading-measure primitives. Map the same tokens into the site theme without changing existing plugins, content globs, or dependencies.

Replace the shared main wrapper with a semantic main region inside a centered 1120px container. Rebuild the shared header with the `dierkens.dev` wordmark to `/`, a Primary navigation containing exactly `Work` to `/work/`, `About` to `/about/`, and `Blog` to `/blog/`, and a direct `Email` action to `mailto:cjdierkens@gmail.com`. Normalize trailing slashes before comparing first path segments so the right section is active on `/blog/` and nested post routes, and expose `aria-current="page"` only on the active link. Rebuild the footer as a compact dynamic copyright line plus inline text links for `Email`, `LinkedIn`, `GitHub`, `Bluesky`, and `Resume` with the approved destinations and new-tab safety. Remove the starter header and footer CSS and the social icon row imports. Page-level compositions are delivered in later tickets.

### Use Cases

- **Hiring reader on any page:** sees the role and site identity, reaches `Work`, `About`, `Blog`, or `Email` immediately, and can reach social and resume destinations from the footer.
- **Mobile reader at 375px:** sees all header controls and footer links without clipping, overlap, or horizontal overflow.
- **Keyboard or low-motion visitor:** reaches every control in DOM order with a visible focus outline, and gets no transitions or animation when reduced motion is preferred.
- **Future theme work:** consumes one set of CSS custom properties as the single source of truth.

### Additional Context

Requirements 1 through 6 and 10 through 19 of the active spec apply to this slice, with foundation coverage for Requirements 7, 8, 9, 11, 12, 20, and 50 through 52. Acceptance criteria A1 through A6, A10 through A19, and the Header and Footer portions of A20 and A60 apply. Home still carries its temporary Socials section until ticket 2, and deleting the unused social-links component and placeholder images waits for ticket 7. Existing page layouts are rebuilt in tickets 2 through 6. Prior dated specs under `docs/` are not edited.

### Acceptance Criteria

- [ ] The site style layer declares all 14 color tokens with the exact names and hex values from Requirement 1, the six type tokens and type stacks from Requirement 3, the line-height, mono-label, and stat-value rules from Requirement 4, and the six layout tokens from Requirement 5, with 1rem mobile gutters and 1.5rem gutters at 768px and wider.
- [ ] The two existing Atkinson WOFF files load with weight 400 and weight 700 and `font-display: swap`, with no new font file, external font request, or duplicate Tailwind directive.
- [ ] The theme exposes mappings to the CSS custom properties without changing plugins, content globs, or dependencies.
- [ ] The shared shell renders a semantic `main` inside a centered 1120px container with no default prose wrapper, and computed body colors use the paper background and ink text.
- [ ] Rendered pages expose semantic `header`, `nav`, `main`, and `footer` landmarks and remain readable with scripts disabled.
- [ ] Every page header renders the visible `dierkens.dev` wordmark linked to `/`, a Primary navigation with exactly `Work` to `/work/`, `About` to `/about/`, and `Blog` to `/blog/` in that order, and an `Email` action to `mailto:cjdierkens@gmail.com` with no `target`.
- [ ] Header active matching trims trailing slashes from both link and pathname before comparing first segments, keeps `/` exact, marks `Work` on `/work/`, `About` on `/about/`, and `Blog` on `/blog/` and nested post routes with active styling and `aria-current="page"`, and omits `aria-current` on inactive links.
- [ ] At 768px and wider the header shows wordmark, three nav links, and `Email` in one 72px row; at 375px all five controls remain visible, wrap without clipping or overlap, and nav and Email controls have at least 44x44 CSS px hit areas.
- [ ] The header renders no social icon row and retains no `.social-links` rule, starter white background, box-shadow, or active border CSS, and its styles use the design tokens.
- [ ] The footer renders a compact dynamic `© {current year} Christopher Dierkens` line and inline links in order `Email`, `LinkedIn`, `GitHub`, `Bluesky`, `Resume` with the exact Requirement 19 destinations; LinkedIn, GitHub, and Bluesky open a new tab with `target="_blank" rel="noopener noreferrer"`, and Email and Resume use same-tab navigation with no `target`.
- [ ] At 768px and wider the footer is one compact row; at 375px all five links remain visible and wrap without clipping; no gradient or centered 32px icon row remains.
- [ ] Every interactive control receives a visible `:focus-visible` outline of 2px solid cobalt at 2px offset on light surfaces and 2px solid lilac-soft on navy surfaces, with no outline removal without replacement; a reduced-motion rule disables transitions, animations, and smooth scrolling.
- [ ] Reusable 12-column grid with 24px gap, single-column collapse below 768px, card and band surfaces, eyebrow and tag labels, stat values, and 68ch reading-measure primitives are available for later page slices, with no new client-side framework, animation library, or visual script.
- [ ] The existing routes `/`, `/work/`, `/about/`, `/blog/`, `/blog/pokedojo-card-search/`, and `/blog/pulumi-interpolate/` all return 200 with the shared shell.
- [ ] Changes stay within the allowed shell, style, and theme surfaces; protected metadata, constants, config, RSS, content schema, post route, and public assets remain unchanged.

### Verification

- Remove generated build output, then run `pnpm --filter @dierkens.dev/dierkens.dev check && pnpm --filter @dierkens.dev/dierkens.dev build` and expect exit code 0 for both; stop and report if check fails or runs out of memory with build output absent rather than editing tsconfig.
- Static checks on the style and theme definitions confirm every required custom property name and value, both font-face URLs and weights, `font-display: swap`, no external font URL, no added Tailwind directives, focus-visible declarations, and a reduced-motion block; grep the shell components for social-links, starter box-shadow, gradient, and active-border leftovers and expect no matches; confirm the public fonts directory still contains only the two existing WOFF files.
- Start the local dev server, fetch `/`, `/work/`, `/about/`, `/blog/`, `/blog/pokedojo-card-search/`, and `/blog/pulumi-interpolate/`, expect HTTP 200 for all six, and parse the HTML to assert wordmark, Primary navigation order and hrefs, single header Email anchor and target rules, absence of 32px icon rows, exact footer destinations and target and rel rules, dynamic copyright text, shared main container without prose, and required landmarks.
- Active-link checks on rendered HTML confirm `/work/` marks only `Work`, `/about/` marks only `About`, `/blog/` and `/blog/pokedojo-card-search/` mark only `Blog`, `/` marks none, inactive links omit `aria-current`, and active links include active styling.
- Headless Chrome CDP checks at 1280x900 and 768x900 confirm all 14 color tokens compute to the exact hex values, body background and text colors match paper and ink, body font family starts with Atkinson Hyperlegible, body line-height is about 1.65, heading line-height is about 1.1, mono labels are uppercase with 0.08em tracking, stat values are bold mono, container max-width is 1120px, gutters are 24px at 768 and 1280 and 16px at 375, header height is 72px with one row at 768 and 1280, and footer links share one row; confirm both font faces loaded and no external font host was requested.
- Tab traversal on `/` and `/work/` confirms every header and footer control is reached in DOM order with non-empty accessible names and a visible 2px solid cobalt outline at 2px offset on light surfaces; emulate reduced motion and confirm zero transition duration, no animation name, and auto scroll behavior; disable script execution and confirm shell content remains visible.
- CDP mobile checks at 375x812 across all six routes confirm no horizontal overflow, all header controls and footer links visible within the viewport without clipping or overlap, nav and Email hit areas at least 44x44 CSS px, and main gutter 16px.
- Scoped status and diff checks confirm only the allowed shell, style, and theme files changed, with protected metadata, constants, config, RSS, content schema, post route, and public assets unchanged.

### Out of Scope

Home, Work, About, blog index, and post page compositions (tickets 2 through 6); deleting the unused social-links component and placeholder images (ticket 7); removing Home's temporary Socials section (ticket 2); dark-mode toggle or theme switch from issue #2; new fonts, dependencies, frameworks, or scripts; metadata, RSS, sitemap, route, config, or protected asset changes; edits to prior dated docs.

### Potential Challenges

Exact token values and font loading must match the spec without introducing a second copy of Tailwind base styles or a new font request. Focus colors must stay distinct on light and navy surfaces, and the header must fit five visible controls at 375px with usable hit areas. Check can run out of memory when generated build output exists, so generated output is removed first. Header and footer cleanup must avoid touching protected metadata or config files.

---

**Priority**: High
**Estimated Impact**: Significant
**Related Issues**: None

## 2. Feature Request: Rebuild Home as a compact dossier with hero, Hiring card, stats, proof cards, and Recent Writing

**Spec and plan:** `docs/specs/2026-12-19-site-design-direction.md`; `docs/plans/2026-12-19-site-design-direction.md` (Slice 2: Home becomes a compact dossier with hero, Hiring card, stats, proof cards, and Recent Writing)

**What to build:** A hiring reader opening `/` sees the split hero with the exact eyebrow, statement headline, and approved positioning, Rise scope, and Thangs paragraphs; a navy Hiring card with Email and Resume actions plus compact LinkedIn, GitHub, and About links; a three-stat strip; three ordered proof cards for Rise, PokeDojo, and AI developer tooling; and compact Recent Writing with the latest three published posts and an All writing link. No emoji heading, duplicate Selected work list, standalone Socials section, or horizontal rules remain.

**Blocked by:** Feature Request: Establish the shared dossier tokens, shell, header navigation, and compact footer.

### Summary

Home becomes a quick-scan dossier for hiring readers. Role, remote US, work authorization, proof metrics, three proof cards, direct Email and Resume actions, and the latest writing appear in one compact layout instead of starter prose, an emoji heading, duplicate lists, and horizontal rules.

### Problem Statement

Home currently opens with an emoji heading, horizontal rules, a Hiring block, a Selected work bullet list that duplicates Work, a standalone Socials section, and a numbered Recent Blog Posts list. A hiring reader has to scroll and sift to find role, scope, proof metrics, and contact actions, and the presentation weakens strong approved content.

### Proposed Solution

Compose Home from the shared dossier primitives in the shell. Use a split hero with the exact mono eyebrow `Staff Software Engineer · Remote US · Authorized to work in the US without sponsorship`, the exact heading `I build payments infrastructure and AI developer tooling.`, and the existing approved positioning, Rise scope, and Thangs paragraphs. Place a navy Hiring card beside it using the exact approved heading and copy, primary `Email` and `Resume` actions, and compact `LinkedIn`, `GitHub`, and `About` links.

Add a static three-stat strip with the exact value and label pairs. Add three proof cards in Rise, PokeDojo, and AI developer tooling order using existing approved summaries and the exact internal and external links. Replace the numbered blog list with a non-numbered compact row list that shows the latest three published posts sorted by published date descending, with title link only, displayed date, reading time, static tag labels, and an `All writing` link to `/blog/`. Update the shared compact row list so the blog index also stays draft-free until ticket 5 adds its featured card. Remove the emoji greeting, Selected work list, Socials section, social-links import, and all `<hr>` dividers.

### Use Cases

- **Hiring manager or recruiter:** scans role, remote US, work authorization, three proof metrics, and three proof cards within seconds and reaches Email or Resume directly.
- **Referrer or peer:** follows a proof card to the relevant Work case study or supporting post, or opens the live PokeDojo tool in a new tab.
- **Returning reader:** sees the three latest published posts with dates, reading time, and exact tag labels, and reaches the full blog from `All writing`.
- **Mobile reader at 375px:** reads a single-column stack with no horizontal overflow and usable primary action targets.

### Additional Context

Requirements 21 through 27 apply to this slice, with page portions of Requirements 7 through 11, 50 through 55, and acceptance A21 through A27 plus partial A7 through A12 and A50 through A55. This ticket also removes Home as an importer of the unused social-links component for A20 and A60. Home proof-card fragment links to Work sections are added in ticket 3 and verified there; route resolution is checked here. Blog index Topics and featured composition and post layouts are handled in tickets 5 and 6. Prior dated docs stay untouched.

### Acceptance Criteria

- [ ] Home renders a split hero whose left column has the exact mono eyebrow and exact `h1` `I build payments infrastructure and AI developer tooling.`, preserves the existing approved positioning, Rise scope, and Thangs copy across the existing two-paragraph structure, and has no emoji heading.
- [ ] Home renders the Hiring card as a navy token card with heading `Hiring`, exact copy `If you think I’d fit well on your team, email me or connect on LinkedIn.`, primary `Email` to `mailto:cjdierkens@gmail.com` and `Resume` to `/resume.pdf` with no `target`, compact `LinkedIn` and `GitHub` links with exact destinations and `target="_blank" rel="noopener noreferrer"`, and `About` to `/about/` with no `target`.
- [ ] Home renders the three-stat strip with exact value and label pairs `$2B+` / `in completed withdrawals`, `146` / `bank-account countries`, and `17` / `years of experience` as static non-link text with bold monospace values and no `tabindex`.
- [ ] Home renders three proof cards in order: `Rise: deposits and withdrawals` with the existing Rise team and withdrawal summary and `Read the case study` to `/work/#rise`; `PokeDojo card search` with the existing multi-signal search summary, `Read the case study` to `/work/#pokedojo`, and `Try live card search` to `https://pokedojo.pro/toolbelt/card-search` with `target="_blank" rel="noopener noreferrer"`; and `AI developer tooling` with the existing Unix principles summary, `See supporting writing` to `/work/#ai-developer-tooling`, and `Read the post` to `/blog/unix-principles-for-ai-agents/`. All internal links use same-tab navigation.
- [ ] Home renders no standalone Socials section, no social-links component import or markup, no Selected work bullet list, no emoji greeting, and no `<hr>` element.
- [ ] Home renders a `Recent Writing` section using a non-numbered row list of the latest three published posts sorted by published descending through the published-post filter: `Searching Pokémon cards by what they do`, `Unix principles for AI agents`, and `Who decides your build is green?`. Each row has a title link, displayed date using updated when present otherwise published through `FormattedDate`, reading time, and exact frontmatter tag labels as static non-link text outside links, plus an `All writing` link to `/blog/` with no `target`.
- [ ] Home Recent Writing excludes the unpublished Options Object Pattern draft, preserves tag display text with no tag route, and shows the exact tag sets `ai`, `search`, `embeddings`, `pokemon`, `TypeScript`, then `ai`, `agents`, `unix`, then `CI/CD`, `quick-tip`.
- [ ] The temporary compact blog row presentation stays draft-free on `/blog/`, keeps every post title link accessible name as the title only, and leaves tags static and non-link.
- [ ] At 768px and wider, hero, card, and stat layouts use 12-column grid tracks with 24px gap and collapse to one column below 768px; reading measures are bounded where prose is long.
- [ ] At 375px, Home has no horizontal overflow, all text and controls sit within the viewport, and Hiring card primary actions and proof-card links have hit rects of at least 44x44 CSS px; keyboard order reaches every Home link with non-empty accessible names and visible focus outlines, and static stats and tags are not Tab stops.
- [ ] Within Home main content, the only external new-tab destinations are LinkedIn, GitHub, and the live PokeDojo tool, each with `target="_blank" rel="noopener noreferrer"`; the shared footer keeps its required new-tab links; all internal links, `/resume.pdf`, and `mailto:` links have no `target`, and every local link resolves.
- [ ] Home source and rendered copy contain no em dash, no double-hyphen punctuation between words, no Spanilla mention, no excluded Rise technology or confidential architecture, no private job-search terms or paths, and no analytics or tracking terms.
- [ ] Changes stay within the allowed Home page and shared compact row list surfaces with protected metadata, constants, config, RSS, content schema, post route, and public assets unchanged.

### Verification

- Remove generated build output, run `pnpm --filter @dierkens.dev/dierkens.dev check && pnpm --filter @dierkens.dev/dierkens.dev build`, and expect exit 0; fetch `/` and `/blog/` from the local dev server and expect 200 for both.
- Parse rendered `/` and assert the exact eyebrow and heading, the approved copy segments across the existing two-paragraph structure, Hiring heading and copy, exact stat pairs with no anchors around stats, three proof card titles in order, exact link text and href and target and rel, absence of social component or socials heading or 32px icon row, absence of Selected work heading and list, absence of emoji heading, zero `<hr>`, `Recent Writing` heading, `All writing` href `/blog/`, non-numbered row list, tags outside anchors, and title-only accessible names.
- Assert Recent Writing order, displayed dates, reading times, and exact tag sets, and confirm the draft title and slug are absent from `/` and `/blog/`.
- Separate main content anchors from shared header and footer anchors. Confirm inside main only LinkedIn, GitHub, and the live PokeDojo tool are external new-tab links with `rel="noopener noreferrer"`; across all anchors the deduplicated external new-tab set is LinkedIn, GitHub, Bluesky, and the live tool; all internal, resume, and mailto links omit `target`; local href paths return 200; check `https://pokedojo.pro/toolbelt/card-search` returns 200 with a browser user agent or browser fallback and stop if unresolved.
- Scan Home and shared row-list source and stripped visible text for em dash, double-hyphen punctuation, Spanilla, excluded Rise terms, private job-search terms, and analytics or UTM terms, and expect no matches; review proof summaries against existing approved page copy.
- CDP desktop checks at 1280x900 and 1440x900 assert the hero grid computes 12 tracks with 24px gap, the Hiring card computes the navy background and on-navy text colors, proof and stat grids use 12 tracks with 24px gap, stat values are bold mono, focus outlines are cobalt on light surfaces and lilac-soft on the navy card, all accessible names are non-empty, static stats and tags are not Tab stops, and screenshots show the authored product systems without starter chrome.
- CDP mobile checks at 375x812 assert no document or body horizontal overflow, one-column hero and card and stat grids, all content and controls within the viewport, shared shell checks still pass, Hiring primary actions and proof card links meet 44x44 CSS px hit areas, and tab order reaches every link.
- Scoped status and diff checks confirm only the allowed Home page and shared compact row list files changed on top of ticket 1, with protected files and public assets unchanged.

### Out of Scope

Work page dossier and anchored sections (ticket 3); About profile, facts, and contact band (ticket 4); blog index Topics and featured card (ticket 5); post layout, content headings, Mermaid, and hiring CTA (ticket 6); deleting the unused social-links component and placeholder images (ticket 7); shared shell or token changes beyond reusing ticket 1 primitives; new proof claims or copy beyond approved facts; tag routes or filters; analytics, UTM, or tracking code.

### Potential Challenges

Approved proof summaries and bio facts must be reused without drifting into new claims, and the live PokeDojo tool URL must resolve during verification. Home must drop every duplicate section and social icon row without leaving dead references that break ticket 7 cleanup. Mobile hit areas and focus visibility must hold across the navy card and the long row list, while keeping fragments like `/work/#rise` valid once ticket 3 adds them.

---

**Priority**: High
**Estimated Impact**: Significant
**Related Issues**: Blocked by Feature Request: Establish the shared dossier tokens, shell, header navigation, and compact footer.

## 3. Feature Request: Render Work as a dossier with anchored case studies, stat tiles, meta rails, and action row

**Spec and plan:** `docs/specs/2026-12-19-site-design-direction.md`; `docs/plans/2026-12-19-site-design-direction.md` (Slice 3: Work renders as a dossier with anchored case studies, stat tiles, meta rails, and action row)

**What to build:** Readers opening `/work/` see the Rise and PokeDojo case studies as scannable dossier sections with anchored eyebrows, exact stat tiles, role and scope meta rails, a grouped PokeDojo action row for the live tool and write-up, and a supporting AI developer tooling section linking the Unix principles post, all inside the shared shell with no horizontal rules or blog post metadata.

**Blocked by:** Feature Request: Establish the shared dossier tokens, shell, header navigation, and compact footer.

### Summary

The Work page becomes a compact technical dossier with two full case studies and one supporting writing section. Each case study has anchored section ids, mono eyebrows, exact stat tiles, and meta rails, and the PokeDojo section groups the live tool and write-up in one action row.

### Problem Statement

Work currently reads as a plain prose column with three horizontal-rule separated sections. Metrics and scope sit inside paragraphs, there are no section anchors for Home proof cards to target, and the live PokeDojo tool and write-up links are not grouped into a clear action row. Hiring readers scanning for outcomes and scope cannot compare the work quickly.

### Proposed Solution

Rebuild the Work page presentation within the approved facts and claim allowlist. Preserve the route, title `Work | dierkens.dev`, existing meta description, canonical URL, visible `Work` heading, shared header and footer, and absence of published date, updated date, and reading-time metadata. Add dossier sections with `id="rise"`, `id="pokedojo"`, and `id="ai-developer-tooling"`, mono eyebrows, card or band surfaces, reading-width body copy, and no horizontal rules.

Render three non-link stat tiles for Rise and three for PokeDojo with the exact values and labels. Render a Rise meta rail with Role, Team, and Scope and a PokeDojo meta rail with Role, Scope, and Signals using only approved public facts. Render the PokeDojo action row with the primary external live tool link in a new tab with safe rel attributes and the secondary internal write-up link in the same tab. Link `Unix principles for AI agents` in the supporting section in the same tab without adding unapproved Rise claims nearby.

### Use Cases

- **Hiring reader:** scans Rise and PokeDojo outcomes, exact metrics, role, team, scope, and signals, then opens the live tool or full write-up.
- **Home proof-card visitor:** follows `/work/#rise`, `/work/#pokedojo`, or `/work/#ai-developer-tooling` to the matching section.
- **Mobile reader:** reads one-column case studies with no horizontal overflow and usable action links.
- **Reviewer or Chris sharing Work:** confirms every Rise fact stays inside the approved public allowlist and no Spanilla or confidential detail appears.

### Additional Context

Requirements 28 through 35 apply to this slice, with page portions of Requirements 7 through 11 and 50 through 55 and acceptance A28 through A35 plus partial A7 through A12 and A50 through A55. Home proof-card fragments are checked here for matching section ids. Copy must stay within the approved public Rise claim allowlist and existing public PokeDojo and About facts. No new component file is planned; the page reuses ticket 1 primitives. Prior dated docs stay untouched.

### Acceptance Criteria

- [ ] `/work/` returns HTTP 200 and preserves title `Work | dierkens.dev`, the existing meta description, canonical `https://dierkens.dev/work/`, one `h1` with text `Work`, shared header and footer, author meta, site name, and Person JSON-LD, while rendering no published date, updated date, or reading-time metadata.
- [ ] Work renders dossier sections with ids `rise`, `pokedojo`, and `ai-developer-tooling`, each with a mono eyebrow and heading, card or band surfaces, reading-width body copy, and zero `<hr>` elements.
- [ ] Rise stat tiles render three non-link static tiles with exact pairs `$2B+` / `completed withdrawals`, `146` / `bank-account countries`, and `<0.01%` / `external errors, down from 0.94%`; PokeDojo stat tiles render `2` / `search halves`, `4` / `ranking signals`, and `24` / `verbs in the vocabulary`, with bold monospace values and no `tabindex`.
- [ ] The Rise meta rail renders exact labels and values `Role` / `Staff Software Engineer`, `Team` / `Deposits and withdrawals, four engineers and three direct reports`, and `Scope` / `5M+ requests a month; 350k+ active withdrawal accounts`.
- [ ] The PokeDojo meta rail renders exact labels and values `Role` / `Builder`, `Scope` / `Offline classifier and online search`, and `Signals` / `Dense, sparse, structured, and usage`.
- [ ] The PokeDojo action row renders primary external `Try live card search` to `https://pokedojo.pro/toolbelt/card-search` with `target="_blank" rel="noopener noreferrer"` and secondary internal `Read the write-up` to `/blog/pokedojo-card-search/` with no `target`.
- [ ] The supporting AI developer tooling section links `Unix principles for AI agents` to `/blog/unix-principles-for-ai-agents/` in the same tab with no `target` and contains no unapproved Rise claims nearby.
- [ ] Work source and rendered copy stay inside the approved public Rise claim allowlist and existing public PokeDojo and About facts, with no Spanilla name or link, no excluded Rise technologies or confidential architecture, no private job-search data, no em dash, no double-hyphen punctuation between words, and no analytics or tracking code.
- [ ] Within Work main content, only the live PokeDojo tool opens a new tab with `target="_blank"` and `rel="noopener noreferrer"`; the shared footer keeps its required LinkedIn, GitHub, and Bluesky new-tab links; internal links, `/resume.pdf`, and `mailto:` links have no `target`; every internal link resolves, and the live tool URL resolves.
- [ ] At 768px and wider dossier sections use 12-column grid tracks with 24px gap while Work case-study prose stays within the 68ch measure; below 768px layouts collapse to one column; at 375px there is no horizontal overflow, action-row links have at least 44x44 CSS px hit areas, static tiles and meta labels are not Tab stops, and every Work link is focusable with a visible outline and non-empty accessible name.
- [ ] Changes stay within the allowed Work page surfaces with protected metadata, constants, config, RSS, content schema, post route, blog content, and public assets unchanged.

### Verification

- Remove generated build output, run `pnpm --filter @dierkens.dev/dierkens.dev check && pnpm --filter @dierkens.dev/dierkens.dev build`, and expect exit 0; fetch `/work/` from the local dev server and expect 200.
- Assert the exact title, canonical URL, meta description, single `h1` with `Work`, author meta, `og:site_name`, Person JSON-LD fields, and absence of published date, updated date, or reading-time text.
- Parse rendered sections and assert all three ids exist with eyebrow and heading; assert zero `<hr>`; assert all Rise and PokeDojo stat values and labels are exact and not inside anchors or buttons and lack `tabindex`; assert all six meta label and value pairs are exact; assert the action row link texts, hrefs, and attributes and the supporting section link href without target.
- Check links: internal PokeDojo and Unix principles post links return 200; check `https://pokedojo.pro/toolbelt/card-search` returns 200 with a browser user agent or browser fallback; within Work main only the live tool has `target="_blank"` and it has `rel="noopener noreferrer"`; across all Work anchors the expected new-tab destinations are shared footer LinkedIn, GitHub, Bluesky plus the live tool, all internal anchors have no `target`, accessible names are non-empty, and all three section ids exist for Home fragment links.
- Scan Work source and stripped visible text for em dash, double-hyphen punctuation between words, Spanilla case-insensitive, excluded Rise terms, private job-search terms, and analytics terms and expect no matches; manually review every Rise metric, technology, and sentence against the approved public allowlist and every PokeDojo fact against the existing post and page copy.
- CDP checks at 1280x900 and 375x812 assert 12-column grid with 24px gap at desktop and one column at mobile, Work case-study body widths at or below the computed 68ch measure, zero horizontal overflow at 375, primary action-row link hit rects at least 44x44 CSS px, visible focus outlines on action and supporting links, static stat tiles and labels not Tab stops, and non-empty accessible names.
- Use automated or manual contrast checks to confirm the token pairings on Work meet 4.5:1 for normal text and 3:1 for large text and focus indicators.
- Scoped status and diff checks confirm only the Work page changed on top of earlier slice files, with protected files and assets unchanged.

### Out of Scope

Home proof-card layout or copy (ticket 2); About layout (ticket 4); blog index and post layouts (tickets 5 and 6); cleanup deletions (ticket 7); shared shell or token changes beyond reusing existing primitives; new component files; new claims, Spanilla mentions or links, excluded Rise architecture, private job-search data, new external links, or metadata and copy outside the approved allowlist.

### Potential Challenges

Every Rise number, technology, and sentence must stay inside the approved public claim allowlist, and PokeDojo facts may come only from already-public copy. The live tool URL can be blocked by network or bot protection, so verify with a browser user agent or browser and stop if unresolved. The section anchors, 68ch measure, and mobile action hit areas all have to work without editing shared files.

---

**Priority**: High
**Estimated Impact**: Significant
**Related Issues**: Blocked by Feature Request: Establish the shared dossier tokens, shell, header navigation, and compact footer.

## 4. Feature Request: Render About directly through the shared shell with profile, quick facts, selected work, and contact band

**Spec and plan:** `docs/specs/2026-12-19-site-design-direction.md`; `docs/plans/2026-12-19-site-design-direction.md` (Slice 4: About renders directly through the shared shell with profile, facts, selected work, and contact band)

**What to build:** A reader opening `/about/` sees a designed profile header, the approved bio beside a quick-facts card with Email and Resume actions, four compact selected-work cards with exact link text and destinations, and a closing navy `Get in touch` band, with no blog post metadata, no post hiring CTA, no dependency on the blog post layout, and no horizontal rules.

**Blocked by:** Feature Request: Establish the shared dossier tokens, shell, header navigation, and compact footer.

### Summary

About stops inheriting blog post layout chrome and renders directly through the shared dossier shell. It presents a profile header, bio and quick-facts grid, approved selected-work card links, and a navy contact band with safe contact actions.

### Problem Statement

About currently renders through the blog post layout. It reads as a prose column with plain lists and rules, has no structured quick-facts card or profile header, and depends on a blog layout whose chrome has to stay suppressed. Any future post header or CTA change risks leaking blog-only metadata onto About, and hiring readers cannot scan role, focus, location, and work authorization at a glance.

### Proposed Solution

Render About directly through the shared shell components instead of the blog post layout. Preserve the full rendered page title `About Christopher Dierkens | dierkens.dev` and existing meta description. Add a profile header with the `Christopher Dierkens` heading and `Staff Software Engineer · Remote US` eyebrow, then a desktop grid placing the approved bio beside a quick-facts card and collapsing to one column below 768px. Keep the bio within the 68ch reading measure.

Populate the quick-facts card with exact Role, Focus, Location, and Work authorization fields plus primary Email and Resume actions. Keep the approved Rise, Thangs search, and role-fit bio facts, and render the four selected-work destinations as compact cards with exact visible link texts and link safety. Close with a navy `Get in touch` band using the approved next-step copy, primary Email and Resume actions, and LinkedIn and GitHub links with preserved destinations and link safety. Remove all blog post metadata and horizontal rules.

### Use Cases

- **Hiring manager or recruiter:** scans role, focus, location, work authorization, and direct Email and Resume actions beside the approved bio.
- **Referrer or peer:** opens About from a post byline or header app and follows a selected-work card to the live PokeDojo tool, a post, or Work.
- **Mobile reader:** sees the bio and quick facts stack into one column with usable primary actions and no overflow.
- **Keyboard or navy-band reader:** reaches every action in order with visible cobalt focus on light surfaces and lilac-soft focus on the contact band.

### Additional Context

Requirements 36 through 40 apply to this slice, with page portions of Requirements 7 through 11 and 50 through 55 and acceptance A36 through A40 plus partial A7 through A12 and A50 through A55. This slice also isolates About from blog post chrome before ticket 6 updates the post layout, while the layout keeps its post metadata gate for safety. Tickets 2, 3, and this ticket can run in parallel after ticket 1. Prior dated docs stay untouched.

### Acceptance Criteria

- [ ] `/about/` renders through the shared shell directly instead of the blog post layout, keeps the full title `About Christopher Dierkens | dierkens.dev`, the existing description, canonical `https://dierkens.dev/about/`, and one `h1`, and renders no published date, updated date, reading time, author byline, tag labels, hero image, or post hiring CTA.
- [ ] About renders a profile header with heading `Christopher Dierkens` and mono eyebrow `Staff Software Engineer · Remote US`.
- [ ] At 768px and wider, the bio and quick-facts card sit in a 12-column grid with 24px gap, collapsing to one column below 768px; bio prose stays within the 68ch reading measure.
- [ ] The quick-facts card renders exact fields `Role` / `Staff Software Engineer`, `Focus` / `Full-stack with backend and platform depth, payments infrastructure, and AI developer tooling`, `Location` / `Remote in the United States`, and `Work authorization` / `Authorized to work in the US without sponsorship`, plus primary `Email` to `mailto:cjdierkens@gmail.com` and `Resume` to `/resume.pdf`, both with no `target`.
- [ ] About preserves the approved Rise, Thangs search, and role-fit bio facts and renders four selected-work cards with visible link text `PokeDojo card search` to `https://pokedojo.pro/toolbelt/card-search` in a new tab with `target="_blank" rel="noopener noreferrer"`, `Searching Pokémon cards by what they do` to `/blog/pokedojo-card-search/` in the same tab, `Unix principles for AI agents` to `/blog/unix-principles-for-ai-agents/` in the same tab, and `Work` to `/work/` in the same tab.
- [ ] About ends with a navy contact band headed `Get in touch` with exact copy `If you think I’d fit well on your team, email me or connect on LinkedIn.`, primary `Email` and `Resume` actions with no `target`, and `LinkedIn` and `GitHub` links with exact destinations and `target="_blank" rel="noopener noreferrer"`, and no `<hr>`.
- [ ] About source and rendered copy contain no em dash, double-hyphen punctuation between words, Spanilla mention, unapproved Rise claim, private search data, or tracking code.
- [ ] The only external new-tab destinations in About main content are the live PokeDojo tool and the band LinkedIn and GitHub links, each with `target="_blank" rel="noopener noreferrer"`; all internal and mailto and resume links have no `target`; every local link resolves and the live tool URL resolves.
- [ ] At 375px About has no horizontal overflow, quick-facts and contact band primary actions have hit rects of at least 44x44 CSS px, every link is keyboard focusable in order with non-empty accessible names, light-surface links focus with the cobalt outline, and band links on navy focus with the lilac-soft outline at 2px offset.
- [ ] Changes stay within the allowed About page surface with protected metadata, constants, config, RSS, content schema, post route, post layout, blog content, and public assets unchanged.

### Verification

- Remove generated build output, run `pnpm --filter @dierkens.dev/dierkens.dev check && pnpm --filter @dierkens.dev/dierkens.dev build`, and expect exit 0; fetch `/about/` and expect 200.
- Confirm About no longer imports or depends on the blog post layout, assert the exact rendered title, description, canonical, single `h1` `Christopher Dierkens`, approved bio text covering Rise `$2B+` and `146` and 17 years, Thangs search facts, and role-fit facts, and assert absence of published or updated date, reading time, blog tags, post hiring CTA, byline link, and hero image; assert zero `<hr>`.
- Parse content and assert the exact eyebrow, four quick-fact label and value pairs, primary Email and Resume anchors and target rules, four selected-work link texts and hrefs and target and rel, contact band heading, copy, actions, and exact external destinations; confirm local link targets return 200 and the live PokeDojo URL resolves with a browser user agent or browser fallback; confirm every external new-tab anchor has safe rel attributes and all others omit `target`.
- Scan About source and stripped visible text for em dash, double-hyphen punctuation, Spanilla, excluded Rise terms, private job-search terms, and analytics or UTM terms and expect zero matches; review bio and selected-work copy against prior approved text.
- CDP checks at 1280x900 and 375x812 assert the profile and quick-facts grid has 12 columns and 24px gap on desktop and one column on mobile, bio measure is at most the computed 68ch width, cards sit inside the container, no horizontal overflow at 375, primary Email and Resume actions in the quick-facts card and contact band have hit rects at least 44x44 CSS px at 375, the band computes navy and on-navy colors, tab order reaches Email, Resume, all four selected-work links, and band LinkedIn and GitHub links with visible focus, band focus is 2px solid lilac-soft at 2px offset, light-surface focus is cobalt, accessible names are non-empty, and screenshots show the paper, navy, cobalt, and lilac system.
- Use automated or manual contrast checks to confirm the token pairings on About meet WCAG AA for normal text, large text, and focus indicators.
- Scoped status and diff checks confirm only the About page changed on top of earlier slice files, with protected files and assets unchanged.

### Out of Scope

Blog post layout and post header or hiring CTA redesign (ticket 6); blog index featured card and Topics (ticket 5); Home and Work page compositions (tickets 2 and 3); deleting the unused social-links component and placeholder images (ticket 7); shared shell or token changes beyond reusing existing primitives; new bio facts, new proof claims, Spanilla, tag routes, or metadata and config edits.

### Potential Challenges

The main difficulty is clean separation from the blog post layout so no blog-only metadata or chrome can leak onto About while preserving the existing title and description. Bio facts must stay within approved copy, and focus visibility has to switch correctly between light cards and the navy contact band. The live PokeDojo tool link and mobile hit areas need verification under the real layout.

---

**Priority**: High
**Estimated Impact**: Significant
**Related Issues**: Blocked by Feature Request: Establish the shared dossier tokens, shell, header navigation, and compact footer.

## 5. Feature Request: Show ordered static Topics plus a featured latest post card and remaining compact rows on the blog index

**Spec and plan:** `docs/specs/2026-12-19-site-design-direction.md`; `docs/plans/2026-12-19-site-design-direction.md` (Slice 5: Blog index shows ordered static Topics plus featured latest post and remaining compact rows)

**What to build:** Readers opening `/blog/` see the approved intro, a Topics overview listing every unique published tag in first-appearance date-descending order as static non-link labels, a featured card for the newest published post, and the remaining published posts as compact non-numbered rows, with each post appearing exactly once and the unpublished draft absent.

**Blocked by:** Feature Request: Establish the shared dossier tokens, shell, header navigation, and compact footer; Feature Request: Rebuild Home as a compact dossier with hero, Hiring card, stats, proof cards, and Recent Writing.

### Summary

The blog index becomes a scannable writing index with static topic labels, one featured latest post card, and compact remaining post rows. It keeps the approved intro, title, description, and route while replacing the numbered list and horizontal rule.

### Problem Statement

The blog index currently renders a numbered ordered list for posts with a non-link topic chip row and a horizontal rule. There is no visual priority for the newest post, numbering adds noise without meaning, and the list presentation does not match the new dossier system. Readers cannot scan topics and newest writing the way the rest of the site now scans proof and contact information.

### Proposed Solution

Preserve the `/blog/` route, title `Blog | dierkens.dev`, site description, visible `Blog` heading, and approved intro copy. Render a `Topics` overview through the existing unique-tags-in-order helper listing every unique published tag in first-appearance date-descending order with exact frontmatter display text, as static non-link text with no tag route, `tabindex`, or anchor.

Render the newest published post by published date descending as a featured card with title link, frontmatter description, displayed date through the shared date component, reading time, and token-styled static tag labels. Exclude that featured post from the remaining rows. Render the remaining published posts as compact non-numbered rows through the row list presentation from ticket 2, showing title link, displayed date, reading time, and exact static tag labels. Every published post appears exactly once across the featured card and rows, drafts stay excluded, and the horizontal rule is removed.

### Use Cases

- **Reader scanning writing:** sees all published topics in a stable order, then the newest post in a featured card and the rest in compact rows.
- **Reader following a post:** opens any published post title from the featured card or a row, with the post shown once.
- **Mobile reader:** sees the featured card and rows stack to one column with no horizontal overflow and usable link targets.
- **Reviewer or Chris:** confirms topic order, draft exclusion, no tag routes, and no duplicate post presentation.

### Additional Context

Requirements 41 through 43 apply to this slice, with page portions of Requirements 7, 9, 10, 11, and 50 through 55 and acceptance A41 through A43 plus partial A7 through A12 and A50 through A55. This slice depends on the compact non-numbered row presentation delivered in ticket 2, and adds one allowed new component file for the featured card. The expected Topics order is `ai`, `search`, `embeddings`, `pokemon`, `TypeScript`, `agents`, `unix`, `CI/CD`, `quick-tip`, `pulumi`, `iac`, `python`, `JavaScript`. The featured post is the PokeDojo card search post and the remaining rows are Unix principles, the build-green post, and the Pulumi interpolate post. Post pages are handled in ticket 6. Prior dated docs stay untouched.

### Acceptance Criteria

- [ ] `/blog/` returns HTTP 200 and preserves route, title `Blog | dierkens.dev`, description equal to the site description, canonical `https://dierkens.dev/blog/`, one `h1` with text `Blog`, the existing approved intro copy, and zero `<hr>` elements.
- [ ] The `Topics` overview lists every unique published tag in first-appearance date-descending order with exact frontmatter display text and no tag route: `ai`, `search`, `embeddings`, `pokemon`, `TypeScript`, `agents`, `unix`, `CI/CD`, `quick-tip`, `pulumi`, `iac`, `python`, `JavaScript`. Labels are static non-link text with no anchors, `tabindex`, or tag URLs.
- [ ] The featured card renders only the newest published post by published descending through the published-post filter, `pokedojo-card-search`, with title link to `/blog/pokedojo-card-search/`, frontmatter description, displayed date through the shared date component using updated when present otherwise published, reading time, and token-styled static tag labels `ai`, `search`, `embeddings`, `pokemon`, `TypeScript`.
- [ ] The featured post is excluded from the remaining rows.
- [ ] Remaining rows render `unix-principles-for-ai-agents`, `success-job`, and `pulumi-interpolate` in published descending order as non-numbered rows with no `<ol>`, each with title link, displayed date, reading time, and exact static tag labels.
- [ ] Every published post appears exactly once across the featured card and rows; the unpublished Options Object Pattern draft is absent from the featured card, rows, Topics, and page text; tags sit outside anchors and are not Tab stops.
- [ ] At 768px and wider the featured card and row layout uses 12-column grid tracks with 24px gap and collapses to one column below 768px; at 375px there is no horizontal overflow; all title links are keyboard focusable in order with visible cobalt outlines and non-empty accessible names.
- [ ] All internal hrefs on `/blog/` resolve to existing routes, no tag URL hrefs exist, and the only external new-tab anchors are the shared header and footer destinations with preserved target and rel safety.
- [ ] Changes stay within the allowed blog index page and new featured card component surfaces with protected metadata, constants, config, RSS, content schema, post route, content files, and public assets unchanged.

### Verification

- Remove generated build output, run `pnpm --filter @dierkens.dev/dierkens.dev check && pnpm --filter @dierkens.dev/dierkens.dev build`, and expect exit 0; fetch `/blog/` and expect 200.
- Parse head and content to assert the exact title, description, canonical, single `h1` `Blog`, approved intro text, and zero `<hr>`.
- Parse the Topics container and assert the exact 13 labels in exact order, zero anchors, no `tabindex`, no href matching a tag or topic route, and no draft tags or content. Run a one-off Node helper assertion similar to prior track confirming published-post filtering excludes missing, future, and draft entries and unique-tag ordering returns the exact order and collapses duplicates; remove any temporary fixture.
- Assert the featured card contains the PokeDojo card search title link, description, date, reading time, and tag labels; extract all published post links on `/blog/` and assert exactly four unique slugs each once in order, with the featured slug outside rows; assert no draft title or slug anywhere in rendered HTML; confirm title links have accessible names and tags sit outside anchors.
- Resolve every internal href on `/blog/` and expect 200; confirm all anchors follow target and rel rules and no tag URLs exist.
- CDP checks at 1280x900 and 375x812 assert the featured and row grids use 12 tracks and 24px gap on desktop and one column at 375, zero horizontal overflow, tab order reaches featured and row title links with cobalt outline, static Topics and row tags are not Tab stops, non-empty accessible names, and screenshots capture the token swatches.
- Scoped status and diff checks confirm only the blog index page and new featured card component changed on top of earlier slice files, with protected files and assets unchanged.

### Out of Scope

Post layout, article header, body heading removal, code and Mermaid styling, and hiring CTA (ticket 6); Home Recent Writing and proof cards (ticket 2); About and Work page compositions (tickets 3 and 4); cleanup deletions (ticket 7); tag routes, tag filters, tag RSS feeds, or client-side filtering; publication of the unpublished draft; shared shell or token changes beyond reusing existing primitives; new copy claims, analytics, or metadata and config edits.

### Potential Challenges

Topics order must come from the existing published-post helper rather than a hand-maintained list, and the featured post must be removed from rows so no post appears twice. Tags must stay static non-link text with exact display capitalization and punctuation, and drafts must stay hidden from Topics and rows. Layout and mobile checks must work with long titles and tag sets.

---

**Priority**: Medium
**Estimated Impact**: Moderate
**Related Issues**: Blocked by Feature Request: Establish the shared dossier tokens, shell, header navigation, and compact footer; Feature Request: Rebuild Home as a compact dossier with hero, Hiring card, stats, proof cards, and Recent Writing.

## 6. Feature Request: Render published posts and the dev draft preview with one designed title, framed reading content, Mermaid, and hiring CTA

**Spec and plan:** `docs/specs/2026-12-19-site-design-direction.md`; `docs/plans/2026-12-19-site-design-direction.md` (Slice 6: Published posts and dev draft preview render one designed title with framed reading content, Mermaid, and hiring CTA)

**What to build:** Every published post and the dev-only draft preview renders one designed article header with a single layout-owned `h1`, visible byline, exact tag labels, dates, reading time, optional framed hero, readable blockquotes and code, framed horizontally scrollable Mermaid diagrams, and a bordered hiring CTA. The unpublished draft stays absent from lists and feeds, previewable only in dev with one title heading, and redirects outside dev.

**Blocked by:** Feature Request: Establish the shared dossier tokens, shell, header navigation, and compact footer; Feature Request: Render About directly through the shared shell with profile, quick facts, selected work, and contact band.

### Summary

Post pages adopt the dossier reading system. The post layout owns the only post title heading, the duplicated Markdown body heading lines are removed without changing other content, and blockquotes, code, Mermaid diagrams, and the hiring CTA render in framed token surfaces with safe contrast and mobile containment.

### Problem Statement

Published posts render their title twice because the post layout renders an `h1` while Markdown bodies also start with a `#` heading. Post metadata and tags have little authored presentation, blockquotes and code have no framed styling, Mermaid diagrams use the default neutral theme and an unstyled wrapper, and the hiring block is plain markup. Long-form reading does not match the compact dossier system, and narrow screens risk overflow from code and diagrams.

### Proposed Solution

Keep the post layout as the single owner of the `<h1>` rendered from the frontmatter title, and remove only the body `#` heading line from the two published posts (PokeDojo card search and Unix principles for AI agents) and from the unpublished Options Object Pattern draft, leaving frontmatter and all other body content untouched. Render a designed article header with single title, visible byline `By Christopher Dierkens` linked to `/about`, exact tag labels with the blog tags marker, published date and conditional updated date through the shared date component, reading time, and optional framed hero image when present without changing the Pulumi hero asset.

Style the post body at the 68ch measure with blockquotes on a left accent border and tinted surface, inline code on the light tinted token, and block code framed with border, radius, padding, horizontal overflow, and readable contrast against the configured syntax colors. Preserve non-comment syntax token colors and add a scoped style override for low-contrast comment spans so all code tokens meet contrast on the navy code surface. Render Mermaid diagrams inside a bordered, horizontally scrollable surface, and keep the existing single conditional dynamic Mermaid import while initializing the base theme with the specified palette-matched variables and Atkinson sans. Keep the post hiring CTA marker, heading, approved copy, same-tab links to `/about` and `/`, and render it as a bordered token card with focus styles. Keep `showPostMeta` gating and keep the draft unpublished and dev-previewable only.

### Use Cases

- **Reader of a shared post:** sees one clear title, byline, tags, dates, reading time, framed hero art where present, readable prose, and framed code and diagrams.
- **Technical reader:** reads or scrolls code blocks and Mermaid diagrams on mobile without page overflow and with legible contrast.
- **Hiring reader at post end:** sees the Hiring CTA card and follows About or Home in the same tab.
- **Chris previewing the draft in dev:** sees the parked draft with one layout title heading while production requests still redirect to 404.

### Additional Context

Requirements 44 through 49 apply to this slice, with post portions of Requirements 8, 9, 10, 11, 50 through 57 and acceptance A44 through A49 plus partial A8 through A12 and A50 through A57. The slice depends on ticket 1 tokens and shell and on ticket 4 so About no longer uses the post layout. Content edits are limited to removing one `#` heading line from each of the three named content files. Protected metadata, route, RSS, content schema, remark plugins, and config remain unchanged. Prior dated docs stay untouched.

### Acceptance Criteria

- [ ] The post layout renders exactly one `<h1>` from the frontmatter title on each published post and the dev draft preview, and no Markdown body file under the blog content contains a `#` H1 heading after removing exactly one heading line from the PokeDojo, Unix principles, and Options Object Pattern posts without changing other frontmatter or body content.
- [ ] Each post article header renders the single title heading, visible byline `By Christopher Dierkens` linked to `/about` in the same tab, exact frontmatter tag labels with the blog tags marker as static non-link text, published date and conditional updated date through the shared date component, reading time, and an optional framed hero image only when the post defines one; the Pulumi hero stays at `/images/pulumi-interpolate-hero.png` and its file is unchanged.
- [ ] The post metadata gate remains in the layout, defaults to showing metadata, and About renders no post chrome after ticket 4.
- [ ] Post body renders at or below the 68ch measure; blockquotes have a left accent border and tinted surface; inline code uses the light tinted token surface; block code renders framed with border, radius, padding, horizontal overflow, and readable contrast on the navy code surface; configured non-comment syntax colors stay intact, and a scoped override lifts low-contrast comment spans to at least 4.5:1 against the computed navy code surface so every code token meets 4.5:1 for normal text or 3:1 for large text.
- [ ] Mermaid diagrams render inside a bordered, horizontally scrollable surface; the Mermaid loader keeps one conditional dynamic import behind a `pre.mermaid` check and initializes `theme: "base"` with theme variables primaryColor `#E8ECFF`, primaryTextColor `#111A33`, primaryBorderColor `#1D4ED8`, lineColor `#4A5673`, secondaryColor `#EDE9FE`, tertiaryColor `#F6F8FC`, and Atkinson sans, with no new script or dependency.
- [ ] The post hiring CTA keeps its post hiring marker, heading `Hiring`, approved copy `If you think I’d fit well on your team, learn more on About or see the hiring and contact links on Home.`, same-tab links to `/about` and `/`, bordered token card styling, and visible focus outlines on both links.
- [ ] The unpublished Options Object Pattern draft stays without a published field, remains absent from Home Recent Writing, blog index featured and rows, Topics, and `/rss.xml`, returns 200 in dev with exactly one `h1` `The Options Object Pattern`, and redirects to `/404` in built non-dev output.
- [ ] All post pages render no `<hr>`, preserve titles, descriptions, canonical URLs, default preview image metadata, and Pulumi hero preview metadata as on main `b1530c7`, and have no duplicate title heading or duplicate title text.
- [ ] At 375px post pages have no page horizontal overflow; code blocks and Mermaid diagrams stay within their own scroll containers and images within max-width containers; every post has single `h1`, semantic landmarks, non-empty accessible names on links and buttons, visible focus indicators, static tags and reading time not Tab stops, visible content with scripts disabled, and reduced-motion mode removes motion.
- [ ] Changes stay within the allowed post layout, Mermaid loader, style, and three named content files with protected metadata, constants, config, RSS, content schema, post route, remark plugins, remaining content, and public assets unchanged.

### Verification

- Before editing, capture content hashes for the Pulumi hero image and protected assets in a temporary directory outside the repo; after edits confirm no Markdown body file contains an H1 line and each of the three content diffs shows only the removal of its single heading line with no frontmatter changes.
- Remove generated build output, run `pnpm --filter @dierkens.dev/dierkens.dev check && pnpm --filter @dierkens.dev/dierkens.dev build`, and expect exit 0. Start the dev server and fetch the four published post routes plus the draft preview route and expect 200 for all five.
- Parse every post page and assert exactly one `h1` equal to the frontmatter title with no duplicate title occurrences, byline link to `/about` with text `Christopher Dierkens`, exact blog tag labels, published and updated and reading-time text, zero `<hr>`, the Pulumi page has the framed hero image at `/images/pulumi-interpolate-hero.png` and other pages have no hero, PokeDojo has Mermaid placeholders and blog tags, and the hiring marker, heading, copy, and same-tab links to `/about` and `/` are present.
- Confirm protected metadata diffs against `b1530c7` are empty, and compare rendered head canonical, title, description, preview image, Twitter image, `og:type`, and Person JSON-LD fields for all eight public routes against baseline captures from `b1530c7`, expecting exact matches; confirm the Pulumi preview image still points at the hero asset and the default preview remains `/images/og-default.png`.
- Draft and production worker checks: in dev, confirm the draft preview route returns 200 with one `h1` and no duplicate title, and confirm the draft title and slug are absent from `/`, `/blog/`, Topics, and `/rss.xml`; serve fresh build output through the local Wrangler Pages worker and request the draft route expecting a 302 redirect to `/404`, while all four published post routes return 200 with single `h1`.
- Source and theme assertions confirm the Mermaid loader keeps one conditional dynamic import and the exact base theme variables and font family, no new script imports or framework packages exist in changed files, the remark Mermaid plugin is unchanged, and rendered PokeDojo output contains Mermaid placeholders. Confirm blockquote, inline code, and block code styles compute as required; if Shiki inline styles override the code surface, use a scoped style with enough specificity, preserve non-comment github-dark token colors, and confirm the scoped comment override lifts comment spans to at least 4.5:1 on the navy surface.
- CDP checks at 1280x900 and 375x812 on the PokeDojo, Pulumi, and Unix principles posts assert article body width at or below the computed 68ch measure, blockquotes, code, and diagrams stay inside content or their own scroll containers, no document or body horizontal overflow at 375, Mermaid output sits in a bordered scrollable container with horizontal overflow, radius, and padding, code blocks scroll horizontally, and every code token span including comment spans meets at least 4.5:1 for normal text or 3:1 for large text against the computed navy code background with measured ratios recorded.
- Check heading, body, and link contrast is at least 4.5:1; tab order reaches header and footer, byline, and CTA About and Home links with visible focus and non-empty accessible names; static tags and reading time are not Tab stops; reduced-motion emulation shows no motion; scripting disabled still shows article title, content, and code; failure on duplicate title, double `h1`, missing draft heading, overflow, low-contrast code token, missing conditional import guard, or failed redirect stops the slice.
- Scoped status and diff checks confirm only the allowed post layout, Mermaid loader, style, and three named content files changed on top of earlier slices, with protected files and assets unchanged apart from the removed heading lines.

### Out of Scope

Blog index Topics and featured card (ticket 5); Home, Work, and About page compositions (tickets 2 through 4); cleanup deletions (ticket 7); publication or content rewriting of the Options Object Pattern draft; metadata, constants, config, RSS, content schema, post route, remark plugin, or dependency changes; syntax highlighter or new script changes; new tag routes; prior dated docs.

### Potential Challenges

Code and Mermaid framing has to keep every token including comments legible on the navy code surface without changing non-comment syntax colors, config, or dependencies. Mermaid theming must stay inside the existing conditional loader with no new client script. Removing body H1 lines must touch only one line per named post and must not damage dev draft preview or non-dev redirect behavior. Mobile width and code or diagram scrolling need real browser checks, and metadata parity must hold across all routes.

---

**Priority**: High
**Estimated Impact**: Significant
**Related Issues**: Blocked by Feature Request: Establish the shared dossier tokens, shell, header navigation, and compact footer; Feature Request: Render About directly through the shared shell with profile, quick facts, selected work, and contact band.

## 7. Feature Request: Remove dead starter files and run full cross-surface desktop, mobile, copy, and metadata verification

**Spec and plan:** `docs/specs/2026-12-19-site-design-direction.md`; `docs/plans/2026-12-19-site-design-direction.md` (Slice 7: Remove dead starter files and run full cross-surface desktop, mobile, copy, and metadata verification)

**What to build:** The working tree contains no unused social-links component and no unused starter placeholder images, no source, config, or fresh build output references them, and every public surface passes full accessibility, focus, contrast, link-safety, copy, metadata, RSS, sitemap, scope, check, and build verification.

**Blocked by:** Feature Request: Establish the shared dossier tokens, shell, header navigation, and compact footer; Feature Request: Rebuild Home as a compact dossier with hero, Hiring card, stats, proof cards, and Recent Writing; Feature Request: Render Work as a dossier with anchored case studies, stat tiles, meta rails, and action row; Feature Request: Render About directly through the shared shell with profile, quick facts, selected work, and contact band; Feature Request: Show ordered static Topics plus a featured latest post card and remaining compact rows on the blog index; Feature Request: Render published posts and the dev draft preview with one designed title, framed reading content, Mermaid, and hiring CTA.

### Summary

The final cleanup removes the unused social-links component and the seven unused starter placeholder images only after their importers and references are gone, then verifies the complete redesign across every public route, feed, sitemap, and production build.

### Problem Statement

After earlier slices stop importing the social-links component and no page references the starter placeholder images, dead component and asset files remain in the repository and fresh build output can still carry stale placeholder copies. The redesign also spans shared tokens, every page, posts, drafts, feeds, and metadata, so each requirement needs one cross-surface verification pass before the track can ship.

### Proposed Solution

Confirm no importers or references remain, then delete the unused social-links component and the seven unused starter placeholder images. Run the full cross-surface verification across all public routes, RSS, sitemap, production worker responses, desktop and 375px browser checks, copy and claim scans, protected-file diffs, and scoped status. If verification reveals a defect in an earlier slice, fix it only within that slice's allowed files and rerun affected checks. Do not add new features or change protected metadata, config, routes, fonts, images, favicon, or resume.

### Use Cases

- **Reviewer or maintainer:** confirms the repository and fresh build contain no dead starter assets or dead social icon rules, and every public surface meets accessibility, focus, contrast, link, copy, metadata, and mobile checks.
- **Hiring reader:** receives a consistent, readable, accessible site across Home, Work, About, blog index, posts, RSS, and shared assets.
- **Mobile or keyboard visitor:** gets no overflow, no clipped controls, visible focus, static non-focusable tags and stats, and safe external links.

### Additional Context

Requirements 20 and 50 through 62 apply to this slice, with acceptance A20 and A50 through A62 across earlier slices. This slice depends on all slices 1 through 6. Deletions are the eight dead component and placeholder files only; protected font files, preview images, favicon, and resume stay unchanged. Copy scans are scoped to new or changed copy and templates, and for the three content files verify only the single body H1 line changed and exempt unchanged approved Markdown prose, code fences, and Mermaid syntax. Prior dated docs under `docs/` stay untouched. No tracker state changes.

### Acceptance Criteria

- [ ] The unused social-links component and the seven starter placeholder images are absent from the working tree, no source, template, or config imports or references them, fresh build output contains no placeholder copies or references, and rendered pages contain no dead social-links rule, starter gradient, logo box-shadow, or 32px social icon row.
- [ ] Protected font files, preview images, favicon, and resume match main `b1530c7`; `/resume.pdf`, both WOFF fonts, preview images, and favicon still serve and emit in fresh build output.
- [ ] Every page (`/`, `/work/`, `/about/`, `/blog/`, and each of the four published posts) has exactly one `h1`, semantic named landmarks, visible focus indicators, non-empty accessible names on every link and button, no `<hr>`, and readable content with scripts disabled.
- [ ] All specified token text pairings meet WCAG 2.1 AA contrast (4.5:1 normal text, 3:1 large text and focus indicators) using exact palette values; desktop pages show the paper canvas, navy bands and cards, cobalt and lilac accents, Atkinson typography, mono labels and metrics, 12-column grids, and 68ch reading measures; all checked pages at 375px have no horizontal overflow and no clipped header or footer controls, with header nav and Email hit areas at least 44x44 CSS px and primary action hit areas at least 44x44 CSS px on Home, Work, and About.
- [ ] Link safety sweep: every external new-tab link (LinkedIn, GitHub, Bluesky, and the live PokeDojo tool) uses `target="_blank" rel="noopener noreferrer"`; internal, `/resume.pdf`, and `mailto:` links use normal navigation with no `target`; every internal link resolves to an existing route or asset with 200; `/work/#rise`, `/work/#pokedojo`, and `/work/#ai-developer-tooling` exist; no tag route links exist; all external destination URLs match the exact approved values.
- [ ] Metadata parity: protected file diffs against `b1530c7` are empty; rendered titles, descriptions, canonical URLs, author meta, site name, Person JSON-LD, default preview image, PokeDojo post preview metadata, and Pulumi hero preview metadata match baseline `b1530c7` across all eight public routes; `/rss.xml` returns 200 valid RSS 2.0 with site title and description, exactly four published items in date order (PokeDojo card search, Unix principles, the build-green post, and Pulumi interpolate) with exact titles, descriptions, pubDates, `https://dierkens.dev/blog/<slug>/` links and GUIDs, no draft; generated sitemap URLs all stay on `https://dierkens.dev`.
- [ ] Copy and claim evidence: new and changed template or page copy and rendered copy outside code and pre blocks have no em dash, no double-hyphen punctuation between words, no Spanilla name or link, no new proof claims beyond the approved Rise allowlist and existing PokeDojo, About, and blog facts, no excluded Rise architecture or private job-search data, and no analytics, UTM, or tracking code; unchanged approved Markdown body lines, code fences, and Mermaid syntax are outside scan scope except confirming only one heading line changed in each of the three content files; changed app files match the allowed modified, new, and deleted file set with optional related verification files only and no prior dated docs changes.
- [ ] `pnpm --filter @dierkens.dev/dierkens.dev check` passes with generated build output removed, `pnpm --filter @dierkens.dev/dierkens.dev build` passes, fresh build output contains no deleted placeholder files, and all public routes and protected assets return expected statuses from the local production worker.
- [ ] Changes stay within the allowed cleanup deletions and any defect fixes restricted to owning slice files, with no new feature edits or tracker changes.

### Verification

- Delete the eight files, then run reference checks across source, theme and site config, and public assets confirming no matches for the social-links component name, dead social-links rule, or deleted placeholder names; list the public directory and expect only the favicon, two fonts, two preview images, and resume; confirm each deleted path is absent; confirm old importers from `b1530c7` were the only historical ones and current source has none.
- Clean check and build: remove generated build output, run `pnpm --filter @dierkens.dev/dierkens.dev check` and expect exit 0; then run `pnpm --filter @dierkens.dev/dierkens.dev build` and expect exit 0. After build, confirm fresh build output contains no placeholder files or placeholder references; confirm protected font, image, favicon, and resume files have no diff from `b1530c7` and match baseline temp capture sha256 hashes.
- Start the dev server and fetch `/`, `/work/`, `/about/`, `/blog/`, all four published post routes, and `/rss.xml`, expecting 200 for all. Parse RSS with Python and assert RSS 2.0, channel title, description, and link `https://dierkens.dev/`, exactly four items in order with exact titles, descriptions, pubDates matching `2026-11-10`, `2026-11-03`, `2024-12-03`, `2024-07-17`, every link and guid `https://dierkens.dev/blog/<slug>/`, and no draft text or slug. Parse built sitemap XML and assert every location starts `https://dierkens.dev`.
- Compare normalized head fields from current dev HTML for all eight public routes against baseline captures from `b1530c7` taken before Slice 1 edits, asserting title, meta description, canonical, author, site name, `og:image`, `twitter:image`, `og:type`, Person JSON-LD fields, and preview image URLs match, with About title exact and Home title and description preserved. Confirm protected metadata, constants, config, RSS, content schema, post route, package, tsconfig, and README diffs from `b1530c7` are empty.
- Run full headless Chrome CDP sweeps on all eight public routes at 1280x900 and 375x812 plus screenshots at 1440x900 and 375x812. Assert exact 14 root color tokens and all type and layout tokens, computed paper and ink body colors, Atkinson sans stack, mono stack on eyebrows and metrics and dates and tags, body and heading line heights, uppercase mono label tracking, bold mono stat values, 16px mobile and 24px desktop gutters, 1120px container max-width, 12-column grids with 24px gap and one-column collapse on themed layouts, reading measure at or below 68ch on post, Work, and About bio.
- In the same CDP sweep assert zero horizontal overflow at 375, header wordmark and Work and About and Blog and Email visible and non-overlapping with at least 44x44 nav and Email hit rects and a single 72px row at 1280, all five footer links visible in one row at 1280 and wrapped without clipping at 375, primary action hit areas at least 44x44 at 375 on Home, Work, and About, zero `<hr>` across all routes, one `h1` per route, all required landmarks in the accessibility tree with non-empty accessible names for every link and button, Tab traversal reaching every interactive control in order with visible 2px solid cobalt outline on light and lilac-soft on navy at 2px offset, tags and stat tiles not Tab stops and lacking tabindex, only the active header link carrying `aria-current="page"` per route, reduced-motion emulation removing transitions and animations and smooth scrolling, scripts-disabled load still showing content, and WCAG contrast at least 4.5:1 normal, 3:1 large, and 3:1 focus for paired tokens; inspect screenshots for the authored paper, navy, cobalt, and lilac system with no starter chrome.
- Run full link and copy sweeps with temporary scripts outside the repo over all rendered routes and changed source files: parse every anchor, assert the expected external new-tab URL set and exact destinations, target and rel safety, no target on internal, mailto, or resume links, every internal href returns 200, fragments exist, every link accessible name is non-empty, and no tag URL hrefs exist. Scope copy scans to new or changed copy and template source, not unchanged approved Markdown bodies; for the three content files verify via diff from `b1530c7` that only the single body H1 line changed and exclude unchanged Markdown body lines, code fences, and Mermaid syntax from term scans. Scan changed template and page source lines and new components for em dash, double-hyphen punctuation between words, case-insensitive Spanilla, excluded Rise terms (`Node`, `Fastify`, `Cloud Run`, `GCP`, `MySQL`, `Inngest`, `15 currencies`, `10 networks`, `agent skills`, `evals`, `context-backed escape hatch`, `provider data`, `BigQuery Kysely adapter`), private job-search terms (`criteria`, `applications`, `targets`, `evidence ledger`, `internal notes`, `../job-search`, `/Users/`), and analytics or UTM terms, expecting zero matches on changed copy. For rendered non-post surfaces `/`, `/work/`, `/about/`, `/blog/`, scan stripped visible text outside code and pre blocks for all prohibited terms and expect zero matches. For rendered post pages and the dev draft preview, scan stripped visible text outside code and pre blocks and Mermaid pre content for em dash, case-insensitive Spanilla, and analytics or UTM terms only, expecting zero matches, while exempting unchanged approved Markdown prose and code tokens such as `acceptance criteria`, `targets`, `nodejs`, and Mermaid spaced edge syntax. Review changed design and template copy and Work, Home, and About claims against the approved allowlist and existing facts; stop on any unapproved claim and never edit approved post prose, code comments, or Mermaid syntax to satisfy a scan.
- Run the local production worker over fresh build output and request all public routes plus `/rss.xml`, `/resume.pdf`, both fonts, both preview images, and favicon expecting 200; request the draft route expecting a 302 redirect to `/404`; request deleted placeholder paths expecting 404; stop the worker.
- Scope check: app-scoped status must contain only the allowed modified style, theme, shell, blog, post layout, Mermaid loader, page, and three named content posts, the allowed new featured card component, optional allowed verification or test files, and the eight deletions; diff from `b1530c7` shows no changes to protected metadata, constants, config, RSS, content schema, post route, protected assets, public files other than the deleted placeholders, package, tsconfig, or README, and no tracked docs changes from implementation.

### Out of Scope

New feature work or visual redesign beyond verification fixes; editing protected metadata, config, route, RSS, remark plugin, or public assets; changing post body prose, code comments, or Mermaid syntax beyond the already-removed H1 lines; adding dependencies, package scripts, or test frameworks; dark-mode toggle or system theme switch from issue #2; tag routes or filters; publishing the draft; analytics, UTM, or tracking code; edits to prior dated docs; tracker or ticket state changes.

### Potential Challenges

Verification spans every surface, feed, worker response, and browser check, and copy scans must not flag unchanged approved Markdown or Mermaid syntax. Protected assets must keep exact checksums while deleted placeholders disappear from fresh build output, and check must run with build output absent to avoid the known scan out-of-memory issue. Any defect found during the sweep should be fixed only in the slice that owns the file, and the sweep rerun before completion.

---

**Priority**: High
**Estimated Impact**: Significant
**Related Issues**: Blocked by Feature Requests: Establish the shared dossier tokens, shell, header navigation, and compact footer; Rebuild Home as a compact dossier with hero, Hiring card, stats, proof cards, and Recent Writing; Render Work as a dossier with anchored case studies, stat tiles, meta rails, and action row; Render About directly through the shared shell with profile, quick facts, selected work, and contact band; Show ordered static Topics plus a featured latest post card and remaining compact rows on the blog index; Render published posts and the dev draft preview with one designed title, framed reading content, Mermaid, and hiring CTA.
