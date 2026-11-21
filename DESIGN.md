---
name: Anderson Moura Engenharia Civil
description: Architectural drafting-sheet visual system pairing blueprint navy, warm bond paper, and Archivo variable typography for a direct civil engineering practice.
colors:
  blueprint-navy: "#173a5e"
  blueprint-navy-deep: "#0f2a45"
  blueprint-abyss: "#0b1f33"
  blueprint-tint: "#e8eef4"
  drafting-paper: "#f4f3ef"
  sheet-white: "#ffffff"
  sheet-vellum: "#fafaf8"
  slate-ink: "#15202b"
  graphite-body: "#2b3640"
  graphite-muted: "#59646e"
  rule-hairline: "#dcd9d2"
  rule-frame: "#c9c5bc"
  control-stroke: "#7a838c"
  inverse-ink: "#ffffff"
  inverse-body: "#dce5ee"
  inverse-muted: "#a6bad0"
  alert-terracotta: "#a1261b"
  draft-highlight-bg: "#fff4cc"
  draft-highlight-stroke: "#b88700"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 4vw, 3.4rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 3.2vw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.022em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0.05em"
rounded:
  none: "0px"
  xs: "2px"
  sm: "3px"
  full: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section-sm: "72px"
  section-lg: "104px"
components:
  button-primary:
    backgroundColor: "{colors.blueprint-navy}"
    textColor: "{colors.inverse-ink}"
    rounded: "{rounded.sm}"
    padding: "13.6px 22.4px"
  button-primary-hover:
    backgroundColor: "{colors.blueprint-navy-deep}"
    textColor: "{colors.inverse-ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.sm}"
    padding: "13.6px 22.4px"
  button-light:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.blueprint-navy-deep}"
    rounded: "{rounded.sm}"
    padding: "13.6px 22.4px"
  service-sheet:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.graphite-body}"
    rounded: "{rounded.none}"
    padding: "22px 24px"
  select-field:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
    height: "44px"
---

# Design System: Anderson Moura Engenharia Civil

## Overview

**Creative North Star: "The Technical Sheet"**

This visual system borrows the quiet authority of a Brazilian civil engineering drawing sheet (*prancha técnica*). Warm off-white drafting paper grounds the reading flow, crisp white sheets organize structured specifications, and deep blueprint navy anchors high-stakes entry and closing moments without feeling corporate or decorative.

Every structural cue earns its place from engineering documentation: hairline borders instead of soft drop-shadowed cards, circular axis markers (`A`–`E`) for guided intake options, tabular numerals throughout, and a formal title-block stamp (*carimbo*) anchoring the quote form. Because homeowners often arrive anxious about municipal regularization or structural cracks, the system pairs technical precision with calm, high-contrast legibility and plain-spoken hierarchy.

**Key Characteristics:**
- Warm bond-paper canvas paired with sharp-cornered white technical sheets and deep blueprint-navy bookends.
- Hairline structural grids and title-block stamps replacing generic rounded SaaS cards.
- Single variable grotesque family (`Archivo`) using condensed display stretch (`96%`) and tabular numerals to deliver engineering rigor with zero third-party font overhead.
- Accessible, high-contrast controls engineered for mobile WhatsApp-first conversion and 200% text scaling.

## Colors

A disciplined architectural palette built around one primary blueprint-navy family and warm drafting-paper neutrals, reserving warm terracotta exclusively for form validation errors and pale amber exclusively for pre-launch provisional placeholders.

### Primary
- **Blueprint Navy** (`#173a5e`): Primary action buttons, selected intake state borders, active axis badges, service highlight tag, and light-surface focus rings.
- **Blueprint Navy Deep** (`#0f2a45`): Hero and closing contact band surfaces, primary button hover state, and high-contrast ink on inverted white buttons.
- **Blueprint Abyss** (`#0b1f33`): Grounded site footer surface and dark scrim base (`rgb(11 31 51 / 86%)`) behind photographic overlays and disclaimers.
- **Blueprint Tint** (`#e8eef4`): Soft wash behind selected radio cards, active recommended-service results, mobile menu hover rows, and light-button hover state.

### Neutral
- **Drafting Paper** (`#f4f3ef`): Default page canvas; softer than pure white so bordered white technical sheets read distinctly without shadows.
- **Sheet White** (`#ffffff`): Crisp surface for the quote form, service sheet grid, portrait frame, facts strip, and sticky scrolled header.
- **Sheet Vellum** (`#fafaf8`): Subtle header strip inside the quote form (`.diag-head`).
- **Slate Ink** (`#15202b`): Primary headings, strong labels, outline button ink, and high-emphasis structural rules (`1px solid` on title-block tops).
- **Graphite Body** (`#2b3640`): Standard body copy across light surfaces (`11.10:1` on Drafting Paper).
- **Graphite Muted** (`#59646e`): Supporting descriptions, metadata labels, and technical sheet footers (`≥ 4.9:1` across all light surfaces).
- **Rule Hairline** (`#dcd9d2`) & **Rule Frame** (`#c9c5bc`): Interior dividers and outer sheet frames; decorative structural hairlines only.
- **Control Stroke** (`#7a838c`): Interactive input and selectable option borders (`3.85:1` on Sheet White, clearing WCAG SC 1.4.11).
- **Inverse Ink** (`#ffffff`), **Inverse Body** (`#dce5ee`), & **Inverse Muted** (`#a6bad0`): Dedicated text and focus-ring hierarchy on dark navy bands (`≥ 7.2:1` contrast).
- **Alert Terracotta** (`#a1261b`): Validation error copy and invalid field border only (`7.48:1` on Sheet White).
- **Draft Highlight** (`#fff4cc` fill / `#b88700` dashed outline): Temporary visual flag strictly for unconfirmed pre-launch credentials (such as provisional CREA-SP numbers).

### Named Rules
**The Two-Band Navy Rule.** Blueprint Navy Deep occupies only the hero entry and closing contact band; the middle body always stays on warm Drafting Paper so services, credentials, and FAQs read like clean printed sheets.

**The Control Stroke Rule.** Never reuse decorative hairline tokens (`#dcd9d2`, `#c9c5bc`) for interactive form borders; interactive fields and selectable options always use Control Stroke (`#7a838c`) or Blueprint Navy so boundaries stay above `3:1` contrast.

**The Inverse Focus Rule.** On dark navy surfaces and the transparent hero header, keyboard focus rings switch to pure Inverse Ink (`#ffffff`); inside white sheets nested on dark bands (such as the hero quote form), focus rings revert to Blueprint Navy (`#173a5e`).

## Typography

**Display Font:** Archivo (self-hosted variable WOFF2, fallback `system-ui, sans-serif`)
**Body Font:** Archivo (self-hosted variable WOFF2, fallback `system-ui, sans-serif`)
**Label Font:** Archivo (uppercase `600` weight with `+0.04em` to `+0.05em` tracking; tabular numerals enabled globally)

**Character:** One industrial grotesque family carries the entire system. Tightening horizontal stretch (`font-stretch: 96%`) and tracking (`-0.022em`) on headings gives titles the crisp authority of technical lettering while keeping body copy relaxed and approachable for homeowners.

### Hierarchy
- **Display** (`700`, `clamp(2.2rem, 4vw, 3.4rem)`, line-height `1.06`, stretch `96%`): Hero headline only; balanced line breaks.
- **Headline** (`700`, `clamp(1.8rem, 3.2vw, 2.6rem)`, line-height `1.1`, stretch `96%`): Major section titles (`#servicos`, `#sobre`, `#duvidas`, `#contato`).
- **Title** (`700`, `1.2rem`–`1.3rem`, line-height `1.2`): Quote form prompt and individual service sheet headings.
- **Body** (`400`, `1rem`–`1.1rem`, line-height `1.6`): Lead copy, service descriptions, biography, and FAQ answers; `text-wrap: pretty` prevents single-word orphans.
- **Label** (`600`, `0.75rem`–`0.82rem`, uppercase, tracking `+0.04em`–`+0.05em`): Section tags, form step legends, metadata keys, sheet footers, and title-block headers.

### Named Rules
**The 12px Functional Floor Rule.** No readable label, footer stamp, disclaimer, or axis badge may drop below `0.75rem` (`12px`).

**The Honest Type Token Rule.** Do not label a proportional sans-serif as monospace; technical uppercase labels use `--label-font` (`Archivo`) with `font-variant-numeric: tabular-nums`.

## Layout

Centered container capped at `1200px` (`--w`) with `32px` horizontal padding on desktop/tablet and `16px` on mobile (`≤ 40em`). Vertical section rhythm uses `104px` padding on desktop (`72px` on mobile), tightening adjacent light sections with `.block-tight` (`padding-top: 0`) so vertical spacing never doubles.

- **Hero Split:** Asymmetric two-column grid (`minmax(0, 1fr)` beside a `minmax(0, 560px)` quote sheet, `64px` gap), collapsing to a single stack at `≤ 62.5em`. On short desktop viewports (`max-height: 760px`), vertical spacing compacts so the four-service index remains visible.
- **Service Sheet Grid:** Four flush bordered columns (`repeat(4, minmax(0, 1fr))`) on desktop, `2×2` at `≤ 62.5em`, and single column at `≤ 40em`.
- **Fluid Text-Zoom Grids:** Media queries use `em` units (`62.5em` / `40em`), and dense metadata strips (`.facts`, `.carimbo`) use `repeat(auto-fit, minmax(min(100%, 9rem), 1fr))` with `minmax(0, 1fr)` tracks and Portuguese hyphenation so 200% text scaling reflows cleanly without horizontal clipping.
- **Fixed Header Clearance:** `html` sets `scroll-padding-top: 88px` and `[id]` targets set `scroll-margin-top: 88px` to keep anchored headings and focused elements clear of the `72px` fixed top bar.

## Elevation & Depth

Flat architectural layering by default. Depth is communicated primarily through surface contrast (Sheet White resting on Drafting Paper) and `1px` structural borders rather than ambient card shadows. Shadows appear only on genuinely floating layers: the hero quote sheet elevated over photography, the scrolled sticky header, the open mobile navigation menu, and the fixed mobile bottom CTA.

### Shadow Vocabulary
- **Hero Sheet Lift** (`box-shadow: 0 40px 80px -40px rgb(0 0 0 / 70%)`): Separates the white quote form cleanly from the dark photographic hero background.
- **Sticky Header Hairline Depth** (`box-shadow: 0 8px 24px -20px rgb(21 32 43 / 50%)`): Subtle separation once the fixed navbar transitions from transparent hero overlay to solid white.
- **Floating Action Lift** (`box-shadow: 0 14px 30px -12px rgb(0 0 0 / 50%)`): Lifts the fixed mobile quote bar above page content.

### Named Rules
**The Flat Sheet Rule.** Content grids, service sheets, portrait frames, and credential strips never carry drop shadows; they sit flush inside `1px` borders.

## Shapes

Rectilinear drafting geometry with deliberate micro-rounding only on interactive actions.

- **Sheets, Inputs, & Frames (`0px`):** Quote sheet, service grid, `<select>` field, radio cards, portrait frame, and facts strip use sharp `0px` corners like printed architectural plates.
- **Buttons & Floating Controls (`3px`):** Subtle softening on clickable actions (`.btn`, `.sticky`, `.nav-menu summary`) to distinguish interactive triggers from static document frames.
- **Axis Markers & Avatar (`50%`):** Full circles reserved exclusively for circular engineering axis badges (`A`–`E`) and Anderson's hero signature portrait.
- **Structural Borders:** `1px solid` frames (`--line-2`) with interior hairlines (`--line`), capped at bottom title-block dividers by a crisp `1px solid` Slate Ink rule (`--ink`).

## Components

Every interactive component prioritizes immediate legibility, `≥ 44×44px` tap comfort, and zero ambiguity about action or state.

### Buttons
- **Shape:** Crisp slight rounding (`3px` radius), minimum height `44px`.
- **Primary:** Blueprint Navy (`#173a5e`) fill, Inverse Ink (`#ffffff`) label, `0.85rem 1.4rem` padding, `650` weight, leading white WhatsApp mark.
- **Hover / Focus:** Primary deepens to Blueprint Navy Deep (`#0f2a45`); `3px` high-contrast focus ring with `3px` offset (`--navy` on light, `--ink-inverse` on dark).
- **Secondary / Inverse:** Outline button uses `1px solid` Slate Ink on transparent background (washing to Sheet White on hover); Light button on dark bands uses Sheet White fill with Blueprint Navy Deep ink (washing to Blueprint Tint on hover).

### Cards / Containers
- **Corner Style:** Sharp `0px` architectural corners.
- **Background:** Sheet White (`#ffffff`) grouped inside a single shared `1px solid` Rule Frame (`#c9c5bc`) grid with `1px` interior dividers.
- **Shadow Strategy:** Flat (`none`), following The Flat Sheet Rule.
- **Internal Padding:** `22px 24px` body inset beneath a `170px` full-bleed photographic header bearing a dark-scrim schematic icon; `9px 14px` title-block footer (`Folha 01`–`04`).

### Inputs / Fields
- **Style:** Sharp `0px` corners, Sheet White background, `1px solid` Control Stroke (`#7a838c`), minimum height `44px` on `<select>` and full-card clickable `<label>`s on radio options.
- **Selected & Focus:** Checked radio cards shift to Blueprint Tint (`#e8eef4`) with a Blueprint Navy border, `3px` bottom accent bar, and solid navy circular axis badge; keyboard focus draws a `3px solid` Blueprint Navy outline.
- **Error:** Invalid states mark fields `aria-invalid="true"`, switch border/message to Alert Terracotta (`#a1261b`), announce via `role="alert"`, and keep the submit trigger enabled so users are guided straight to the missing field.

### Navigation
- **Desktop (`> 62.5em`):** Fixed `72px` bar transitioning via `IntersectionObserver` from transparent-with-white-ink over the hero to translucent white (`97%`) with Slate Ink below it. Brand monogram mark (`40×40px` square with offset architectural shadow-lines), `44px`-tall inline links, and compact WhatsApp CTA.
- **Tablet & Mobile (`≤ 62.5em`):** Inline links collapse into a zero-JS native `<details>` `Menu` button (`≥ 44×44px`) opening a bordered Sheet White dropdown with `44px` rows; below `40em`, the header CTA moves inside the menu and a fixed bottom WhatsApp-quote bar (`.sticky`) appears whenever `#diag` is scrolled out of view.

### Signature Component: The Technical Stamp (Carimbo)
Anchored to the foot of the quote form beneath a `1px solid` Slate Ink rule (`--ink`), this three-cell drafting title block (`Documento` / `Responsável técnico` / `Folha`) grounds the interactive form as an official engineering document. Labels sit at `0.75rem` uppercase Graphite Muted above `0.82rem` semi-bold Slate Ink values, collapsing cleanly at `≤ 40em` and 200% text zoom.

## Do's and Don'ts

### Do:
- **Do** keep all functional labels, stamps, footers, and disclaimers at or above `0.75rem` (`12px`).
- **Do** use `Control Stroke` (`#7a838c`) or `Blueprint Navy` (`#173a5e`) for interactive input and option borders so UI boundaries exceed `3:1` contrast.
- **Do** switch `:focus-visible` rings to `#ffffff` on dark navy bands and revert to `#173a5e` on white sheets nested inside dark bands.
- **Do** reserve the subtle `32px` blueprint grid overlay strictly for the dark navy engineering hero and closing contact bands.
- **Do** suppress spatial hover transforms (`.svc:hover .art img { transform: none }`) and smooth-scroll under `prefers-reduced-motion: reduce` while keeping subtle color/border state feedback intact.

### Don't:
- **Don't** add soft rounded card shadows (`border-radius: 12px+`, heavy ambient shadows) to service grids or credential strips—keep technical sheets flat and sharp-cornered.
- **Don't** introduce raw un-tokenized hex colors for dark-band text; use `--ink-inverse`, `--text-inverse`, and `--muted-inverse`.
- **Don't** prefix section headings with decorative sequential chapter numbers (`01 / 02 / 03`) unless the numbering carries functional order like intake steps `1 ·` / `2 ·` or sheet indices `Folha 01–04`.
- **Don't** disable the primary quote submit button when fields are incomplete—validate on click/Enter, announce the error via `role="alert"`, and focus the missing field.
- **Don't** hide navigation links on mobile/tablet without keeping the `<details>` menu accessible, and never serve unscaled multi-hundred-kilobyte portraits into tiny avatar slots.
