# voidlabs website — TODO

Source: *Void Labs Quotation Revised.pdf* (scope) and *voidlabs design system.pdf* (rules). Tick each item when it is done.

## Decisions (confirmed)
- Stack: Astro (static output) · Hosting: Vercel (changed from Cloudflare Pages on 16 Dec 2026) · URLs: routes (`/about`)
- Jobs: managed in a Google Sheet; site rebuilds on change · Applications: Apps Script → Sheet + Drive
- `/oisl-demo` kept, outside the 4–5 page count
- Analytics: Vercel Web Analytics (cookieless; changed from Cloudflare on 16 Dec 2026)
- Theme: light (Vacuum) default + auto dark (Void) via `prefers-color-scheme`
- Design system source: `voidlabs-design-system/` (verified complete)

## 0. Blockers (need from client)
- [ ] Final page list (4–5 pages) and whether they are routes (`/about`) or subdomains
- [ ] All copy: page text, FAQ answers, job listings, images (high-res originals), logo files
- [ ] Company details: registered name, CIN, registered office address, email, phone, grievance/data contact
- [ ] Domain DNS access (voidlabs.tech?) and hosting decision
- [ ] Google account access (Sheets/Drive for careers, Search Console); Bing Webmaster account
- [x] Design system source files: `tokens.css`, `components/bundle.css`, `components/bundle.js`, all logo/symbol/graphics SVGs, fonts
- [x] Analytics tool choice → Vercel Web Analytics (`@vercel/analytics`, in `src/layouts/Base.astro`)
- [ ] Enable Web Analytics in the Vercel project (Analytics tab → Enable)
- [x] 50% advance received

## 1. Foundation
- [x] Convert current site to Astro (branch `astro-migration`; Astro 6.4.8, Node ≥ 22.12)
- [ ] Set up Vercel (settings come from `vercel.json`; Node 22) and connect domain
- [ ] Repo is public only to get past Vercel Hobby's commit-author block. Before making it private again: either upgrade Vercel to Pro, or have website-voidlabs merge PRs on github.com, so the latest commit on `main` and `develop` is the owner's. Otherwise builds, Publish and the nightly rebuild are blocked.
- [x] Import design tokens, self-hosted fonts (League Spartan, IBM Plex Sans, IBM Plex Mono), components (rendered at build time, no React in the browser)
- [x] Shared layout: NavBar (wordmark logo, mobile menu), footer with company details
- [ ] Footer: add policy links (with policy pages)
- [x] Light theme (Vacuum) default; auto dark (Void) via `prefers-color-scheme`
- [x] 404 page (Eclipse graphic)

## 2. Pages (4–5)
- [x] Home (ported from the old single page; sections still link as `/#…` — revisit when other pages exist)
- [ ] About
- [ ] Products / services (deployers, integration, mission management, parts, manufacturing)
- [ ] Contact (form with data-protection consent)
- [x] Careers page `/careers/` (single page, see section 3)
- [x] Keep `/oisl-demo` as is (moved to `public/`, files unchanged, outside page count)
- [ ] FAQ-style section on relevant pages

## 3. Careers / hiring
- [x] Job openings managed by client without code (Google Sheet as source), add/edit/close
- [x] Job list with full descriptions rendered as static HTML (single page; JobPosting schema per role)
- [x] Rebuild via "Publish jobs" menu in the Sheet + daily rebuild
- [x] Application form: name, email, phone, LinkedIn/portfolio, resume (PDF/DOC/DOCX, 5 MB), validation in brand voice
- [x] Submissions saved to Google Sheet; resumes saved to Google Drive; sheet downloadable as Excel (code done, tested with stubs and a mock API)
- [x] Deploy the Apps Script in the client's Google account (website.voidlabs@gmail.com), and test Sheet → listing → form → resume end to end
- [ ] Vercel: add `PUBLIC_CAREERS_API` (Production + Preview) and two deploy hooks (main, develop) in script property `DEPLOY_HOOK_URLS` (`apps-script/README.md`, "Connect Vercel")
- [ ] Delete the two test applications (Applications tab rows + their files in the resumes folder) and set the example role back to Closed
- [x] Spam protection (honeypot + minimum fill time, checked on server)
- [x] Success and error states; "No open roles" empty state

- [ ] Client to confirm careers page intro copy and FAQ answers
- [ ] Privacy Policy must state the 6-month retention and the careers data flow (form links to `/privacy-policy/`, not built yet)

## 4. SEO
- [ ] Unique title and meta description per page
- [ ] One `h1` per page, ordered headings
- [ ] Alt text on all images; explicit width/height
- [ ] Canonical URL per page
- [ ] Open Graph + Twitter tags and OG image per page

## 5. AEO (structured data)
- [ ] Organization (site-wide, with CIN/address/contact, `sameAs`)
- [ ] WebSite
- [x] BreadcrumbList on inner pages (careers done; add to each new page)
- [x] FAQPage on pages with FAQ sections (careers done)
- [x] JobPosting per open role (removed/expired when closed)
- [ ] Consistent company name/details everywhere ("voidlabs" lowercase in text)
- [ ] Validate with Rich Results Test and Schema validator

## 6. Sitemaps & submission
- [x] XML sitemap (auto-generated on build; job pages get included once they exist)
- [ ] HTML sitemap page
- [x] robots.txt
- [ ] Google Search Console: verify + submit sitemap
- [ ] Bing Webmaster Tools: verify + submit sitemap

## 7. Policy pages
- [ ] Privacy Policy
- [ ] Terms of Use
- [ ] Cookie Policy
- [ ] Disclaimer
- [ ] Linked from every page footer
- [ ] Sent to client's legal advisor for approval

## 8. Compliance
- [ ] Company details (name, CIN, address, email, phone) in footer site-wide
- [ ] Cookie consent banner; analytics loads only after consent; choice remembered and changeable
- [x] Careers form: consent checkbox, purpose + 6-month retention notice, Privacy Policy link, data-request contact
- [ ] Same for the contact form, when built
- [ ] WCAG 2.1 AA: alt text, labels, contrast, keyboard nav, focus ring (2px, 2px offset), reduced motion

## 9. Design-system compliance (review every page)
- [ ] "voidlabs" lowercase everywhere; sentence case; no all caps, emoji, exclamation marks
- [ ] Red only for orbit/fault; no decorative red; one red element per graphic
- [ ] Fonts used for their single job (Spartan headings, Plex Sans text, Plex Mono data only)
- [ ] 4px spacing scale, radii, no shadows on resting surfaces, 1200px max width, 12-col grid
- [ ] Max one loud graphic per view; logo clear space and minimum sizes respected
- [ ] Only the system's icons (16/20/24px)

## 10. Performance & launch
- [ ] Lighthouse ≥ 95 on all four scores (mobile)
- [x] Images in AVIF/WebP, responsive sizes, lazy loading
- [x] Minimal JS; no framework runtime on content pages
- [x] Basic security + caching headers (`vercel.json`; `public/_headers` kept for Cloudflare)
- [ ] Content-Security-Policy, HSTS (after Vercel is live)
- [ ] Replace placeholder contact email (Gmail) with a domain email, if the client has one
- [ ] Cross-browser and mobile check
- [ ] Deploy to client domain; www/non-www redirect
- [ ] Handover: how to manage jobs, download applications, edit content
- [ ] Balance payment
