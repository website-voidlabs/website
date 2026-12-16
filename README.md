# voidlabs website

Static site built with [Astro](https://astro.build). Pages ship as plain HTML and CSS; the only
client-side script is the mobile menu toggle.

## Commands
```bash
npm install
npm run dev       # http://localhost:4321  (the OISL demo is at /oisl-demo/index.html in dev)
npm run build     # writes dist/
npm run preview   # serves dist/
node scripts/build-icons.mjs   # regenerate favicon and app icons from the design system
```
Node 22.12 or newer (see `.nvmrc`).

Environment variable `PUBLIC_CAREERS_API`: the careers Apps Script URL. Without it, `npm run dev` shows sample
roles and a production build shows "No open roles". Put it in `.env` locally (not committed).

## Structure
- `src/pages/` — one file per route (`index.astro` → `/`), plus `404.astro` and `robots.txt.ts`
- `src/layouts/Base.astro` — shared shell: tokens, fonts, SEO tags, NavBar, footer
- `src/components/` — `DS.astro` (renders any design-system component), `Nav`, `Footer`, `Seo`, `LaunchChart`
- `src/lib/site.ts` — company details and navigation: **the single place to edit them**
- `src/lib/ds.ts` — runs the design system's `components/bundle.js` at build time and renders components to static HTML
- `src/assets/img/` — photos; Astro converts them to AVIF/WebP at build time
- `public/` — copied as-is: icons, OG image, `_headers` (Cloudflare only; Vercel uses `vercel.json`), and `oisl-demo/` (standalone, not built by Astro)
- `src/pages/careers.astro`, `src/components/careers/` — careers page and application form; roles come from `src/lib/jobs.ts`
- `apps-script/` — the careers backend (Google Sheet + Apps Script). **Setup steps: `apps-script/README.md`**
- `voidlabs-design-system/` — the design-system source (tokens, components, fonts, logo and graphics files). Do not edit; replace it with a new export when the system changes.

## Design system
All styling uses `voidlabs-design-system/tokens.css` and `components/bundle.css`. Components are rendered with
`<DS name="OrbitField" props={{ height: 640 }}>…</DS>`; see `voidlabs-design-system/api/` for props.
Light (Vacuum) is the default theme; the site switches to Void (dark) when the device prefers dark mode.

## SEO
`src/components/Seo.astro` writes title, description, canonical, Open Graph/Twitter tags and JSON-LD on every page.
The site URL is set in `astro.config.mjs` (override with the `SITE_URL` environment variable). The sitemap
(`/sitemap-index.xml`) is generated on build. See `SEO.md`.

## Deploy and branches
Hosted on Vercel (settings and headers in `vercel.json`). Repo: `github.com/website-voidlabs/website`.

| Branch | Vercel | Site |
|---|---|---|
| `main` | Production | live site, www.voidlabs.tech |
| `develop` | Preview (fixed branch URL) | test site, hidden from search engines |
| `feature/…` | Preview (one URL per push) | try a change on its own |

Flow:
1. `git switch develop && git pull`, then `git switch -c feature/short-name`.
2. Work, check locally with `npm run dev`, push the branch: Vercel posts a preview URL on it.
3. Merge into `develop` (pull request): the test site updates. Check it there.
4. When the test site looks right, open a pull request `develop` → `main` and merge: the live site updates.
5. Urgent fix on the live site: branch from `main`, merge to `main`, then merge `main` back into `develop`.

Vercel setup (once): import the repo; Settings → Git → Production Branch = `main`; Settings → Domains → add a
domain for the `develop` branch if you want a short URL (e.g. `dev.voidlabs.tech`); add `PUBLIC_CAREERS_API` for
Production and Preview (see `apps-script/README.md`, "Connect Vercel"). Builds on non-`main` branches get
`noindex` meta tags and a `Disallow: /` robots.txt (`isPreview` in `src/lib/site.ts`).

