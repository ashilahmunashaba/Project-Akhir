---
name: DEARLY
description: The Beauty of Little Things — kartu kecil, kenangan tetap.
colors:
  dispatch: "#c43b29"
  dispatch-deep: "#9e2e20"
  postal: "#2457a6"
  postal-deep: "#183d78"
  ink: "#10233b"
  ink-deep: "#08172a"
  ink-soft: "#4a576a"
  paper: "#f1e6d2"
  paper-bright: "#fbf4e7"
  paper-deep: "#e5d5b8"
  paper-pearl: "#fffdf7"
  line: "#b9a78d"
  line-strong: "#8a765d"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "5.25rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "3.9rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  feature:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.04em"
  section:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "2.2rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "1.65rem"
    fontWeight: 700
    lineHeight: 1.14
    letterSpacing: "-0.025em"
  subtitle:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  small:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.94rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "DM Mono, ui-monospace, monospace"
    fontSize: "0.94rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.06em"
rounded:
  none: "0px"
  sm: "2px"
  md: "4px"
  lg: "6px"
spacing:
  xs: "0.35rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.dispatch}"
    textColor: "{colors.paper-pearl}"
    rounded: "{rounded.sm}"
    padding: "0.85rem 1.35rem"
    size: "0.76rem"
    height: "50px"
  button-secondary:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.85rem 1.35rem"
    size: "0.76rem"
    height: "50px"
  input-field:
    backgroundColor: "{colors.paper-pearl}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.65rem 0.75rem"
    size: "0.94rem"
    height: "46px"
  nav-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-bright}"
    rounded: "{rounded.none}"
    padding: "0.75rem 0.9rem"
    size: "0.76rem"
    height: "44px"
  card-container:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1rem"
  filter-active:
    backgroundColor: "{colors.dispatch}"
    textColor: "{colors.paper-pearl}"
    rounded: "{rounded.none}"
    padding: "0.55rem 0.85rem"
    size: "0.76rem"
    height: "42px"
  rack-ticket:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1rem"
    size: "0.76rem"
    height: "72px"
  specimen-stamp:
    backgroundColor: "{colors.paper-deep}"
    textColor: "{colors.dispatch}"
    rounded: "{rounded.none}"
    padding: "1.1rem"
  envelope-action:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-pearl}"
    rounded: "{rounded.sm}"
    padding: "0.85rem 1.35rem"
    size: "0.76rem"
    height: "50px"
---

# Design System: DEARLY

## Overview

**Creative North Star: "The Airmail Dispatch Desk"**

DEARLY is a small dispatch counter, not a boutique stationery shelf. The page reads like a working postal desk: kraft paper under a registration grid, ink-navy counters, airmail edge stripes, carbon-copy slips, serial labels, and red rubber-stamp actions. The visual system makes the act of addressing and sending a card visible before any decoration does.

It is deliberately useful and tactile. Display type is compressed and immediate, body copy stays plain and warm, and mono labels behave like form metadata rather than atmosphere. The retired cream-and-gold framed stationery world is the confirmed anti-reference; nothing here asks to be mistaken for a luxury paper ad. On the recipient side, the interface recedes so the card and its envelope reveal remain the moment.

**Key Characteristics:**

- Kraft-paper field with a fine registration grid and a 6px airmail frame.
- Navy counter strips and bright paper slips with square corners and ink rules.
- Red used as a stamp: primary action, active filter, cancellation mark.
- Postal blue reserved for registration lines, secondary structure, and focus.
- Mono labels for serials, form heads, and metadata; humanist sans for prose.
- The home first viewport resolves into an eight-ticket moment rack, not a card grid.
- Two deliberate experiences: sender's dispatch desk, recipient's envelope reveal.

## Colors

The palette is a working print desk: warm paper, navy ink, red postmark, and blue registration ink.

### Primary
- **Dispatch Red** (`#c43b29`): Primary stamp actions, active filters, cancellation marks, and the airmail frame stripe. Its deep partner is `#9e2e20`.

### Secondary
- **Postal Blue** (`#2457a6`): Registration rules, inner card borders, focus rings, and secondary structural accents. Its deep partner is `#183d78`.

### Tertiary
- **Ink Navy** (`#10233b`): Counters, primary text, borders, and the footer field. `#08172a` is the scrolled/deep state.

### Neutral
- **Kraft Paper** (`#f1e6d2`): The page ground.
- **Bright Paper** (`#fbf4e7`): Slips, cards, and panels.
- **Deep Paper** (`#e5d5b8`): Specimen backing and inset stages.
- **Pearl White** (`#fffdf7`): Input fields and text on ink or red.
- **Ink Soft** (`#4a576a`): Secondary copy on light paper.
- **Registration Line** (`#b9a78d`): Hairline dividers; `#8a765d` is the stronger rule.

**The One Stamp Rule.** Dispatch red marks an action or active state. It never becomes a background wash or a decorative accent.

## Typography

**Display Font:** Bricolage Grotesque (with Arial Narrow fallback)
**Body Font:** Public Sans (with system-ui fallback)
**Label/Mono Font:** DM Mono (with ui-monospace fallback)

**Character:** Bricolage Grotesque is compressed, confident, and slightly industrial; Public Sans keeps the working copy unpretentious; DM Mono turns labels into serials and form metadata. The editor can also expose Bodoni Moda, Cormorant Garamond, Manrope, and Playfair Display as card-content choices, but those are artifact options, not interface voices.

### Hierarchy
- **Display** (700, `clamp(2.6rem, 6vw, 5.25rem)`, 1.04, -0.04em): Home headline only.
- **Headline** (700, `clamp(2.2rem, 4.6vw, 3.9rem)`, 1.04, -0.04em): Section and page titles.
- **Feature** (700, `2.6rem`, 1.06, -0.04em): Large editorial numerals and feature statements.
- **Section** (700, `2.2rem`, 1.08, -0.04em): Secondary section titles.
- **Title** (700, `clamp(1.2rem, 2vw, 1.65rem)`, 1.14, -0.025em): Card titles and panel headings.
- **Subtitle** (700, `1.2rem`, 1.2, -0.025em): Lead lines under page titles.
- **Body** (400, `1rem`, 1.65): Prose, form help, and descriptions; keep the measure near 65–75ch.
- **Small** (400, `0.94rem`, 1.6): Denser copy in cards, rows, and editor panels.
- **Label** (500, `0.94rem`, 1.4, 0.06em, uppercase): Form heads, serials, filters, navigation, and metadata.

**The Serial Label Rule.** Mono is for labels, measurements, and identifiers; sentences stay in Public Sans.

## Layout

The page is held inside a `1240px` container with `24px` gutters (`width: min(calc(100% - 48px), var(--container))`). A fixed 6px navy frame carries an airmail stripe along the top edge. The header is a sticky navy counter with a minimum 82px height and 44px-tall nav links.

The home first viewport pairs a tight copy column with a real 470px-wide dispatch form, plus a stamped specimen peeking from behind it. Section spacing follows a tight/grouped rhythm: `0.35rem` inside fields, `1rem` between form fields and cards, `1.5rem` for larger separations, and `2.5rem` between major groups. Headings carry more space above than below.

The home hero resolves into an eight-ticket moment rack with 1px ink gutters; four columns on wide screens, two at `980px`, one at `600px`. Catalog pages use a single-column postal list rather than an equal-card grid; each row is a `210px` specimen stage plus a fluid text/action column. At `1080px` the editorial grids narrow, at `900px` multi-column sections stack, and at `600px` controls become full-width and the specimen is hidden. Every interactive target stays at least 44px tall.

## Elevation & Depth

Depth is ambient and paper-like, never a hard offset block. Surfaces are mostly flat at rest, separated by ink rules and tonal paper changes; shadows appear when a slip or card lifts.

### Shadow Vocabulary
- **Counter lift** (`0 8px 18px -18px rgba(8, 23, 42, 0.9)`): Sticky header after scroll.
- **Form lift** (`0 24px 44px -26px rgba(8, 23, 42, 0.78), 0 10px 20px -16px rgba(196, 59, 41, 0.55)`): Home dispatch slip.
- **Specimen lift** (`0 18px 34px -22px rgba(36, 87, 166, 0.75)`): Stamped sample card.
- **Hover lift** (`0 14px 28px -18px rgba(8, 23, 42, 0.74)`): Catalog row on hover.
- **Modal lift** (`0 26px 48px -28px rgba(196, 59, 41, 0.68)`): Focused preview dialog.

**The Flat-At-Rest Rule.** Rules and paper tone carry structure; shadows only report lift, focus, or modal depth.

## Shapes

Corners are square. The system uses `0px` for surfaces and form controls, `2px` only for the small chamfer on primary buttons and the skip link, and `6px` as an outer bound that almost nothing reaches. The recurring silhouettes are the rectangular registration frame, the perforated ticket, the carbon-copy slip, and the circular cancellation stamp. A 7px inner registration border inside specimen cards is the signature inset.

## Components

### Buttons
- **Shape:** Square with a 2px chamfer and a 9px corner marker (`--radius-sm`).
- **Primary:** Dispatch red with pearl text, `0.85rem 1.35rem` padding, 50px min height; header and home submit use this stamp.
- **Secondary:** Bright paper with ink text and ink border; hover shifts to deep paper.
- **Focus:** 2px postal-blue outline with 3px offset.
- **Motion:** 2px lift on hover, 150ms ease-out, returning on active.

### Filter Chips
- **Style:** DM Mono uppercase, ink border, bright-paper ground, 42px min height.
- **State:** Active becomes dispatch red with pearl text; focus uses postal blue.

### Moment Rack
- **Style:** Eight 72px tickets on bright paper, separated by 1px ink gutters; serial in dispatch red, name in Bricolage, count in mono.
- **State:** Hover warms to deep paper; focus uses an inset postal-blue outline.

### Cards / Containers
- **Corner Style:** Square.
- **Background:** Bright paper over the kraft field, with fine grain and registration rules.
- **Shadow Strategy:** Flat at rest; soft hover lift per Elevation.
- **Border:** 1px ink; specimen inner rule is 1px postal blue.
- **Internal Padding:** 1rem for catalog rows and slips.

### Inputs / Fields
- **Style:** Pearl ground, 1px ink border, 46px min height, Public Sans body text, DM Mono label.
- **Focus:** Postal-blue 2px outline with 1px offset.
- **Placeholder:** Tinted ink (`#687586`), never light gray.
- **State:** Form help is mono at the 0.94rem label floor; the home form explicitly says names are not saved.

### Navigation
- **Style:** Sticky navy counter, mono uppercase links, bright-paper hover inversion.
- **Typography:** DM Mono 0.94rem, 0.06em tracking.
- **States:** Hover inverts to paper/ink; focus is postal blue; mobile toggle uses the same border and 44px target.

### Signature Component: Dispatch Slip
The home form is the product's first-screen argument. It carries a mono head (`Formulir kartu · No. 001` / `DEARLY POST`), address fields, a red submit stamp, and an honest note that the card is finished in the editor. The stamped specimen behind it is authored demonstration material, not a testimonial.

### Signature Component: Envelope Reveal
The recipient route keeps the self-contained `/card#c=<payload>` link and the procedural envelope opening. Its status text is Indonesian, the card image is generated in-browser, and the interface stays quiet until the reveal completes.

## Do's and Don'ts

### Do:
- **Do** keep the kraft ground `#f1e6d2` with its fine 32px registration grid and the 6px airmail top frame.
- **Do** reserve dispatch red for the action, the active state, and the postmark.
- **Do** use DM Mono only for serials, form heads, navigation, filters, and metadata.
- **Do** keep the eight-ticket moment rack under the hero; it is the product list, not decoration.
- **Do** keep every control at least 44px tall and every visible type size at or above `0.76rem`.
- **Do** use soft, offset, blurred shadows for lift and modal depth.
- **Do** treat all card content and specimen names as authored demonstration material.

### Don't:
- **Don't** return to the retired cream-and-gold framed stationery world or an interchangeable equal-card catalog grid.
- **Don't** invent accounts, backend storage, testimonials, pricing, or deployment claims in the interface.
- **Don't** use rounded pill controls, glass panels, gradient text, or emoji as icons.
- **Don't** let the editor's optional card fonts replace Bricolage Grotesque, Public Sans, and DM Mono as interface voices.
