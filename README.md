# Gaurav Ghoghari · Backend Engineering Portfolio

Personal portfolio for **Gaurav Ghoghari** (`ગૌરવ`), a PHP & Laravel developer based in Surat, Gujarat with **4+ years** of backend engineering experience across SaaS, AI, e-commerce, and API-driven web applications.

**Live:** https://gaurav-ghoghari.vercel.app

Built with **zero frameworks and zero build steps** — semantic HTML, modular CSS, and vanilla JavaScript deployed on Vercel.

---

## Concept & Architecture

The portfolio is structured as a **Gujarati merchant's *bahi-khata* (ખાતાવહી / ledger)** — presenting work history, production systems, and technical skills through accounting folios:

| Folio | Section | Purpose |
| --- | --- | --- |
| **1** | **Opening** (`#opening`) | Role, location, core stack, education, and quick summary |
| **2** | **Journal** (`#journal`) | Chronological work history across PlusInfoLab, Freelance, Venner Infotech, and Webpixa Solution |
| **3–5** | **Accounts** (`#accounts`) | Production accounts formatted as T-accounts (problems taken on vs. solutions delivered) |
| **6** | **Trial Balance** (`#balance`) | Production stack cross-referenced to account folios |
| **7** | **Open an Account** (`#open-account`) | Contact composer (email, clipboard copy, WhatsApp) and direct links |

### Key Highlights
- **Zero-Dependency Static Stack:** Pure HTML, CSS, and vanilla JS with no bundler or runtime overhead.
- **Self-Hosted Typography:** `Archivo` and `Hind Vadodara` (Latin, Latin-Ext, and Gujarati subsets) served locally from `assets/fonts/` under the SIL Open Font License.
- **Keyboard Navigation:** Press keys **`1`–`7`** anywhere outside inputs to jump directly to any folio.
- **Accessibility & Motion:** Semantic landmarks, skip links, `prefers-reduced-motion` support, and WCAG 2.2 AA contrast targets (`?static` disables reveal animations).
- **Production Headers:** Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) and immutable font caching configured via `vercel.json`.

---

## Project Structure

```text
gaurav-portfolio/
├── index.html          # Semantic folio markup, Open Graph metadata & JSON-LD schema
├── css/
│   └── main.css        # Ledger grid system, responsive layout, and print/motion rules
├── js/
│   └── main.js         # Folio navigation (1–7 keys), scroll spy, and contact helpers
├── assets/
│   ├── favicon.svg     # Custom SVG favicon
│   └── fonts/          # Self-hosted Archivo & Hind Vadodara (.woff2)
├── DESIGN.md           # Design system tokens and layout rules
├── robots.txt          # Search crawler rules and sitemap reference
├── sitemap.xml         # XML sitemap for search engines
├── vercel.json         # Production CSP, security headers, and font caching
├── .vercelignore       # Excludes non-web docs and local files from deployment
└── .gitignore
```

---

## Local Development

Run any static file server from the project root:

```bash
python3 -m http.server 8000
```

Then open **http://localhost:8000**.

---

## Deployment

Deployed directly on **Vercel** (`https://gaurav-ghoghari.vercel.app`) as a static site:

```bash
vercel --prod
```
