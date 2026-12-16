# Gaurav · Backend Engineering Portfolio

Personal portfolio for **Gaurav** (`ગૌરવ`), a backend developer based in Surat, Gujarat (~3 years of experience in **PHP, Laravel, CodeIgniter, and MySQL**).

Built with **zero frameworks and zero build steps** — pure semantic HTML, CSS, and vanilla JavaScript, ready to deploy directly to Vercel or any static host.

---

## Concept & Architecture

The portfolio is structured as a **Gujarati merchant's *bahi-khata* (ખાતાવહી / ledger)** — presenting backend engineering work through accounting folios rather than generic SaaS templates:

| Folio | Section | Purpose |
| --- | --- | --- |
| **1** | **Opening** (`#opening`) | Role, location, core stack, and years of experience at a glance |
| **2** | **Journal** (`#journal`) | Chronological experience log with cross-referenced folios |
| **3–5** | **Accounts** (`#accounts`) | Project case studies formatted as T-accounts (problem taken on vs. solution delivered) |
| **6** | **Trial Balance** (`#balance`) | Technical skills mapped to real usage and project folios |
| **7** | **Open an Account** (`#open-account`) | Contact form, email copy action, WhatsApp, GitHub, LinkedIn, and résumé link |

### Key Highlights
- **Zero-Dependency Static Stack:** No bundler, no framework, no runtime overhead.
- **Self-Hosted Typography:** `Archivo` and `Hind Vadodara` (Latin, Latin-Ext, and Gujarati subsets) served locally from `assets/fonts/` under the SIL Open Font License.
- **Keyboard Navigation:** Press keys **`1`–`7`** to jump directly to any folio.
- **Accessibility First:** Semantic landmarks, skip links, `prefers-reduced-motion` support, and WCAG 2.2 AA contrast targets.
- **Print / Screenshot Mode:** Append `?static` to the URL to disable scroll-reveal animations.

---

## Project Structure

```text
gaurav-portfolio/
├── index.html          # Semantic folio markup, Open Graph metadata & JSON-LD schema
├── css/
│   └── main.css        # Ledger grid system, responsive layout, and print/motion rules
├── js/
│   └── main.js         # Folio navigation (1–7 keys), contact CONFIG, copy & form helpers
├── assets/
│   ├── favicon.svg     # Custom SVG favicon
│   └── fonts/          # Self-hosted Archivo & Hind Vadodara (.woff2)
├── DESIGN.md           # Design system tokens (colors, typography, spacing, components)
├── PRODUCT.md          # Product positioning, audience, and content principles
├── PLACEHOLDERS.md     # Checklist of sample entries & contact details to customize
└── .gitignore
```

---

## Local Development

Since there is no build step, any static file server works:

```bash
python3 -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

---

## Customization Checklist

Before publishing live, review [PLACEHOLDERS.md](./PLACEHOLDERS.md) to replace sample content with your real details:

1. **Contact (`js/main.js` → `CONFIG` & `index.html`):** Update `email`, `whatsapp`, `github`, and `linkedin`.
2. **Journal (`index.html` → `#journal`):** Add your real roles, companies, and dates.
3. **Accounts (`index.html` → `#accounts`):** Replace the three sample project folios (3–5) with real projects and remove `.tag-sample` labels.
4. **Trial Balance (`index.html` → `#balance`):** Align skills and folio references with your actual projects.
5. **Résumé & Name:** Add `resume.pdf` if desired and optionally include your surname in `<title>`, `<h1>`, `og:title`, and JSON-LD.

---

## Deployment (Vercel)

1. Import **`JR9977/gaurav-portfolio`** in the [Vercel Dashboard](https://vercel.com/new).
2. Keep **Framework Preset** as **Other** (leave Build Command empty and Output Directory as `.`).
3. Click **Deploy** — Vercel will serve `index.html` directly from the root.

Or deploy via the Vercel CLI:

```bash
vercel --prod
```

---

## Documentation

- [PRODUCT.md](./PRODUCT.md) — Product purpose, target audiences, and principles
- [DESIGN.md](./DESIGN.md) — Color palette, type scale, and component specifications
- [PLACEHOLDERS.md](./PLACEHOLDERS.md) — Pre-launch content & Gujarati copy verification checklist
