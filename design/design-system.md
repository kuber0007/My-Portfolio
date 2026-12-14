---
name: "Developer Portfolio Design System"
description: "Clean, confident, light-theme editorial portfolio system for a fresher Software Developer targeting multinational tech companies."
---

## Overview

A crisp, high-contrast light-theme portfolio design system built for 15-second scannability by engineering recruiters and hiring managers at multinational companies. The aesthetic pairs generous `#FAFAF9` whitespace and `#F1F5F9` alternating bands with confident **Space Grotesk** headings and legible **Inter** body copy, anchored by `#2563EB` primary blue actions and `#0F172A` deep navy contrast for the hackathon achievement spotlight.

## Colors

The palette prioritizes effortless readability and restrained visual hierarchy: warm off-white `#FAFAF9` ground, cool slate `#F1F5F9` alternating section bands, `#0F172A` high-contrast headings, and `#475569` body text. Primary blue `#2563EB` is reserved for interactive calls to action and key emphasis, while `#F59E0B` gold is strictly reserved for the hackathon winner badge.

```yaml
colors:
  primary: "#2563EB"
  on-primary: "#FFFFFF"
  primary-hover: "#1D4ED8"
  on-primary-hover: "#FFFFFF"
  primary-tint: "#EFF6FF"
  on-primary-tint: "#1D4ED8"
  surface: "#FAFAF9"
  on-surface: "#0F172A"
  surface-alt: "#F1F5F9"
  on-surface-alt: "#0F172A"
  surface-card: "#FFFFFF"
  on-surface-card: "#0F172A"
  on-surface-muted: "#475569"
  outline: "#E2E8F0"
  navy: "#0F172A"
  on-navy: "#FFFFFF"
  on-navy-muted: "#CBD5E1"
  gold: "#F59E0B"
  on-gold: "#0F172A"
  status-open-bg: "#ECFDF5"
  status-open-text: "#15803D"
  status-open-border: "#BBF7D0"
```

## Typography

**Space Grotesk** (Bold, 700) delivers geometric confidence for hero, section, and card headings, paired with **Inter** (400, 500, 600) at a 1.6 line height for effortless scanning across paragraphs, skill chips, and project bullet points.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 60px
    fontWeight: 700
    lineHeight: 68px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  title-md:
    fontFamily: "Space Grotesk"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
```

## Layout & Spacing

Desktop content is centered inside a `1120px` max-width container with `24px` horizontal padding and generous `96px` vertical section spacing (`py-section`). Grids use `24px` and `32px` gaps so every section breathes and scans cleanly in 15 seconds.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  gutter-2xl: 48px
  section: 96px
```

## Elevation & Depth

Cards sit on `#FFFFFF` surfaces framed by crisp `1px` `#E2E8F0` borders and soft ambient shadows (`shadow-sm` resting, `shadow-md` on hover). Heavy drop shadows, glassmorphism, and decorative gradients are explicitly avoided.

## Shapes

Consistent `12px` rounded corners (`rounded-md` / `rounded`) unify project cards, fact cards, media frames, and primary buttons, with `rounded-full` reserved for status badges and skill chips.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactive controls and cards respond with subtle, crisp transitions (`150ms`–`200ms` ease-out) on hover—gentle border darkening, soft shadow lift, and button color shifts—without layout-shifting animations.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  card-hover:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Direct, confident, and jargon-free engineering copy written in first person. Action labels use clear verbs ("View Projects", "Download Resume", "Live Demo", "Let's work together"). No buzzwords, no skill percentage bars, and no filler.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
