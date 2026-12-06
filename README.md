# brian.eng.br (staging source)

Personal site for Brian Silva, PMP. Built with [Astro](https://astro.build). This is the staging source for a planned move off Google Sites. **Do not change DNS until the staging preview is approved.**

Canonical URLs on every page point at `https://www.brian.eng.br`. Page URLs end in a trailing slash (`trailingSlash: "always"`; GitHub Pages 301s the no-slash form). Existing paths are kept (`/`, `/bio`, `/mentoring`, `/mentoring/amazon-interview`, `/mentoring/thinking-strategically`, `/mentoring/cloud-computing`, `/books`, `/contact`). `/bio` is a noindex alias whose canonical is `/about/`.

## Local commands

```bash
npm install
npm run dev
SITE_NOINDEX=false BASE_PATH=/ npm run build   # production-flag build
npm run preview
npm run linkcheck
```

The build writes to `preview/` (not `dist/`).

## Build flags

| Variable | Staging (GitHub Pages project site) | Production (custom domain) |
| --- | --- | --- |
| `BASE_PATH` | `/<repo-name>` (workflow default) | `/` |
| `SITE_NOINDEX` | `true` (workflow default) | `false` |
| `PUBLIC_FORM_ENDPOINT` | optional | Formspree or Web3Forms URL |
| `PUBLIC_FORM_ACCESS_KEY` | optional | Web3Forms access key (secret) |
| `SHOW_FUTURE_POSTS` | unset (defaults to true because `SITE_NOINDEX=true`) | unset (defaults to false) |

`SHOW_FUTURE_POSTS=true` shows posts whose frontmatter date is still in the future, so they can be previewed on staging. `false` hides them from the writing index, RSS, sitemap, and post routes. If the variable is unset, it follows `SITE_NOINDEX` (true on staging, false in production). A post becomes public on a production build once the calendar date in America/New_York is on or after its `date`.

The **Deploy GitHub Pages** workflow also runs on a daily cron (`0 11 * * *`, 11:00 UTC — 06:00 America/New_York during Eastern Standard Time, 07:00 during daylight time) so scheduled posts appear without a manual push. GitHub disables scheduled workflows on public repositories after 60 days of repository inactivity; a push or a manual **Run workflow** starts them again.


Set the production values as GitHub repository Variables (`BASE_PATH`, `SITE_NOINDEX`) when the custom domain is ready. Do **not** add a `CNAME` file until the DNS cutover is approved.

## Pushing to GitHub (once an account exists)

These steps assume a new empty repository, for example `brian-eng-br`, owned by Brian’s GitHub account. Use a secure form or the vault for any login or token — never paste credentials into chat.

1. Create a free GitHub account if needed, then create a new repository (private is fine).
2. In the repository: **Settings → Pages → Source: GitHub Actions**.
3. On the machine that has the source (this project directory):

   ```bash
   cd site
   git init
   git add .
   git status   # confirm .env is not included
   git commit -m "Initial staging site for brian.eng.br"
   git branch -M main
   git remote add origin git@github.com:<user>/<repo>.git
   git push -u origin main
   ```

4. Wait for the **Deploy GitHub Pages** workflow. The staging URL will be `https://<user>.github.io/<repo>/`.
5. Optional, before going live: set repository variables `PUBLIC_FORM_ENDPOINT` and secret `PUBLIC_FORM_ACCESS_KEY`, then re-run the workflow.
6. For the later custom-domain cutover only: set `BASE_PATH=/` and `SITE_NOINDEX=false`, then follow the DNS card (apex A/AAAA and `www` CNAME only — do not touch Zoho MX, SPF, DKIM, or nameservers). Still no `CNAME` file until that cutover is approved.

## Content notes

- Book covers are omitted (publisher copyright). Titles, blurbs, and Associates short links are kept; the Associates disclosure is on `/books`.
- The Cloud Computing PDF is in `public/files/`.
- The About photograph is the outdoor photo from the current site.
- No CV is linked until Brian provides a PDF.
- The contact page uses a mailto link to `contato@brian.eng.br`. The form component is kept in the repo but unused until form-service keys are set.


## Topics

Posts set `topics: ["ai-infrastructure"]` (any of the slugs in `src/data/topics.ts`) in frontmatter; evergreen essays set `topics` in `src/data/writing.ts`. A topic page at `/topics/<slug>/` is built automatically once the topic has two or more live items (no thin pages), is added to the sitemap, and is linked from post pages and the Writing index. `/topics/ai-infrastructure/` is also in the main menu (`nav` in `src/data/site.ts`). Post pages show a topic link and up to three related items from the same topic.
