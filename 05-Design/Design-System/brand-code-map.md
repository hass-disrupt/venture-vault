---
title: Brand-to-Code Mapping
status: draft
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CPO
tags: [brand, code, mapping, tokens, tailwind, design-system]
---

# Brand-to-Code Mapping

How brand guidelines from `09-Brand/` translate into code via design tokens and Tailwind classes. This is the translation layer that ensures brand consistency in every component.

## Pipeline

```
09-Brand/Color-Palette.md    →  tokens.md (--primary: HSL)    →  tailwind.config.ts    →  className="bg-primary"
09-Brand/Typography.md       →  tokens.md (--font-sans)       →  globals.css @font-face →  className="font-sans"
09-Brand/Brand-Guidelines.md →  tokens.md (--radius, shadows) →  tailwind.config.ts    →  className="rounded-lg shadow"
```

## Color Mapping

| Brand Name | Brand Hex | HSL (for tokens.md) | CSS Variable | Tailwind Class |
|-----------|-----------|---------------------|-------------|----------------|
| <!-- e.g., "Midnight Blue" --> | <!-- #1a2b3c --> | <!-- 210 40% 17% --> | `--primary` | `bg-primary`, `text-primary` |
| <!-- e.g., "Electric Violet" --> | <!-- #7c3aed --> | <!-- 262 83% 58% --> | `--accent` | `bg-accent`, `text-accent` |
| <!-- e.g., "Warm Gray" --> | <!-- #f5f5f4 --> | <!-- 60 5% 96% --> | `--secondary` | `bg-secondary` |
| <!-- Fill in from 09-Brand/Color-Palette.md --> | | | | |

### Converting Brand Hex to HSL

shadcn/ui requires HSL format without the `hsl()` wrapper:

```
Brand says: #7c3aed (Electric Violet)
Convert to: 262 83% 58%
In tokens.md: --accent: 262 83% 58%;
In globals.css: --accent: 262 83% 58%;
In components: className="bg-accent" → hsl(262 83% 58%)
```

## Typography Mapping

| Brand Usage | Brand Font | CSS Variable | Tailwind Class | Where Used |
|------------|-----------|-------------|----------------|------------|
| Headlines | <!-- e.g., Cal Sans --> | `--font-heading` | `font-heading` | H1-H4, display text |
| Body text | <!-- e.g., Inter --> | `--font-sans` | `font-sans` | Paragraphs, UI text |
| Code/data | <!-- e.g., JetBrains Mono --> | `--font-mono` | `font-mono` | Code blocks, IDs |

### Font Loading

Fonts are loaded via `next/font` (Next.js) or `@remotion/google-fonts` (Remotion):

```tsx
// apps/web/app/layout.tsx
import { Inter } from "next/font/google"
import localFont from "next/font/local"

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" })
const heading = localFont({ src: "./fonts/CalSans.woff2", variable: "--font-heading" })
```

## Spacing Mapping

| Brand Concept | Token | Tailwind | Usage |
|--------------|-------|----------|-------|
| Tight spacing | `space-2` (8px) | `p-2`, `gap-2` | Dense UI, compact lists |
| Standard spacing | `space-4` (16px) | `p-4`, `gap-4` | Default content areas |
| Breathing room | `space-6` (24px) | `p-6`, `gap-6` | Cards, sections |
| Section separation | `space-12` (48px) | `py-12` | Between page sections |
| Hero spacing | `space-16` (64px) | `py-16` | Hero sections, major separation |

## Border & Shape Mapping

| Brand Concept | Token | Tailwind | Usage |
|--------------|-------|----------|-------|
| <!-- e.g., "Soft corners" --> | `--radius: 0.5rem` | `rounded-lg` | Default cards, inputs |
| <!-- e.g., "Pill shapes" --> | `--radius-full: 9999px` | `rounded-full` | Buttons, badges, avatars |
| <!-- e.g., "Subtle borders" --> | `--border` | `border border-border` | Card outlines, dividers |

## Animation Style Mapping

| Brand Personality | Animation Approach | motion.dev Config |
|------------------|-------------------|-------------------|
| **Professional** | Subtle, fast, ease-out | `duration: 0.15, ease: "easeOut"` |
| **Playful** | Bouncy springs, overshoot | `type: "spring", stiffness: 300, damping: 12` |
| **Minimal** | Opacity only, very fast | `duration: 0.1, ease: "linear"` |
| **Premium** | Smooth, deliberate, elegant | `duration: 0.4, ease: [0.25, 0.1, 0.25, 1]` |

<!-- Select the row that matches your brand from 09-Brand/Brand-Guidelines.md -->

## Dark Mode Mapping

Every light mode token must have a dark mode counterpart:

| Token | Light Mode | Dark Mode | Rule |
|-------|-----------|-----------|------|
| `--background` | Near-white | Near-black | Invert luminance |
| `--foreground` | Near-black | Near-white | Invert luminance |
| `--primary` | Brand primary | Slightly lighter | Increase lightness 5-10% |
| `--muted` | Light gray | Dark gray | Invert luminance |
| `--border` | Light gray | Dark gray | Match muted |
| `--card` | White | Slightly lighter than background | Subtle elevation |

## Sync Command

Run `/project:sync-design-tokens` to:
1. Read 09-Brand/ files
2. Update tokens.md
3. Generate tailwind.config.ts values
4. Update globals.css custom properties
