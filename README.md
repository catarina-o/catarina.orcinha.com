# catarina.orcinha.com

A personal blog / digital garden built with [Astro](https://astro.build), using the "Garden" design direction.

## Commands

```bash
npm install
npm run dev      # local dev server at http://localhost:4321 (drafts visible)
npm run build    # static site in dist/
npm run preview  # serve the built site
npm run check    # type-check
```

## Writing

Everything lives in `src/content/` as Markdown:

| Folder | Front matter |
| --- | --- |
| `essays/` | `title`, `description`, `date`, `stage`, optional `updated`, `draft` |
| `notes/` | `title`, `summary`, `date`, optional `stage` (default `seedling`), `draft` |
| `projects/` | `title`, `description`, `year`, `stage`, optional `url`, `order` |

`stage` is one of `seedling`, `budding`, `evergreen`. The file name becomes the URL (`essays/my-post.md` → `/essays/my-post/`).
Drafts (`draft: true`) appear in `npm run dev` only.

Write with normal capitals: the site shows all text in lowercase (`text-transform` on `body` in `src/styles/global.css`), except the word "I", which `src/middleware.ts` keeps capitalised, and code, which stays as written.

Site name, description, nav and stage labels are in `src/consts.ts`. Colours and type are CSS variables at the top of `src/styles/global.css`.

`src/content/` has one example essay, note and project to copy when writing your own; delete them once you have real ones. The bracketed text on `/about/` is a placeholder too.

## Deploying

The site deploys to GitHub Pages with GitHub Actions:

- `.github/workflows/deploy.yml` type-checks, builds and publishes the site on every push to `main` (or by hand from the Actions tab). The deploy job only runs if the check and build both succeed; otherwise the live site stays on its last good version.
- `.github/workflows/check.yml` type-checks and builds every pull request.

One-time setup in the repository's **Settings**:

1. **Pages** → *Build and deployment* → Source: **GitHub Actions**.
2. **Pages** → *Custom domain*: `catarina.orcinha.com` (also set by `public/CNAME`), then tick **Enforce HTTPS** once the certificate is issued.
3. At your DNS provider, add a `CNAME` record for `catarina` pointing to `catarina-o.github.io`.

## Feeds

- RSS: `/rss.xml` (essays and notes)
- Sitemap: `/sitemap-index.xml`
