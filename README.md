# Gaurav Ghoghari · PHP & Laravel Backend Engineer Portfolio

Personal portfolio for **Gaurav Ghoghari**, a PHP & Laravel backend developer based in Surat, Gujarat with **4+ years** of production experience across multi-tenant SaaS, AI integrations, payment/IPN pipelines, and enterprise web platforms.

**Live:** https://gaurav-ghoghari.vercel.app

Built with **zero frameworks and zero build steps**: semantic HTML, modular CSS, and vanilla JavaScript deployed on Vercel.

---

## Architecture & Sections

The default **Spec Pad** (`dossier`) layout pairs an engineering graph-pad aesthetic (Newsreader, IBM Plex Sans, and IBM Plex Mono) with structured progressive disclosure across five sections:

| Shortcut | Section | Purpose |
| --- | --- | --- |
| **1** | **Overview** (`#opening`) | Role summary, location, availability, core stack table, and quick actions (`Copy email`, `LinkedIn`, `CV`, `Save PDF`) |
| **2** | **Career** (`#journal`) | Chronological work history across PlusInfoLab, Freelance, Venner Infotech, and Webpixa Solution with expandable highlights |
| **3–5** | **Projects & Architecture** (`#accounts`) | Interactive 4-stage request lifecycle diagram (`Client / Webhook → Auth & Guard → Redis Queue → SQL + Reverb`), filterable project groups, and two-column constraints vs. delivery breakdowns |
| **6** | **Technical Stack** (`#balance`) | Filterable capabilities matrix (`Backend & DB`, `Payments & AI`, `Frontend & Infra`) cross-referenced to shipped projects |
| **7** | **Contact** (`#open-account`) | Validated inquiry composer (`mailto:`, clipboard copy) and direct contact details |

### Code-Level Theme Configuration

`CONFIG.theme` in [`js/main.js`](js/main.js) (and `data-theme` on `<html>` in [`index.html`](index.html)) controls the active edition at the code level (or via `?theme=` query parameter):

- `dossier` *(default)* — Engineering Spec Pad (`#171b20` drafting mat, `#f6f7f2` mineral graph sheet, cobalt & vermilion rules)
- `portfolio` — Clean white architectural editorial layout (`#ffffff` ground, Oxford Pine accents)
- `ledger` — Gujarati merchant *bahi-khata* (`ખાતાવહી`) cloth-bound ledger with bilingual Gujarati/English headers

---

## Key Highlights

- **Zero-Dependency Static Stack:** Pure HTML, CSS, and vanilla JS with no bundler or runtime overhead.
- **Self-Hosted Typography:** `Newsreader`, `IBM Plex Sans`, `IBM Plex Mono`, `Archivo`, and `Hind Vadodara` served locally from `assets/fonts/` (SIL Open Font License).
- **Interactive Architecture Views:** Both an inline 4-stage pipeline plate (`#accounts`) and a centered, keyboard-accessible architecture modal (`#arch-drawer`).
- **A4 Print / Save PDF Stylesheet:** Dedicated `@media print` rules expand project breakdowns, skills, and architecture diagrams cleanly into a print-ready resume.
- **Keyboard & Accessibility:** Press **`1`–`7`** outside form inputs to jump to any section, `Escape` to close modals, skip link, `prefers-reduced-motion` support (`?static` disables reveal animations), `16px` mobile inputs, and WCAG 2.2 AA contrast.
- **SEO & Production Security Headers:** Open Graph + Twitter cards, `WebSite` / `ProfilePage` / `Person` JSON-LD `@graph`, `robots.txt`, `sitemap.xml`, strict CSP, `Permissions-Policy`, and immutable font caching in [`vercel.json`](vercel.json).

---

## Project Structure

```text
gaurav-portfolio/
├── index.html          # Semantic HTML, Open Graph metadata & JSON-LD @graph schema
├── css/
│   ├── main.css        # Spec Pad, Editorial, and Ledger themes, responsive & A4 print CSS
│   └── orbit.css       # Phone-only (<= 640px) Orbit navigation + restyled panes
├── js/
│   ├── main.js         # Config, interactive architecture flow, modal, filters, validation
│   └── orbit.js        # Phone-only Orbit home; mounts at <= 640px and unmounts above it
├── assets/
│   ├── favicon.svg     # Custom SVG favicon
│   ├── og-preview.png  # 1200×630 social share card
│   └── fonts/          # Self-hosted Newsreader, IBM Plex Sans/Mono, Archivo & Hind Vadodara (.woff2)
├── DESIGN.md           # Design system tokens and layout specification
├── PRODUCT.md          # Product brief and audience constraints
├── robots.txt          # Search crawler directives and sitemap reference
├── sitemap.xml         # XML sitemap
├── vercel.json         # CSP, security headers, and immutable font caching
├── .vercelignore       # Excludes non-web files from deployment
└── .gitignore
```

---

## Local Development

Run any static HTTP server from the project root:

```bash
python3 -m http.server 8000
```

Then open **http://localhost:8000**.

---

## Deployment

Connected to **Vercel** (`https://gaurav-ghoghari.vercel.app`) via `main`:

```bash
git push origin main
```

Or deploy directly via Vercel CLI:

```bash
vercel --prod
```
