---
title: Design Tokens
status: draft
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CPO
tags: [tokens, colors, typography, spacing, animation, design-system]
---

# Design Tokens

All visual values used across the product. These tokens are the bridge between brand guidelines and code. Every value here maps directly to a CSS custom property in `globals.css` and a Tailwind utility class.

## Colors

All colors use HSL format for shadcn/ui compatibility: `H S% L%`

### Semantic Colors

| Token | Light Mode (HSL) | Dark Mode (HSL) | Tailwind Class | Usage |
|-------|-----------------|-----------------|----------------|-------|
| `--background` | <!-- HSL value --> | <!-- HSL value --> | `bg-background` | Page backgrounds |
| `--foreground` | <!-- HSL value --> | <!-- HSL value --> | `text-foreground` | Primary text |
| `--primary` | <!-- HSL value --> | <!-- HSL value --> | `bg-primary`, `text-primary` | Brand primary actions, CTAs |
| `--primary-foreground` | <!-- HSL value --> | <!-- HSL value --> | `text-primary-foreground` | Text on primary backgrounds |
| `--secondary` | <!-- HSL value --> | <!-- HSL value --> | `bg-secondary` | Secondary actions, subtle backgrounds |
| `--secondary-foreground` | <!-- HSL value --> | <!-- HSL value --> | `text-secondary-foreground` | Text on secondary backgrounds |
| `--accent` | <!-- HSL value --> | <!-- HSL value --> | `bg-accent` | Accent elements, highlights |
| `--accent-foreground` | <!-- HSL value --> | <!-- HSL value --> | `text-accent-foreground` | Text on accent backgrounds |
| `--muted` | <!-- HSL value --> | <!-- HSL value --> | `bg-muted` | Disabled, placeholder backgrounds |
| `--muted-foreground` | <!-- HSL value --> | <!-- HSL value --> | `text-muted-foreground` | Disabled, placeholder text |
| `--destructive` | <!-- HSL value --> | <!-- HSL value --> | `bg-destructive` | Error, delete, danger |
| `--destructive-foreground` | <!-- HSL value --> | <!-- HSL value --> | `text-destructive-foreground` | Text on destructive backgrounds |
| `--border` | <!-- HSL value --> | <!-- HSL value --> | `border-border` | Default borders |
| `--input` | <!-- HSL value --> | <!-- HSL value --> | `border-input` | Input borders |
| `--ring` | <!-- HSL value --> | <!-- HSL value --> | `ring-ring` | Focus rings |

### Chart Colors

| Token | HSL Value | Tailwind Variable | Usage |
|-------|-----------|-------------------|-------|
| `--chart-1` | <!-- HSL value --> | `hsl(var(--chart-1))` | Primary data series |
| `--chart-2` | <!-- HSL value --> | `hsl(var(--chart-2))` | Secondary data series |
| `--chart-3` | <!-- HSL value --> | `hsl(var(--chart-3))` | Tertiary data series |
| `--chart-4` | <!-- HSL value --> | `hsl(var(--chart-4))` | Fourth data series |
| `--chart-5` | <!-- HSL value --> | `hsl(var(--chart-5))` | Fifth data series |

<!-- Chart colors must be visually distinct and accessible for colorblind users -->

## Typography

### Font Stack

| Token | Font Family | Tailwind Class | Usage |
|-------|------------|----------------|-------|
| `--font-sans` | <!-- e.g., "Inter", system-ui, sans-serif --> | `font-sans` | Body text, UI elements |
| `--font-heading` | <!-- e.g., "Cal Sans", "Inter", sans-serif --> | `font-heading` | Headings, display text |
| `--font-mono` | <!-- e.g., "JetBrains Mono", monospace --> | `font-mono` | Code, data, technical |

### Type Scale

| Level | Size (rem) | Line Height | Weight | Tailwind Class | Usage |
|-------|-----------|-------------|--------|----------------|-------|
| Display | 3.75rem (60px) | 1.1 | 700 | `text-6xl font-bold` | Hero headings |
| H1 | 2.25rem (36px) | 1.2 | 700 | `text-4xl font-bold` | Page titles |
| H2 | 1.875rem (30px) | 1.3 | 600 | `text-3xl font-semibold` | Section headings |
| H3 | 1.5rem (24px) | 1.4 | 600 | `text-2xl font-semibold` | Subsection headings |
| H4 | 1.25rem (20px) | 1.4 | 500 | `text-xl font-medium` | Card titles |
| Body Large | 1.125rem (18px) | 1.6 | 400 | `text-lg` | Lead paragraphs |
| Body | 1rem (16px) | 1.6 | 400 | `text-base` | Default body text |
| Body Small | 0.875rem (14px) | 1.5 | 400 | `text-sm` | Secondary text, captions |
| Caption | 0.75rem (12px) | 1.5 | 500 | `text-xs font-medium` | Labels, badges, metadata |

## Spacing

Based on a 4px grid. Use Tailwind spacing scale.

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| `space-0` | 0px | `p-0`, `m-0` | Reset |
| `space-1` | 4px | `p-1`, `m-1` | Tight: icon padding, inline gaps |
| `space-2` | 8px | `p-2`, `m-2` | Small: button padding, list item gaps |
| `space-3` | 12px | `p-3`, `m-3` | Medium-small: card inner padding |
| `space-4` | 16px | `p-4`, `m-4` | Medium: standard content padding |
| `space-5` | 20px | `p-5`, `m-5` | Medium-large |
| `space-6` | 24px | `p-6`, `m-6` | Large: section padding, card padding |
| `space-8` | 32px | `p-8`, `m-8` | XL: page margins, section gaps |
| `space-10` | 40px | `p-10`, `m-10` | XXL: hero padding |
| `space-12` | 48px | `p-12`, `m-12` | Section separation |
| `space-16` | 64px | `p-16`, `m-16` | Major section separation |

## Border Radius

| Token | Value | Tailwind Class | Usage |
|-------|-------|----------------|-------|
| `--radius` | 0.5rem | `rounded-lg` | Default (shadcn/ui base) |
| `--radius-sm` | calc(var(--radius) - 4px) | `rounded-md` | Small elements (badges, chips) |
| `--radius-lg` | calc(var(--radius) + 4px) | `rounded-xl` | Large elements (cards, modals) |
| `--radius-full` | 9999px | `rounded-full` | Circular (avatars, pills) |

## Shadows

| Token | Value | Tailwind Class | Usage |
|-------|-------|----------------|-------|
| `shadow-sm` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` | `shadow-sm` | Subtle elevation (buttons) |
| `shadow-default` | `0 1px 3px 0 rgb(0 0 0 / 0.1)` | `shadow` | Default card elevation |
| `shadow-md` | `0 4px 6px -1px rgb(0 0 0 / 0.1)` | `shadow-md` | Floating elements |
| `shadow-lg` | `0 10px 15px -3px rgb(0 0 0 / 0.1)` | `shadow-lg` | Modals, dialogs |
| `shadow-xl` | `0 20px 25px -5px rgb(0 0 0 / 0.1)` | `shadow-xl` | Popovers, dropdowns |

## Animation Tokens

### Durations

| Token | Value | Usage |
|-------|-------|-------|
| `duration-fast` | 150ms | Micro-interactions: button press, toggle |
| `duration-normal` | 250ms | Standard transitions: hover, focus, tab switch |
| `duration-slow` | 400ms | Page transitions, complex animations |
| `duration-slower` | 600ms | Elaborate sequences, onboarding animations |

### Easings

| Token | Value | Usage |
|-------|-------|-------|
| `ease-default` | `[0.25, 0.1, 0.25, 1]` | General purpose |
| `ease-in` | `[0.4, 0, 1, 1]` | Elements exiting |
| `ease-out` | `[0, 0, 0.2, 1]` | Elements entering |
| `ease-in-out` | `[0.4, 0, 0.2, 1]` | Elements moving |

### Springs (motion.dev)

| Token | Config | Usage |
|-------|--------|-------|
| `spring-snappy` | `{ stiffness: 400, damping: 17 }` | Buttons, toggles, small interactions |
| `spring-bouncy` | `{ stiffness: 300, damping: 12 }` | Playful elements, notifications |
| `spring-gentle` | `{ stiffness: 200, damping: 20 }` | Page transitions, layout shifts |
| `spring-smooth` | `{ stiffness: 100, damping: 20 }` | Background animations, parallax |

## Breakpoints

| Token | Value | Tailwind Prefix | Usage |
|-------|-------|-----------------|-------|
| `sm` | 640px | `sm:` | Large phones, landscape |
| `md` | 768px | `md:` | Tablets |
| `lg` | 1024px | `lg:` | Small laptops |
| `xl` | 1280px | `xl:` | Desktops |
| `2xl` | 1536px | `2xl:` | Large screens |
