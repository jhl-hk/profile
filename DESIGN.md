---
name: jhl.idv.hk
description: Warm editorial personal site and technical logbook with aviation and network-engineering instruments.
colors:
  paper-warm: "#f5f0e8"
  paper-raised: "rgba(255, 255, 255, 0.58)"
  paper-muted: "rgba(57, 48, 41, 0.05)"
  ink-charcoal: "#292724"
  ink-muted: "#655f58"
  ink-faint: "#6b645c"
  hairline-light: "rgba(48, 43, 38, 0.12)"
  amber-brass: "#b0700f"
  amber-deep: "#8a5300"
  moss-code: "#4f6b22"
  charcoal-night: "#191817"
  charcoal-raised: "rgba(255, 255, 255, 0.045)"
  charcoal-muted: "rgba(255, 255, 255, 0.035)"
  linen-light: "#eeeae4"
  stone-muted: "#aaa49c"
  stone-faint: "#979189"
  hairline-dark: "rgba(255, 255, 255, 0.1)"
  amber-glow: "#e0a449"
  amber-bright: "#f4c16f"
  sage-code: "#a9c47f"
  panel-chassis: "#1c1b19"
  panel-ink: "#f3eee5"
  panel-amber: "#f2b33d"
  panel-muted: "#aba59b"
  led-green: "#6fd08c"
typography:
  display:
    fontFamily: "Source Serif 4, Iowan Old Style, Yu Mincho, Noto Serif JP, Noto Serif SC, Georgia, serif"
    fontSize: "clamp(2.4rem, 6.5vw, 4.75rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Source Serif 4, Iowan Old Style, Yu Mincho, Noto Serif JP, Noto Serif SC, Georgia, serif"
    fontSize: "clamp(1.9rem, 3.6vw, 2.9rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Source Serif 4, Iowan Old Style, Yu Mincho, Noto Serif JP, Noto Serif SC, Georgia, serif"
    fontSize: "clamp(1.4rem, 2.6vw, 1.9rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Source Serif 4, Iowan Old Style, Yu Mincho, Noto Serif JP, Noto Serif SC, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  prose:
    fontFamily: "Source Serif 4, Iowan Old Style, Yu Mincho, Noto Serif JP, Noto Serif SC, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Source Serif 4, Iowan Old Style, Yu Mincho, Noto Serif JP, Noto Serif SC, Georgia, serif"
    fontSize: "0.85rem"
    fontWeight: 600
    lineHeight: 1.4
  code:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.84rem"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  small: "0.55rem"
  medium: "1rem"
  pill: "999px"
spacing:
  page-width: "1080px"
  reading-width: "720px"
  section: "clamp(5rem, 12vw, 9rem)"
  row: "clamp(2rem, 4.5vw, 3rem)"
components:
  action-primary:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.ink-charcoal}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.15rem"
    height: "2.75rem"
  action-link:
    textColor: "{colors.amber-deep}"
    typography: "{typography.label}"
    height: "2.75rem"
  pill-nav:
    backgroundColor: "{colors.paper-raised}"
    rounded: "{rounded.pill}"
    padding: "0.25rem"
  surface-card:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.medium}"
    padding: "1.25rem"
  chip:
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.pill}"
    padding: "0.15rem 0.6rem"
  board-surface:
    backgroundColor: "{colors.panel-chassis}"
    textColor: "{colors.panel-ink}"
    rounded: "{rounded.medium}"
    padding: "0.7rem 1rem 0.8rem"
  code-window:
    backgroundColor: "{colors.paper-raised}"
    rounded: "{rounded.medium}"
    padding: "1rem 1.1rem 1.1rem"
---

# Design System: jhl.idv.hk

## Overview

**Creative North Star: "The Aviator's Paper Logbook"**

`jhl.idv.hk` pairs the quiet permanence of warm printed stationery with the precision of physical flight and rack instruments. Reading surfaces stay calm, generous, and typographically disciplined in a single serif family, while dark anodized hardware panels (`ServerRack`, `FlightStrip`, split-flap status badges) appear as physical objects embedded on the page—consistent across both light paper and dark charcoal themes.

The system favors restraint over ornament: hairline rules divide sections, ink hierarchy replaces boxes wherever lists suffice, and motion is reserved for authored domain moments (the great-circle route, split-flap settles, live rack port lamps, and scroll-tracked flight-plan waypoints).

**Key Characteristics:**
- Warm stationery paper in light mode and deep charcoal in dark mode, unified by a single brass-amber accent.
- One serif typeface (`Source Serif 4`) for both interface chrome and long-form prose; `JetBrains Mono` strictly for code.
- Physical dark instrument panels (`.board-surface`) that remain dark in both light and dark themes.
- Hairline-divided editorial lists rather than repetitive card grids, with generous vertical section breathing room.
- Tactile, WCAG-accessible controls with `≥44px` mobile hit areas and component-scoped reduced-motion handling.

## Colors

The palette is built on warm neutral grounds with one brass-amber accent and a dedicated dark hardware palette for physical instrument panels.

### Primary
- **Brass Amber** (`#b0700f` light / `#e0a449` dark): Accent borders, map route tracks, active waypoint diamonds, carets, and focus indicators (`--accent`, `--focus`).
- **Deep Amber Ink** (`#8a5300` light / `#f4c16f` dark): Interactive links, flight codes, active labels, and inline call-to-action text (`--accent-strong`), tuned to clear WCAG AA contrast on both light paper and dark charcoal.

### Neutral
- **Warm Paper / Charcoal Night** (`#f5f0e8` light / `#191817` dark): Primary page canvas (`--surface`).
- **Translucent Raised Surface** (`rgba(255, 255, 255, 0.58)` light / `rgba(255, 255, 255, 0.045)` dark): Cards, navigation pills, inputs, and code window frames (`--surface-raised`).
- **Muted Wash** (`rgba(57, 48, 41, 0.05)` light / `rgba(255, 255, 255, 0.035)` dark): Active nav pill, inline code chips, and code window headers (`--surface-muted`).
- **Charcoal Ink / Soft Linen** (`#292724` light / `#eeeae4` dark): Primary headings and body copy (`--text`).
- **Muted Ink / Warm Stone** (`#655f58` light / `#aaa49c` dark): Secondary descriptions, metadata, and inactive navigation items (`--text-muted`).
- **Faint Ink / Soft Pewter** (`#6b645c` light / `#979189` dark): Tertiary metadata, URL schemes, topics, and telemetry readouts (`--text-faint`), calibrated to maintain `≥4.5:1` contrast.
- **Hairline Border** (`rgba(48, 43, 38, 0.12)` light / `rgba(255, 255, 255, 0.1)` dark): Section rules, list separators, and container strokes (`--border`).

### Hardware Panel Tokens (`.board-surface`)
- **Panel Chassis** (`#1c1b19`): Dark physical background shared across light and dark themes for the server rack, flight strip, and split-flap status boards.
- **Panel Ink** (`#f3eee5`) & **Panel Muted** (`#aba59b`): High-contrast text and host/tag metadata on dark panels.
- **Panel Amber** (`#f2b33d`) & **Link LED Green** (`#6fd08c`): Power/status indicators and 404 split-flap highlights.

### Named Rules
- **The One-Accent Rule.** Brass amber is the sole chromatic accent on page surfaces; green (`#6fd08c`) appears exclusively on hardware status LEDs and syntax strings (`--code-string`).
- **The Physical-Panel Rule.** `.board-surface` panels stay dark (`#1c1b19`) in both light and dark themes because they represent physical hardware mounted on the page.

## Typography

**Display & Body Font:** Self-hosted `Source Serif 4` variable (`200–900`, normal + italic) with `"Iowan Old Style", "Yu Mincho", "Noto Serif JP", "Noto Serif SC", Georgia, serif` fallbacks (`"Songti SC"` prioritized under `:lang(zh)`).
**Code Font:** Self-hosted `JetBrains Mono` (`400`, `700`) with `ui-monospace, "SF Mono", Menlo, monospace`.

**Character:** Using one warm editorial serif across both UI navigation and long-form reading eliminates font-switching clutter and gives technical writing the poise of a printed journal, while keeping monospace strictly functional for code.

### Hierarchy
- **Display (`h1`)** (weight `500`, `clamp(2.4rem, 6.5vw, 4.75rem)`, line-height `1.1`, tracking `-0.02em`, `text-wrap: balance`): Hero name and subpage titles; CJK locales reset tracking to `0` and use `text-wrap: pretty`.
- **Section Headline (`--h2-section`)** (weight `500`, `clamp(1.9rem, 3.6vw, 2.9rem)`, line-height `1.1`): Top-ruled section headers across every view.
- **Card / Row Title (`--h3-card`)** (weight `500`, `clamp(1.4rem, 2.6vw, 1.9rem)`, line-height `1.2`): Post rows, project headings, timeline roles, and article navigation cards.
- **Lead Copy (`--text-lead`)** (weight `400`, `clamp(1.2rem, 2.2vw, 1.5rem)`, line-height `1.35–1.5`): Hero tagline, page intro descriptions, and biography text.
- **Body & Prose** (weight `400`, `1.0625rem` / `1.125rem` in `.prose`, line-height `1.7` / `1.75`, CJK prose `1.9`): Articles use `oldstyle-nums proportional-nums` and `hyphens: auto` in English; tables and metadata switch to `lining-nums tabular-nums`.
- **Label (`--text-label`)** (weight `600`, `0.85rem`, line-height `1.4`): Rail headings, form labels, metadata keys; functional instrument labels never drop below `0.7rem` (`11.2px`).

### Named Rules
- **The One-Serif Rule.** Interface chrome and reading copy share `Source Serif 4`. Never introduce a sans-serif UI font, and reserve `JetBrains Mono` strictly for code, terminal output, and network registry tags.

## Layout

- **Page Shell (`.page-shell`)**: Centered container `min(calc(100% - 3rem), 1080px)` on desktop (`1320px` on articles to accommodate the left TOC rail), tightening to `calc(100% - 2rem)` below `720px`.
- **Reading Column (`.reading-column`)**: Constrained to `720px` (`~65–72ch`) for comfortable long-form reading. Articles with 2+ headings use a balanced 3-track desktop grid (`12rem minmax(0, 720px) 12rem`) so the prose stays optically centered while the sticky flight-plan TOC occupies the left rail; below `1180px`, the TOC collapses into a static bordered card above the prose.
- **Vertical Rhythm**: Generous section spacing (`--space-section: clamp(5rem, 12vw, 9rem)`) paired with tight intra-group spacing and hairline-divided rows (`--space-row: clamp(2rem, 4.5vw, 3rem)`).
- **Responsive Breakpoints**:
  - `1180px`: Article TOC shifts from sticky left rail to inline bordered card with `44px` tap rows.
  - `880px`: Header collapses from 3-column centered pill nav to 2-row layout (`site-name` + controls on row 1, scrollable pill nav on row 2).
  - `720px`: Multi-column grids stack to single column; `HeroRoute` moves into flow cleanly above the hero headline; touch targets expand to `≥44px`.
  - `520px` / `420px`: Compact header padding while keeping `2.75rem` (`44px`) minimum touch targets on nav links.

## Elevation & Depth

Surfaces are primarily flat and separated by translucent tonal washes and `1px` hairlines (`--border`) rather than heavy drop shadows. Depth is conveyed through subtle elevation tinting (`--surface-raised`) and a single ambient whisper shadow on surfaced panels.

### Shadow Vocabulary
- **Whisper Shadow** (`--shadow-whisper`: `0 1rem 3rem rgba(48, 43, 38, 0.06)` light / `0 1rem 3rem rgba(0, 0, 0, 0.14)` dark): Soft ambient grounding on `.surface` cards, `.board-surface` panels, and the language dropdown.
- **Hardware Recessed Depth** (`inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 1px 2px rgba(0, 0, 0, 0.5)`): Tactile bevel on `ServerRack` faceplates and recessed RJ45 jack bays.
- **Active Waypoint Halo** (`0 0 0 3px color-mix(in srgb, var(--accent) 24%, transparent)`): Calm focus halo on the active TOC waypoint and current timeline roles.

### Named Rules
- **The Whisper-Depth Rule.** Never stack heavy drop shadows or colored halos on page cards; use `1px` hairline border shifts toward `--accent` on hover instead.

## Shapes

- **Small Radius (`0.55rem`)**: Inputs, dropdown items, copy buttons, inline icons, and skip link.
- **Medium Radius (`1rem`)**: `.surface` cards, `.code-window` frames, `.board-surface` hardware panels, and prose images.
- **Full Pill (`999px`)**: Primary navigation container and links, hero primary CTA, filter buttons, static `.chip` tags, and theme/language triggers.
- **Domain Geometry**: Rotated `8×8px` diamonds (`45deg`) mark waypoints along vertical hairline routes in both `ProfileTimeline` and `BlogPost` TOC.

## Components

### Actions & Buttons
- **Primary Pill Action (`.action-link.action-primary`)**: Full pill (`999px`), `2.75rem` height, `0 1.15rem` horizontal padding, `--surface-raised` background, `1px solid var(--border)` stroke, `--text` ink; hover shifts border toward `--accent`, text to `--accent-strong`, and nudges the trailing arrow `2px`; active scales to `0.97`.
- **Action Link (`.action-link`)**: Accent inline-flex link (`--accent-strong`, `0.9rem`, weight `600`, `2.75rem` min-height) with directional arrow nudge on hover (`+2px` trailing, `-2px` leading).
- **Copy Buttons (`.code-copy`, `.field-copy`)**: Hairline-bordered controls (`2.25rem` desktop, `2.75rem` mobile/coarse), transitioning border and text to `--accent` / `--accent-strong` with `aria-live="polite"` feedback when `[data-copied]`.

### Navigation
- **Header Pill Nav (`.pill-nav`)**: Centered hairline pill housing `44px`-tall nav links; active route takes `--surface-muted` fill and `--text` ink.
- **Trace Breadcrumb (`TraceBreadcrumb`)**: `$ traceroute` hop sequence (`1 jhl.idv.hk → 2 <section>`) serving as the sole section kicker above subpage `<h1>` titles.
- **Theme & Language Switchers**: Circular `44×44px` theme button with animated sun/moon swap, paired with an accessible keyboard-navigable language menu when multiple locales are active.

### Chips & Tags
- **Static Chip (`.chip`)**: Non-interactive pill (`0.15rem 0.6rem`, `1px solid var(--border)`, `0.78rem`, `--text-muted`) used for skills and project highlights; carries no hover state.
- **Topic Filter Buttons (`TopicList`)**: `44px`-tall interactive pills using `aria-pressed` state (`--surface-muted` + `--text` when pressed).

### Cards & Lists
- **Hairline Editorial Rows (`PostRow`, `ProjectRow`, `ProfileTimeline`)**: Full-width rows separated by `1px solid var(--border)` top rules rather than boxed cards, preserving scanability and breathing room.
- **Surface Card (`.surface.card-link`)**: Used sparingly for friend links, post prev/next navigation, the site info box, and the home contact block; `1rem` radius, subtle hover border accent, `scale(0.99)` press feedback.

### Signature Domain Components
- **Hero Route (`HeroRoute`)**: Natural Earth 50m coastline SVG with dashed great-circle track (`ZSHC → ZSPD → RJTT`) and looping plane animation (`180ms` waypoint reveal, `750ms` flight start); static under `prefers-reduced-motion`.
- **Server Rack (`ServerRack`)**: Dark `.board-surface` 19-inch rack chassis with numbered mounting rails, rack-ear screws, one 2U clickable faceplate per featured project, recessed 8-port RJ45 jack blocks with viewport-gated blinking link lamps, and a 1U bottom vent panel.
- **Flight Strip (`FlightStrip`) & Status Boards**: Dark split-flap tile rows (`Flaps`) displaying flight code (`JHMMDD`), NOTAM date, reading duration, locale, project status, or 404 code.
- **Code Window (`CodeWindow` & Shiki transformer)**: Framed `.code-window` header strip with lowercase language label, progressive copy button, and WCAG-AA dual themes (`github-light-high-contrast` / `github-dark-default`).

## Do's and Don'ts

### Do:
- **Do** keep `Source Serif 4` as the sole UI and reading typeface, reserving `JetBrains Mono` strictly for code, terminal snippets, and network registry tags.
- **Do** handle `prefers-reduced-motion: reduce` at the component/animation level rather than with a universal `0.01ms !important` rule.

### Don't:
- **Don't** place redundant `.eyebrow` kickers above headings that already sit beneath `TraceBreadcrumb` or stand clearly on their own.
- **Don't** wrap every list item in a boxed card when a hairline-divided editorial row communicates the hierarchy more cleanly.
- **Don't** hotlink third-party images into chrome like the footer; commit local optimized assets under `src/assets/`.
