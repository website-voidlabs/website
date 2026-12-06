# voidlabs website

Static site for voidlabs — no build step, no dependencies. Content is taken from the voidlabs pitch deck.

## Deploy on GitHub Pages

1. Create a GitHub repo and push this folder to the `main` branch:
   ```bash
   git init -b main
   git add .
   git commit -m "voidlabs website"
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. In the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
   The included workflow (`.github/workflows/pages.yml`) then publishes on every push to `main`.
   *(Alternative: choose "Deploy from a branch" → `main` / root; the workflow is then unnecessary and `.nojekyll` keeps files served as-is.)*
3. The site appears at `https://<you>.github.io/<repo>/`.

### Custom domain
Add a file named `CNAME` containing your domain (e.g. `voidlabs.in`), set the DNS records GitHub documents, then enter the domain in Settings → Pages.

## Local preview
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Structure
- `index.html` — all sections
- `oisl-demo/index.html` — interactive OISL vs GS downlink trade-study demo (`/oisl-demo/`)
- `assets/css/style.css`, `assets/js/main.js` — styling, orbit animation, launch chart
- `assets/img/` — photos cropped from the deck (swap in higher-res originals when you have them)
- `404.html`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, `favicon.ico`, `.nojekyll`

All asset paths are relative, so the site works under a `/<repo>/` subpath.

## Design system
Colours, type, spacing and the logo geometry follow the voidlabs design system (League Spartan, IBM Plex Sans/Mono, orbit red `#ff3131`). Fonts load from Google Fonts. To self-host them, drop the system's `.woff2` files in `assets/fonts/` and add `@font-face` rules to `style.css`.

## SEO
See `SEO.md`. The deploy workflow fills in the real site URL (canonical tags, sitemap, structured data) automatically. If you use "Deploy from a branch" instead, run `scripts/set-site-url.sh https://your-domain` once before pushing.
