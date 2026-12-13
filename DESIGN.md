---
name: Medical Intelligence Explore
description: A focused academic resource catalog for fictional educational practice.
colors:
  teal: "#09665e"
  teal-hover: "#084e49"
  navy: "#182f41"
  muted: "#536774"
  line: "#dce3e2"
  paper: "#f9faf9"
  surface: "#ffffff"
  mint: "#e5f0ec"
  focus: "#2b857b"
  available-bg: "#d8eade"
  available-text: "#20523d"
  planned-bg: "#f0eade"
  planned-text: "#755729"
typography:
  display:
    fontFamily: "'DM Sans Variable', sans-serif"
    fontSize: "clamp(28px, 3.2vw, 43px)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-.035em"
  headline:
    fontFamily: "'DM Sans Variable', sans-serif"
    fontSize: "clamp(27px, 2.7vw, 39px)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-.035em"
  title:
    fontFamily: "'DM Sans Variable', sans-serif"
    fontSize: "23px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-.025em"
  body:
    fontFamily: "'DM Sans Variable', sans-serif"
    lineHeight: 1.65
  label:
    fontFamily: "'DM Sans Variable', sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.25
rounded:
  badge: "4px"
  filter: "6px"
  button: "7px"
  field: "8px"
  panel: "12px"
  card: "14px"
  feature: "16px"
spacing:
  compact: "8px"
  control: "12px"
  content: "16px"
  section: "24px"
  panel: "30px"
components:
  button-primary:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.surface}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "12px 17px"
  button-primary-hover:
    backgroundColor: "{colors.teal-hover}"
    textColor: "{colors.surface}"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "#234b45"
    rounded: "{rounded.button}"
    padding: "12px 17px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.button}"
    padding: "12px 17px"
  search:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.navy}"
    rounded: "{rounded.field}"
    padding: "11px 13px"
    width: "300px"
  catalog-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "22px 23px 0"
  availability:
    backgroundColor: "{colors.available-bg}"
    textColor: "{colors.available-text}"
    rounded: "{rounded.badge}"
    padding: "4px 7px"
---

# Design System: Medical Intelligence Explore

## Overview

**Creative North Star: "The Academic Resource Catalog"**

The Academic Resource Catalog uses quiet paper surfaces, navy reading text and restrained teal actions. Mint panels connect discovery with practice and learning progress, while thin dividers and open space keep the interface calm.

Self-hosted DM Sans and consistent Lucide outline icons give headings, controls and metadata a shared voice. Status labels describe actual availability; the asymmetric brand tile provides identity without photographic or decorative raster assets.

**Key Characteristics:**

- Navy reading text with restrained teal actions.
- Flat white and mint surfaces with quiet dividers.
- Generous spacing, compact factual metadata and outline icons.

## Colors

The palette combines cool paper, navy and teal with soft mint practice surfaces.

### Primary

- **Teal** marks primary buttons, active navigation, progress and completion. The deeper hover tone belongs to primary actions.
- **Mint** connects the coach feature, learning summary and related educational surfaces.

### Secondary

- **Availability green** supports available badges; **planned ochre** identifies future concepts. These are factual status treatments, not alternate action colors.
- App icon tiles also use muted blue and warm beige to distinguish catalog identities.

### Neutral

- **Navy** carries headings and default text; **muted** carries descriptions and metadata.
- **Paper** is the page background; **surface** is the white header, cards and fields; **line** separates sections and cards.
- **Focus teal** provides a distinct keyboard outline.

**The Restrained Action Rule.** Use teal for primary actions, selected navigation and progress; keep reading text navy or muted.

## Typography

**Display Font:** DM Sans Variable (sans-serif fallback).
**Body Font:** DM Sans Variable (sans-serif fallback).

One self-hosted family supplies a compact, readable hierarchy. Headings use balanced wrapping, semibold weight and slightly tightened tracking. There is no separate display or mono face.

- **Display:** The large feature heading uses the frontmatter clamp; at the phone breakpoint its size is (34px).
- **Headline:** Page headings use the headline clamp.
- **Title:** Section headings use the title role; card headings use (19px), weight (600), line-height (1.4), tracking (-.02em).
- **Body:** Page introductions use (16px); feature descriptions (15px); catalog and answer copy (14px). Paragraph line-height is (1.65), except answer rows at (1.55). Reading copy commonly stops at (75ch); card descriptions at (36ch).
- **Label:** Buttons use the frontmatter label role. Factual metadata varies from (10px) to (13px); badges use (10px), weight (650), line-height (1.4). Keep labels in normal sentence case.

## Layout

The main content container is centered with a maximum width of (1440px), desktop padding (45px 4% 12px) and a minimum page width of (320px). The header is (96px) high on desktop. Spacing is a reused vocabulary, not a strict mathematical scale: compact gaps (8px), control gaps (10–12px), content gaps (16–24px) and larger section separations (32–45px).

The discovery feature uses a broad and narrow column (1.9fr / 1fr) with a (24px) gap; the narrow track has a (290px) minimum. Catalog cards use three equal columns with (22px) gaps. Detail pages pair flexible reading content with a (300px) sidebar and (55px) gap. Case workspaces stop at (860px).

At (1100px) and below, gutters reduce to (3%), cards tighten and the detail sidebar becomes (270px). At (760px) and below, gutters become (5%), the header wraps navigation onto its own row, and feature, catalog and detail columns become a single column. Search fills the width; filter controls wrap; answer submission becomes vertical. There is no intermediate two-column catalog breakpoint.

## Elevation & Depth

Depth comes from white, mint and pale neutral surfaces, with quiet single-pixel borders. There are no box shadows in the shipped stylesheet. Focus uses an outline rather than elevation.

**The Flat Surface Rule.** Use surface tone and thin dividers for separation; the shipped system has no box shadows.

## Shapes

Cards have gently curved corners, using the card and feature radii. Inputs and answer rows use the field radius; inset information panels use the panel radius. Badges and tags have compact corners. The brand tile alone uses asymmetric corners (12px 3px 12px 3px); avatars are circular. Outline icons retain consistent strokes, generally (1.5–1.7) on identity icons, with compact (15–21px) action and metadata icons.

## Components

### Buttons

Quiet, compact controls use the primary, outline and ghost variants. All share the button radius, minimum height (43px), a (10px) internal gap and the frontmatter padding. Outline buttons use a thin pale border; ghost buttons provide save actions. Icon buttons are (44px) wide with (10px) padding. Disabled buttons use opacity (.5) and a not-allowed cursor.

Primary hover deepens teal; outline hover adds a pale mint wash; ghost hover adds a pale wash and teal text. Background and text color transitions last (140ms). Keyboard focus uses a (3px) outline with (4px) offset. Reduced-motion preferences remove transitions.

### Chips

Availability badges pair explicit text with their green or ochre surface. Category filters use (9px 13px) padding and a minimum height of (38px); selected filters gain a mint background and semibold dark green text. Tags are passive compact labels, not actions.

### Cards / Containers

Catalog cards use white, a single-pixel line border, card radius and frontmatter padding. Their tags sit above a divided footer with the detail action. The mint feature uses (30px 36px) padding; the adjacent white progress panel uses (26px). Mobile and intermediate breakpoints tighten these values. Containers remain flat.

### Inputs / Fields

Search is a white bordered field with field radius, frontmatter padding and an outline search icon. The nested search input is (13px), navy, borderless and transparent. Focus within adds a (2px) focus-teal outline with (2px) offset. Answer options are native radio labels with a thin border and field radius; selection adds a green border and pale mint fill. Feedback includes explicit text and icons alongside green or warm surfaces. Error messages use a pale warm red surface with dark red text.

### Navigation

Desktop navigation uses muted text, outline icons and a bottom border for the active route. Active text becomes teal and weight (650); focus uses the shared visible outline. On phones the links fill the second header row, and profile details hide while the avatar remains.

### Numbered case list and practice surfaces

Numbered rows have thin horizontal dividers, tabular numbers, specialty metadata and a trailing duration/action. Completion replaces the number with an outline check. Hover turns the title teal and underlines it. Mint scenario, progress and result panels connect the same practice experience across pages. Native progress bars are (6px) high with rounded teal fill.

## Do's and Don'ts

### Do:

- **Do** use mint panels to connect practice and learning progress.
- **Do** keep availability visible in text as well as color.
- **Do** preserve visible keyboard focus and reduced-motion behavior.
- **Do** use the shared button variants and Lucide outline icons.

### Don't:

- **Don't** turn planned applications into launch actions.
- **Don't** use real patient imagery or official affiliation marks.
- **Don't** add decorative kickers above headings; small labels must carry real state or category.


Source record: extracted from frontend/src/styles.css, frontend/src/App.tsx, frontend/src/pages.tsx, frontend/src/CaseSession.tsx and the shared Button implementation. The direction language comes from docs/DESIGN-CONTRACT.md. Values describe source rules, not measured computed styles. The sidecar's generated tonal ramps are preview metadata only; they are not shipping CSS tokens. No raster assets ship.
