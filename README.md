# Obaloluwa Adeleke: AI Automation Portfolio

Vite + React + Tailwind v4. A static single-page app with case-study routes at `/work/:slug`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5190
npm run build      # outputs to dist/
```

## Editing content

You shouldn't need to touch the components to update the content.

| What | Where |
|---|---|
| Name, email, links, stats, services, process, toolkit | `src/data/site.js` |
| Projects and case studies | `src/data/projects.js` |
| Images | `public/images/` |
| Share preview image | `public/og-image.jpg` (1200×630) |

### Adding a project

Add an object to the `projects` array in `src/data/projects.js`, copying an existing entry's shape. The home page card,
the case-study page, the workflow diagram, its prerendered HTML and its sitemap entry are all generated from it.
`flow` node kinds are `trigger`, `ai`, `logic`, `data` and `action`. Add `branches: [...]` to a node to show it as a decision.

## Deploy to Vercel

**Option A: GitHub (recommended, redeploys on every push)**
1. Push this folder to a new GitHub repo.
2. In vercel.com, go to Add New → Project, import the repo, and keep the defaults (Vite preset, `npm run build`, output `dist`).

**Option B: CLI**
```bash
npx vercel        # first run asks you to log in and link the project
npx vercel --prod
```

## How pages are built (SEO)

`npm run build` runs the normal client build, then a server build of `src/entry-server.jsx`, then
`scripts/prerender.js`. The script writes a fully rendered HTML file for every route (`dist/index.html`,
`dist/work/<slug>/index.html`, `dist/404.html`), so search engines see real content before any JavaScript runs.
Each page gets its own title, description and canonical URL from `src/seo.js`; `dist/sitemap.xml` is generated from the
same route list. In the browser, React hydrates the prerendered HTML.

Unknown URLs get `404.html` with a real 404 status (`vercel.json` uses `cleanUrls`, no catch-all rewrite).

### After the first deploy
The site URL lives in `src/seo.js` (`SITE_URL`), `index.html` (share image and canonical) and `public/robots.txt`.
Update all three if the domain changes.
