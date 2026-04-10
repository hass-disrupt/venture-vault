---
title: Design Tokens Template
status: template
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: Design
tags: [template, design-tokens, system]
---

# Design Tokens

Document all design tokens that define your visual identity. These tokens flow from design to Tailwind config to component themes.

> Copy this template to 05-Design/Design-System/tokens.md and customize for your brand.

## Color Tokens

### Semantic Colors

Use semantic names that describe purpose, not appearance:

| Token | Value | RGB/HSL | Usage | Figma |
|-------|-------|---------|-------|-------|
| `color-primary` | #1E40AF | hsl(213, 97%, 39%) | Buttons, active states, links | Primary/Blue |
| `color-primary-light` | #3B82F6 | hsl(217, 95%, 61%) | Hover states, secondary areas | Primary-Light/Blue |
| `color-primary-dark` | #1E3A8A | hsl(213, 97%, 28%) | Dark mode primary | Primary-Dark/Blue |
| `color-success` | #10B981 | hsl(161, 84%, 45%) | Success messages, confirmations | Success/Green |
| `color-warning` | #F59E0B | hsl(43, 97%, 53%) | Warnings, pending states | Warning/Amber |
| `color-error` | #EF4444 | hsl(0, 100%, 59%) | Errors, validation failures | Error/Red |
| `color-info` | #0EA5E9 | hsl(200, 98%, 49%) | Info messages, neutral CTAs | Info/Cyan |

### Neutral Colors (Grayscale)

| Token | Value | Usage |
|-------|-------|-------|
| `color-white` | #FFFFFF | Backgrounds, text on dark |
| `color-gray-50` | #F9FAFB | Light backgrounds, disabled states |
| `color-gray-100` | #F3F4F6 | Secondary backgrounds |
| `color-gray-200` | #E5E7EB | Borders, dividers |
| `color-gray-400` | #9CA3AF | Disabled text, secondary labels |
| `color-gray-600` | #4B5563 | Body text, secondary content |
| `color-gray-700` | #374151 | Primary text, headings |
| `color-gray-900` | #111827 | Dark text, highest contrast |

### Dark Mode Colors

Mirror semantic colors for dark mode:

| Light | Dark |
|-------|------|
| `color-primary` (#1E40AF) | `color-primary-dark` (#1E3A8A) |
| `color-bg-primary` (white) | `color-bg-dark` (#1F2937) |
| `color-text-primary` (#111827) | `color-text-light` (#F3F4F6) |

## Typography Tokens

### Font Families

```css
--font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
--font-mono: "Fira Code", "Source Code Pro", monospace;
--font-serif: "Georgia", "Times New Roman", serif;
```

### Font Sizes

| Token | Size (px) | Size (rem) | Usage | Line Height |
|-------|-----------|-----------|-------|-------------|
| `text-xs` | 12 | 0.75 | Labels, captions | 1.2 |
| `text-sm` | 14 | 0.875 | Secondary text, help text | 1.3 |
| `text-base` | 16 | 1 | Body text, default | 1.5 |
| `text-lg` | 18 | 1.125 | Large body, intro text | 1.6 |
| `text-xl` | 20 | 1.25 | Subheadings | 1.6 |
| `text-2xl` | 24 | 1.5 | Section headings | 1.4 |
| `text-3xl` | 30 | 1.875 | Page titles | 1.2 |
| `text-4xl` | 36 | 2.25 | Hero headings | 1.1 |

### Font Weights

| Token | Weight | Usage |
|-------|--------|-------|
| `font-thin` | 100 | Display, hero text |
| `font-light` | 300 | Secondary text |
| `font-normal` | 400 | Body text, default |
| `font-medium` | 500 | Labels, secondary buttons |
| `font-semibold` | 600 | Subheadings, emphasis |
| `font-bold` | 700 | Headings, primary buttons |

### Text Styles (Presets)

```css
/* Heading 1 */
--heading-1: {
  font-size: 2.25rem;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--color-gray-900);
};

/* Body Text */
--body: {
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  color: var(--color-gray-700);
};

/* Caption */
--caption: {
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.2;
  color: var(--color-gray-600);
};
```

## Spacing Tokens

Use a consistent spacing scale (8px base):

| Token | Value (px) | Value (rem) | Usage |
|-------|-----------|------------|-------|
| `space-0` | 0 | 0 | Reset |
| `space-1` | 4 | 0.25 | Micro spacing |
| `space-2` | 8 | 0.5 | Minimal spacing |
| `space-3` | 12 | 0.75 | Extra small gaps |
| `space-4` | 16 | 1 | Small gaps, padding |
| `space-6` | 24 | 1.5 | Medium spacing |
| `space-8` | 32 | 2 | Component padding |
| `space-12` | 48 | 3 | Large spacing |
| `space-16` | 64 | 4 | Extra large spacing |
| `space-24` | 96 | 6 | Hero sections, major dividers |

## Shadow Tokens

CSS drop shadows for depth:

```css
/* Elevation 1: Subtle, used on cards and floats */
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);

/* Elevation 2: Standard, modals and floating UI */
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 
             0 2px 4px -1px rgba(0, 0, 0, 0.06);

/* Elevation 3: High, important modals and overlays */
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
             0 4px 6px -2px rgba(0, 0, 0, 0.05);

/* Elevation 4: Very high, dropdown menus, popovers */
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
             0 10px 10px -5px rgba(0, 0, 0, 0.04);

/* Inset shadow, used for focus states */
--shadow-inset: inset 0 2px 4px 0 rgba(0, 0, 0, 0.05);
```

## Border Radius Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `rounded-none` | 0 | Square corners |
| `rounded-sm` | 2px | Tight radius |
| `rounded-md` | 4px | Button, input defaults |
| `rounded-lg` | 8px | Cards, modals |
| `rounded-xl` | 12px | Large components |
| `rounded-full` | 9999px | Circles, pills |

## Animation Tokens

### Duration

| Token | Value | Usage |
|-------|-------|-------|
| `duration-fast` | 150ms | Micro interactions (hover, focus) |
| `duration-base` | 300ms | Standard transitions |
| `duration-slow` | 500ms | Large movements, modals |
| `duration-slower` | 800ms | Hero animations, page transitions |

### Easing Functions

```css
/* Subtle, smooth transitions */
--easing-ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);

/* Quick entrance, gradual exit */
--easing-ease-out: cubic-bezier(0, 0, 0.2, 1);

/* Gradual entrance, quick exit */
--easing-ease-in: cubic-bezier(0.4, 0, 1, 1);

/* Linear, no easing */
--easing-linear: cubic-bezier(0, 0, 1, 1);

/* Spring effect */
--easing-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
```

### Spring Animations (Framer Motion / Motion.dev)

```typescript
export const springConfig = {
  bounce: { type: "spring", damping: 10, stiffness: 100, mass: 1 },
  smooth: { type: "spring", damping: 20, stiffness: 150, mass: 1 },
  quick: { type: "spring", damping: 25, stiffness: 200, mass: 0.8 },
};
```

## Breakpoints (Responsive Design)

| Token | Width | Device | Usage |
|-------|-------|--------|-------|
| `bp-mobile` | 320px | Mobile phones | Default mobile layout |
| `bp-sm` | 640px | Small tablets | Small device optimizations |
| `bp-md` | 768px | Tablets | Medium layout changes |
| `bp-lg` | 1024px | Laptops | Desktop layout |
| `bp-xl` | 1280px | Large screens | Wide desktop layout |
| `bp-2xl` | 1536px | Extra wide screens | Maximum width layouts |

## Z-Index Scale

```css
/* Modal backdrops, full-screen overlays */
--z-backdrop: 40;

/* Modals, key dialogs */
--z-modal: 50;

/* Dropdowns, tooltips */
--z-dropdown: 30;

/* Sticky headers, navigation */
--z-sticky: 20;

/* Floating buttons, notifications */
--z-float: 10;

/* Default content */
--z-default: 0;
```

## Figma Sync

These tokens are synced with Figma using [Tokens Studio](https://tokens.studio/):

1. **Export:** Figma → tokens.json
2. **Transform:** tokens.json → CSS, Tailwind, JavaScript
3. **Deploy:** CSS variables + Tailwind config

Sync command:
```bash
npm run tokens:sync
```

## Implementation

### CSS Variables

Add to your root stylesheet:

```css
:root {
  /* Colors */
  --color-primary: #1E40AF;
  --color-primary-light: #3B82F6;
  
  /* Typography */
  --font-sans: "Inter", sans-serif;
  --text-base: 1rem;
  
  /* Spacing */
  --space-4: 1rem;
  
  /* Shadows */
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  
  /* Animations */
  --duration-base: 300ms;
}
```

### Tailwind Config

```typescript
// tailwind.config.ts
export default {
  theme: {
    colors: {
      primary: 'hsl(var(--color-primary-h) var(--color-primary-s) var(--color-primary-l) / <alpha-value>)',
    },
    spacing: {
      4: 'var(--space-4)',
    },
    duration: {
      base: 'var(--duration-base)',
    },
  },
};
```

## Related Docs

- **Brand Guidelines:** 09-Brand/Guidelines.md
- **Component Specs:** 05-Design/Design-System/components.md
- **Page Layouts:** 05-Design/Design-System/page-layouts.md
- **Figma File:** [Link to Figma design system]

---

**Maintaining tokens?** Update this file when:
- New color added to palette
- Font family changes
- Spacing scale adjusts
- Animation preferences shift

Keep Figma and vault in sync. Tokens should be single source of truth for design decisions.

