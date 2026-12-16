# SEO guide for voidlabs

## What is already done in the code
- Unique title, meta description, canonical URL, `en-IN` language and hreflang, robots directives (`max-snippet`, `max-image-preview:large`).
- Open Graph and Twitter cards with a 1200×630 social image.
- JSON-LD structured data: Organization (with email, phone, `knowsAbout`), WebSite, WebPage, Product (the deployer) and an ItemList of services.
- `sitemap-index.xml` generated on every build, `robots.txt` pointing to it, `site.webmanifest`, favicon set from the design system (ICO, SVG, 192/512 PNG, Apple touch icon).
- Semantic HTML: one `h1`, ordered `h2`/`h3`, descriptive image alt text and explicit image sizes (no layout shift), AVIF/WebP images with lazy loading, self-hosted fonts with `display: swap` and preload, CSS inlined.
- `404.html` is `noindex`.
- The site URL comes from `astro.config.mjs` (or the `SITE_URL` environment variable at build time).

## What you need to do (this is where most ranking comes from)
1. **Use a real domain** (e.g. voidlabs.in or voidlabs.space) and add it under Settings → Pages. Enforce HTTPS. A custom domain keeps your ranking if you ever move hosting.
2. **Google Search Console**: add the site, verify, submit `/sitemap.xml`, then use "Request indexing" on the home page. **Bing Webmaster Tools**: import from Search Console.
3. **Get linked.** Search engines rank new sites mostly on links from established ones. Priority list:
   - LinkedIn company page, X/Twitter, YouTube, Crunchbase, Wellfound, Tracxn, Inc42/Entrackr/YourStory profile or story, Startup India and IN-SPACe directories, university mission partners, launch partners. Link to the site from each.
   - Once those profiles exist, add them to `sameAs` in `src/lib/site.ts`.
4. **Google Business Profile** if you have a public office address; then add the address in `src/lib/site.ts`.
5. **Publish more pages** (see below). One page can only rank for so many terms.
6. Re-check with Rich Results Test, PageSpeed Insights and Search Console's Coverage report after the first deploy.

## Honest limits
- Nobody can guarantee a result for searches of *other* companies' names, and the page no longer mentions ISRO, IN-SPACe or Skyroot Aerospace (that section was removed), so it won't match those terms. Only mention real partners you can name publicly.
- Branded searches ("voidlabs") may face competition from other "void labs" companies; links and social profiles in step 3 settle that over weeks.
- Rankings take days to months after indexing.

## Recommended next step (changes content, so not done automatically)
Add separate pages with their own titles and text: `/satellite-deployers/`, `/composite-deployer/`, `/services/`, `/market/`, and later a blog or news page (launches, qualification tests, press). Each one targets different search terms; a single-page site cannot.
