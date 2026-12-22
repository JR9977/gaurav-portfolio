---
name: "Gaurav · Ledger"
description: "A backend developer's portfolio set as a Gujarati merchant's bahi-khata: madder-red cloth, a chalk-white ruled leaf, blue-black ink, and one ledger line that rules every measurement."
colors:
  cloth: "#7b1a1f"
  cloth-deep: "#571014"
  cloth-tab: "#962329"
  thread: "#ece6d6"
  leaf: "#e8ebe4"
  ink-rule: "rgb(38 66 118 / 0.2)"
  madder-ink: "#a3221b"
  madder-wash: "rgb(163 34 27 / 0.14)"
  ink: "#11172a"
  ink-secondary: "#3a4256"
typography:
  display:
    fontFamily: "Archivo, 'Hind Vadodara', system-ui, sans-serif"
    fontSize: "8rem"
    fontWeight: 800
    lineHeight: "120px"
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 68"
  headline:
    fontFamily: "Archivo, 'Hind Vadodara', system-ui, sans-serif"
    fontSize: "4rem"
    fontWeight: 800
    lineHeight: "60px"
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 68"
  title:
    fontFamily: "Archivo, 'Hind Vadodara', system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: "30px"
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 72"
  gujarati-name:
    fontFamily: "'Hind Vadodara', system-ui, sans-serif"
    fontSize: "4rem"
    fontWeight: 700
    lineHeight: "60px"
  body:
    fontFamily: "'Hind Vadodara', system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: "30px"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: "30px"
    letterSpacing: "0.1em"
  editorial-display:
    fontFamily: "'Newsreader', Georgia, serif"
    fontSize: "3.25rem"
    fontWeight: 500
    lineHeight: "1.06"
    letterSpacing: "-0.025em"
  editorial-body:
    fontFamily: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.03125rem"
    fontWeight: 400
    lineHeight: "1.65"
  editorial-mono:
    fontFamily: "'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: "1.55"
rounded:
  none: "0px"
spacing:
  ledger-line: "1.875rem"
  ledger-line-phone: "1.75rem"
  margin-gutter: "7.5rem"
  spine: "4.5rem"
  tabs: "4.5rem"
components:
  button-primary:
    backgroundColor: "{colors.madder-ink}"
    textColor: "{colors.leaf}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "#8d1b15"
  button-ghost:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.madder-ink}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "44px"
  index-tab:
    backgroundColor: "{colors.cloth-tab}"
    textColor: "{colors.thread}"
    rounded: "{rounded.none}"
    width: "44px"
  index-tab-current:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.madder-ink}"
  folio-link:
    textColor: "{colors.madder-ink}"
    width: "44px"
    typography: "{typography.title}"
  field-input:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "30px"
---

# Design System: Gaurav · Ledger

## Overview

**Creative North Star: "The Bahi-Khata"**

The page is a merchant's account book opened on a cloth cover. Work is posted as entries, projects are T-accounts (what was taken on, what was delivered), skills are a trial balance, and contact is opening an account. The metaphor earns its place because a backend developer's job is records, integrity and balance, and it comes from where Gaurav works: Surat's merchant culture, set in Gujarati beside English so a foreign reader is never locked out.

The system refuses three things. It is not the dark-mode developer template (black ground, neon accent, tech-chip grid). It is not the warm-cream, serif and terracotta default; the leaf is a cool chalk, the type is condensed gothic and sans, and the red is madder cloth and ink, not clay. And it is not a costume: the world is carried by structure (ruled columns, folio cross-references, T-accounts), never by paper texture or faked bevels.

**Key Characteristics:**
- One unit rules everything: the ledger line (30px, 28px on phones). Every block starts on a rule; display caps span whole lines.
- Two inks with jobs: madder red is the printed structure, blue-black is what was written.
- Cloth is the ground. The leaf never fills the viewport; woven red shows on both sides.
- Flat and square. Rules do the work of boxes; there are no rounded corners.
- Gujarati is first-class type, always with plain English next to it.

## Colors

A cloth-red ground, a cool chalk leaf, and two inks. Nothing else.

### Primary
- **Madder Ink** (#a3221b): The printed ink of the ledger. Display name, section titles, rules, column heads, folio numerals, and primary button fill. 6.2:1 on the leaf.

### Neutral
- **Bahi Cloth** (#7b1a1f): The ground behind the leaf, the spine and the phone bar. Always carried with the plain-weave tile.
- **Cloth Deep** (#571014): Reserved for the darkest cloth moments (shadow side of the cover); the phone tab strip.
- **Tab Cloth** (#962329): The thumb-index tabs, lighter than the ground so they read as separate cut cloth.
- **Cotton Thread** (#ece6d6): Stitching and any text on cloth. 8.4:1 on cloth.
- **Chalk Leaf** (#e8ebe4): The page. Cool, slightly green-grey, never cream.
- **Blue-Ink Rule** (rgb(38 66 118 / 0.2)): The ruled lines, one per ledger line.
- **Blue-Black Ink** (#11172a): Body and strong text. 14.8:1 on the leaf.
- **Ink Secondary** (#3a4256): Sub-lines, ledes, Gujarati glosses. 8.3:1.
- **Madder Wash** (rgb(163 34 27 / 0.14)): Highlight tint for a cross-referenced entry and focus fills.

### Named Rules
**The Two Inks Rule.** Red is what the form prints; blue-black is what was written in it. Red never carries a paragraph; ink never draws a rule.
**The Cloth Is the Ground Rule.** The woven red must be visible on both sides of the leaf at 1440px. A leaf that swallows the cloth turns the world into a frame.
**The No-Cream Rule.** The leaf stays cool. Any warming toward cream or paper-yellow collapses the page into the default it was built to avoid.

## Typography

**Display / Headline / Title:** Archivo (variable width axis), at 68-72% width, weight 800, uppercase. A condensed gothic like a printed ledger heading.
**Body / Gujarati:** Hind Vadodara, weights 400-700. One family covers both scripts, so Gujarati and Latin share colour, x-height and rhythm.
**Label:** Archivo at normal width, 700, 0.75rem, +0.1em tracking, uppercase.

### Hierarchy
- **Display** (800, 8rem, line 120px, 68% width): GAURAV only. 8rem makes the caps 0.7em ≈ 90px, exactly three ledger lines; on phones 5rem spans two. The baseline is set by offset so it sits on a rule.
- **Headline** (800, 4rem, line 60px): Section titles with a Gujarati gloss beside them.
- **Title** (800, 1.75rem, line 30px): Account headings and folio numerals.
- **Gujarati name** (700, 4rem, line 60px): ગૌરવ beside the display name, in ink.
- **Body** (400, 1.0625rem, line 30px, measure ≤62ch): All running text.
- **Label** (700, 0.75rem, +0.1em, uppercase): Column heads, balance rows, tags. Never below 12px.

### Named Rules
**The Line-Unit Rule.** Every line-height is a whole multiple of the ledger line. Mixed font sizes on one line are wrapped in their own blocks, because a fallback or second font silently grows the line box and shifts the rules.
**The Tabular Rule.** Dates, folios and years use tabular lining figures.

## Layout

A single leaf, 1080px maximum, centered, with a 72px stitched spine on its left and a 72px thumb-index on its right. Inside the leaf a 120px left gutter holds the double red margin rule and a large folio numeral for each page; content sits to the right of it.

- **Rhythm:** Everything is in ledger lines (--rl). Section gap is 3 lines; block gap is 1 line. The ruled lines are the leaf's background, so alignment is checkable: a script confirms every block top and the H1 baseline land on a rule at 11 widths, 320 to 1440px.
- **First viewport:** The opening page is `round(down, 100svh − 1 line, 1 line)` tall, with the action row as its last row at the fold.
- **Breakpoints:** 1100px (narrower spine and tabs), 820px (index becomes a bottom strip, leaf goes full-bleed with a cloth bar on top, margin numerals hide), 640px (tables narrow to three ruled columns; years fold into the particulars line).
- **Tables:** Real tables with ARIA roles kept; columns stay ruled on phones.

## Elevation & Depth

Flat. The only shadow is the leaf lying on the cloth: `0 14px 40px rgb(0 0 0 / 0.4)` plus a 1px hairline. Everything else is ruled lines.

### Shadow Vocabulary
- **Leaf on cloth** (`0 0 0 1px rgb(0 0 0 / 0.3), 0 14px 40px rgb(0 0 0 / 0.4)`): The leaf only.
- **Rules as inset shadows** (`inset 0 -1px 0 var(--madder-ink)`): Borders that must not change layout height are drawn as inset shadows. A double rule is three stacked insets.

### Named Rules
**The No-Height Rule.** A rule, underline or border that sits inside the flow is drawn with an inset shadow or a background, never a `border` that adds pixels and pushes the next block off its line.

## Shapes

Square. Radius is 0 everywhere: leaf, tabs, buttons, and inputs. Structure is rules (1px soft, 1px, 2px, and the 3px double for totals).

## Components

### Buttons
Square, madder fill, chalk text, Archivo 75% width uppercase at 1.375rem, 44px tall (laid out in two ledger lines so rows keep their rhythm). Hover darkens to #8d1b15 and the arrow moves 4px; press scales to 0.96. Ghost variant is a 2px madder inset outline with the same height.

### Index tabs (navigation)
Cut cloth tabs on the leaf's right edge, vertical Archivo labels, a dashed thread outline as stitching. The current section's tab turns chalk and merges with the leaf. Hover nudges 4px; focus is a solid 2px thread ring. On phones they become a bottom strip of five equal tabs.

### Folio links
A madder numeral with a baseline-anchored underline in a 44px target. Hovering or focusing one highlights the entry it points to; pressing 1 to 7 anywhere turns to that folio.

### Ledger tables
Madder 2px top rule, 1px under the header, vertical hairlines between columns. A `do.` ditto marks repeated dates. Totals sit on a double rule.

### T-account (signature)
Two columns split by a 2px vertical rule. Left, "Taken on / ઉધાર"; right, "Delivered / જમા". A balance row beneath names the stack and closes with a double rule. Optional numbered architecture figure below: boxes, dashed links, madder numerals tied by leader lines to a legend.

### Entry form
Each field is a ruled line with a madder label. Radios are square with a filled centre. Errors appear inline in madder and focus moves to the first invalid field.

## Do's and Don'ts

### Do:
- **Do** keep every block on a ledger line: `--rl` is 1.875rem (30px), 1.75rem (28px) at ≤820px.
- **Do** draw in-flow rules with inset box-shadows or backgrounds.
- **Do** pair Gujarati with plain English in the same row.
- **Do** keep red for printed structure and blue-black for written content.
- **Do** keep the leaf at 1080px or less so cloth shows on both sides at 1440px.
- **Do** keep motion to one grammar: a row is "posted" once (rule draws, text fades in), and reduced-motion shows everything immediately.

### Don't:
- **Don't** use cream, paper-yellow, terracotta, a serif display face, pink, blue gradients, or a dark mode.
- **Don't** add paper texture, bevels, embossing or drop-shadowed cards. The world is structure, not skin.
- **Don't** use `border` for an in-flow rule or let a mixed-font inline element grow a line.
- **Don't** put an eyebrow or kicker above a heading, or number sections where order carries no information. Folio numbers are cross-references and stay.
- **Don't** invent employers, metrics, testimonials or project outcomes.
- **Don't** round corners.

## Editorial Mode (`CONFIG.theme = 'portfolio'`)

In addition to the default Gujarati Bahi-Khata ledger theme (`?theme=ledger`), a single config switch in `js/main.js` renders an unboxed architectural engineering monograph (`#ffffff` ground, `#111316` carbon ink, `#0c5449` Oxford Pine links/focus rings) set in **Newsreader** (display headings), **IBM Plex Sans** (body and UI controls), and **IBM Plex Mono** (tabular durations, dates, and technical specifications).

## Mobile Orbit (phones, `max-width: 640px`)

Phones get a separate navigation model; tablet, laptop and desktop are untouched. It lives in `css/orbit.css` and `js/orbit.js`, is loaded with `media="screen and (max-width: 640px), print"`, and every rule is scoped to `html[data-orbit]`, which `orbit.js` sets only while it is mounted on a phone-width viewport. It removes itself completely when the viewport grows past 640px.

- **Home:** the drafting-mat dark ground (`--cloth`), the name set in Newsreader at the centre, and five floating nodes (About, Career, Projects, Stack, Contact) on a dashed elliptical orbit. A small vermilion satellite travels the orbit. Quick links (CV, Email, LinkedIn) sit at the bottom. Nothing else is shown.
- **Open / close:** tapping a node plays that node's own gesture (About: sonar ping; Career: entries posted one by one; Projects: a request travelling the pipeline; Stack: layers fan apart; Contact: the envelope opens), then the pane is revealed with a circular clip-path growing from the node. The back control reverses it. The browser Back button also returns to the map (a history entry is pushed per pane).
- **Panes:** the existing deck panes are reused (orbit.js clicks the hidden `.index` links), restyled for air: paper ground without the grid, Newsreader titles, hairline rules instead of boxes, pill controls, 44px minimum targets.
- **Rules:** keep orbit rules inside `html[data-orbit]`; never edit the desktop rules for a mobile change. Motion respects `prefers-reduced-motion` and `?static`.
