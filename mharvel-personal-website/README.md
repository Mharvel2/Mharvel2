# MHARVEL — Personal Brand Website

**MHARVEL — Markets. Engineering. Ideas. Perspectives.**
**MHARVELFX — Pure Price Action. No Noise.**

Premium dark personal-brand site for Jordan (Chukwuneme), Abuja: financial markets,
civil engineering, business, technology, Nigerian/global politics and economics.
X: [@ProjectedWealth](https://x.com/ProjectedWealth) · GitHub: [Mharvel2](https://github.com/Mharvel2)

## Run locally
Open `index.html` in a browser, or serve the folder:
```bash
python3 -m http.server 8000
```

## Structure
Single-file static app (`index.html`) with hash routes: Home, About,
Markets & Trading, Politics & Economy, Engineering & Technology,
Business & Projects, Writing & Insights, Contact, Admin.
Embedded X timeline for @ProjectedWealth with fallback link; featured posts link
to the originals on X. SEO meta, Open Graph and JSON-LD are in the page head.

## Admin / CMS (preview)
Admin is an in-browser CMS: add/edit/delete/feature articles, categories, tags,
image URLs, bio editing, local contact enquiries, JSON export/import.
Data persists in the browser's localStorage only — export JSON regularly as backup.
There is no password because there is no server in this preview.

## Production checklist (needs owner approval / credentials)
1. Domain + hosting (e.g. Vercel/Netlify free tier) — deploy this folder as-is.
2. Real multi-device CMS: Sanity or Decap CMS (Git-backed) replacing localStorage.
3. X auto-sync of featured posts: X developer account + API bearer token,
   stored as a host environment variable — never in this repo.
4. Contact delivery: form backend (e.g. Formspree) or a public contact email.
5. Analytics: GA4/Plausible measurement ID.
6. Replace `https://example.com` in `sitemap.xml` / `robots.txt` with the real domain.

## Deploy
- Vercel: import repo, framework preset "Other", no build command, output `.`
- Netlify: import repo, publish directory `.` (see `netlify.toml`)
- GitHub Pages: Settings → Pages → deploy from `main` root.

## Disclaimer
Market content is educational and analytical only — not financial advice,
not personalised investment advice, and no returns are guaranteed.

No secrets, API keys or private credentials are stored in this repository.
See `.env.example` for the variables a production deployment would use.
