# dierkens.dev

Personal site for Christopher Dierkens, Staff Software Engineer. The site is an Astro application deployed through Cloudflare Pages.

## Stack

- Astro 4 with `output: "server"` and `@astrojs/cloudflare`
- Tailwind CSS 3 with `@tailwindcss/typography`
- Markdown content collections in `src/content/blog/`
- Local Atkinson Hyperlegible fonts in `public/fonts/`
- RSS feed at `/rss.xml` through `@astrojs/rss`
- Custom sitemap endpoints at `/sitemap-index.xml` and `/sitemap-0.xml`
- Mermaid diagrams rendered at build time to animated inline SVG by `mermaid-motion`
- Reading time through a local remark plugin in `astro-plugins/`

## Project structure

```text
apps/dierkens.dev/
├── astro-plugins/          # remark reading-time plugin
├── public/                 # favicon, fonts, preview images, resume.pdf
├── src/
│   ├── components/         # shared shell, head metadata, blog list pieces
│   ├── content/blog/       # published posts and the parked draft
│   ├── layouts/            # BlogPost.astro
│   ├── pages/              # page routes, RSS, sitemap endpoints, 404
│   ├── styles/global.css   # design tokens and dossier primitives
│   └── consts.ts           # site title, author, description
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Routes

| Route                                  | Purpose                                                |
| -------------------------------------- | ------------------------------------------------------ |
| `/`                                    | Home dossier                                           |
| `/work/`                               | Classified work index                                  |
| `/about/`                              | About and contact paths                                |
| `/blog/`                               | Blog index                                             |
| `/blog/<slug>/`                        | Published posts                                        |
| `/rss.xml`                             | Published-post RSS feed                                |
| `/sitemap-index.xml`, `/sitemap-0.xml` | Sitemap endpoints for static pages and published posts |
| `/404` and unmatched paths             | Dossier recovery page with HTTP 404                    |
| `/resume.pdf`                          | Resume asset                                           |

## Content and posts

- Blog posts live in `src/content/blog/*.md`. Frontmatter follows `src/content/config.ts`: `title`, `description`, `published`, `updated`, `created`, optional `hero`, and `tags`.
- `isPublishedBlog` and `getPublishedBlogs` in `src/components/blog.lib.ts` are the shared publication rule. Entries need a past `published` date to appear on Home, the blog index, RSS, and the sitemap.
- `src/content/blog/options-object-pattern.md` stays unpublished. It previews in `astro dev` only; non-dev requests redirect to `/404`.
- `src/layouts/BlogPost.astro` owns the single post `<h1>` from the frontmatter title. Do not add `#` H1 headings inside post Markdown.
- Fenced `mermaid` blocks render at build time through `mermaid-motion/remark` as animated inline SVG with no client JavaScript. Theme colors come from the `--mermaid-*` CSS custom properties in `src/styles/global.css`.

## Shell, metadata, and styling

- Shared shell components are `Html`, `Body`, `Header`, `Main`, and `Footer`. `Body.astro` provides the skip link, and `Main.astro` provides the `#main-content` target.
- `BaseHead.astro` owns the document title, description, canonical URL, author, Person JSON-LD, RSS autodiscovery, Open Graph and Twitter tags, optional article metadata and BlogPosting JSON-LD for posts, and the optional `noindex` prop used by the 404 page.
- Design tokens and reusable dossier primitives live in `src/styles/global.css`. Keep page-specific styles in scoped `<style>` blocks.
- The 404 page uses the shared shell, returns HTTP 404, renders `noindex, follow`, and provides links to Home, Work, About, Blog, Email, and Resume.
- Copy rules for this site: plain voice, no em dashes, approved proof only, no Spanilla links, and no analytics or tracking code. External new-tab links use `target="_blank" rel="noopener noreferrer"`; internal, resume, and `mailto:` links navigate in the same tab.

## Commands

Run these from the repository root with pnpm:

| Command                                          | Action                                                           |
| ------------------------------------------------ | ---------------------------------------------------------------- |
| `pnpm install --frozen-lockfile`                 | Install workspace dependencies                                   |
| `pnpm --filter @dierkens.dev/dierkens.dev dev`   | Start the local dev server at `http://localhost:4321`            |
| `pnpm --filter @dierkens.dev/dierkens.dev check` | Run `astro check`                                                |
| `pnpm --filter @dierkens.dev/dierkens.dev build` | Build the Cloudflare server output into `apps/dierkens.dev/dist` |
| `pnpm --filter @dierkens.dev/dierkens.dev start` | Preview the built app with `astro preview`                       |

Remove generated `apps/dierkens.dev/dist` before running `check`. `astro check` can run out of memory when generated build output is present.

## Deployment

Cloudflare Pages is configured outside this repository and runs preview checks on pull requests. The site is live at `https://dierkens.dev`.

## Credits

Originally based on the Astro blog starter and the Bear Blog theme, rewritten for this site.
