# What to replace before you publish

Everything not supplied by Gaurav is either a visible placeholder (red-tinted, dashed underline, hover shows "Placeholder: replace") or a labelled **Sample · replace** entry. Open the browser console on the live page: it prints how many are still left.

## 1. Contact (js/main.js, `CONFIG` at the top)
- `email`: currently `hello@example.com`. The form, the "Copy as text" button and the Email row all use it. Also edit the visible text in `index.html` (`#c-email`).
- `whatsapp`: country code + number, no `+`, e.g. `919XXXXXXXXX`. Leave empty to hide the WhatsApp button.
- `github`, `linkedin`: full URLs. Leave empty to keep the placeholder rows, or delete those `<li>` rows.

## 2. Journal (index.html, `#journal`)
- Two rows: dates, company, role, one-line description, years.
- The folio on each row points to the account (project) it was mainly posted in. Change the number and `data-ref` together.
- "Total on record: c. 3" is derived from "around three years". Adjust if exact.

## 3. Accounts (index.html, `#accounts`)
Three **sample** project accounts (folios 3, 4, 5). They are plausible, generic, and contain no numbers. Replace with real projects:
- Title, one-line context.
- "Taken on" (the problem: scale, legacy, constraint). "Delivered" (what shipped). Add a measured result only if you have a real number.
- "Balance · stack": the tools used.
- Folio 3 has a sample architecture diagram (Fig. 3.1). Redraw it for a real system or delete the `<figure>` and `<ol class="legend">`.
- Delete each `.tag-sample` label once the entry is real.

## 4. Trial balance (index.html, `#balance`)
Skills and one-line "used for" text are generic. Check they match your real work, and make each folio point to a real account (or leave blank).

## 5. Résumé, photo, surname
- Résumé row: add `resume.pdf` and link it.
- Surname is not on the page (heading says "Gaurav"). Add it to `<h1>`, `<title>`, `og:title` and the JSON-LD `name` if you want.
- No photo is used. The design is typographic. A photo would need its own treatment.

## 6. Gujarati text: please have a native reader check
Written by an AI, not a native speaker. Verify each:
| Where | Text | Meaning |
| --- | --- | --- |
| Name | ગૌરવ | Gaurav |
| Header | ખાતાવહી | ledger |
| Folio | પાનું | page / folio |
| Table heads | તારીખ, વિગત, વર્ષ | date, particulars, year |
| Journal | જર્નલ | journal |
| Accounts | ખાતું | account |
| T-account | ઉધાર, જમા | debit, credit |
| Skills | કાચું સરવૈયું | trial balance |
| Contact | ખાતું ખોલો | open an account |
| Footer | સુરત, ગુજરાત | Surat, Gujarat |

No religious invocation (e.g. "Shree Ganeshaya Namah", "Shubh Labh") is included. They are traditional on bahi-khata covers; add only if you want them.

## Run it
Static files only. Preview with `python3 -m http.server` (or any static server) and open `http://localhost:8000`. Deploy the folder as-is to GitHub Pages, Netlify, Cloudflare Pages or cPanel. `?static` on the URL turns off the scroll animation (useful for screenshots).

Keyboard: press **1 to 7** to turn to a folio. Fonts (Archivo, Hind Vadodara) are self-hosted in `assets/fonts` under the SIL Open Font License.
