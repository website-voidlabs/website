# Careers: Google Sheet and Apps Script

The careers page reads open roles from a Google Sheet and sends applications back to it.
`Code.gs` is the whole backend: it runs inside the Sheet, in the client's Google account.

```
Jobs tab ──(Publish jobs)──▶ site rebuild ──▶ /careers/ (static HTML)
                                                   │ form
Applications tab ◀── Apps Script web app ◀─────────┘
Drive folder "voidlabs careers: resumes" ◀──┘
```

## Live setup (done 16 Dec 2026)

| What | Where |
|---|---|
| Google account | `website.voidlabs@gmail.com` (owns the Sheet, script, resumes folder and trigger) |
| Sheet | https://docs.google.com/spreadsheets/d/1ggd18YwHXIvXNPMivIEoG6Aug24PsOarqTwFGgD2qyM/edit |
| Script editor | https://script.google.com/d/1JuwT6WHLCDLpoA6S2Cm34z-Xucz70sYv7GVosNigQ8djCO020tdMUAZh/edit |
| Web app (`PUBLIC_CAREERS_API`) | https://script.google.com/macros/s/AKfycbwH4KNASUqsGEDgJNA8CcNQlJDk-CF59VMa0jNDxlJvumvHOv1rElD4fpZQ1_DclgpH/exec |

The web app runs as the account above and is open to anyone (the website's visitors), as set in `appsscript.json`.

### Connect Vercel

1. **Site → Sheet.** Vercel project → Settings → Environment Variables: add `PUBLIC_CAREERS_API` with the web app URL
   above, for **Production and Preview** (the `main` and `develop` sites both read this Sheet).
   Without it, a production build shows "No open roles right now."
2. **Sheet → site (Publish button and daily rebuild).** Vercel project → Settings → Git → Deploy Hooks: create two
   hooks, `careers-main` for branch `main` and `careers-develop` for branch `develop`. In the script editor →
   Project settings (gear) → Script properties, add `DEPLOY_HOOK_URLS` = both URLs, separated by a comma.
   Treat them as secrets: anyone with one can trigger builds.
3. In the Sheet, voidlabs → **Publish jobs to website**, and check `/careers/` on both sites after about 2 minutes.

Both sites share this Sheet. Name test applications "… (test)" and delete them after testing.

## Changing the script

The repo is linked to the live script with [clasp](https://github.com/google/clasp) (`.clasp.json` holds the script ID).

```sh
cd apps-script
npx @google/clasp@3.4.1 login                # once, as website.voidlabs@gmail.com
npx @google/clasp@3.4.1 push --force         # upload Code.gs and appsscript.json
npx @google/clasp@3.4.1 deploy -i AKfycbwH4KNASUqsGEDgJNA8CcNQlJDk-CF59VMa0jNDxlJvumvHOv1rElD4fpZQ1_DclgpH -d "what changed"
```

`push` alone changes the menu and the daily job; the website only sees the change after `deploy -i …`, which
moves the same URL to the new version. Never create a second deployment: its URL would differ.
If a change adds a permission, run `setup` once in the script editor (choose **setup** in the function list, then
Run) so the account approves it.

**Starting from scratch** (a new account): `clasp create-script --type sheets --title "voidlabs careers" --rootDir .`
in this folder, restore `appsscript.json` if clasp overwrote it, `push --force`, `deploy`, then run **setup** in the
script editor and approve the permissions.

## Using it (for voidlabs)

**Add a role.** Fill a row in the **Jobs** tab. Hover a column header to see what goes in it. Set
status to `Open`, then voidlabs → **Publish jobs to website**. The site updates in about 2 minutes.

**Edit or close a role.** Change the row (or set status to `Closed`) and publish again. Roles also
disappear on their own after the `closes` date, with the daily rebuild.

**Description formatting.** In the description cell, a blank line starts a new paragraph, a line
starting with `- ` is a bullet, and `## ` starts a subheading. Press Ctrl+Enter (Cmd+Enter on Mac) for a new line inside a cell.

**Read applications.** Each application is a row in the **Applications** tab, with a link to the resume
in Drive. Use the **Status** dropdown (New, Reviewing, Interview, Offer, Hired, Rejected) and the
Notes column to track candidates.

**Download as Excel.** File → Download → Microsoft Excel (.xlsx).

**Retention.** Applications and their resumes are deleted 6 months after they arrive (resumes go to
Drive's trash, which empties after 30 days). The website's privacy notice promises this, so keep the
trigger running. To change the period, change `RETENTION_MONTHS` in `Code.gs` **and**
`privacy.retentionMonths` in `src/lib/site.ts`, then update the Privacy Policy.

**Data requests.** If a candidate asks to see, correct or delete their data, find their row by email,
act on it, and delete the resume file from the Drive folder if asked.

## Notes for developers

- Applications are sent as a `text/plain` JSON POST, so browsers skip the CORS preflight that Apps Script cannot answer.
- The script checks everything again on the server: the role is open, fields are valid, consent is given,
  the resume is PDF/DOC/DOCX by extension **and** by its first bytes, and is 5 MB or less.
- Spam: a hidden `website` field and a 3-second minimum fill time. Bots get a normal success answer and nothing is stored.
- A resend for the same email and role within 10 minutes returns the first application's ID instead of a second row.
- Values starting with `= + - @` are stored as text, so a submission cannot become a formula in Sheets or Excel.
