---
title: Design System — Tokens, Components, and Code Standards
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CPO
tags: [design-system, tokens, components, shadcn, tailwind, ui]
---

# Design System

The single source of truth for how the product looks, feels, and behaves in code. This folder bridges brand guidelines (`09-Brand/`) and the actual codebase (`apps/`, `packages/ui/`).

## Default Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Component Library | **shadcn/ui** | Pre-built, accessible React components (built on Radix UI) |
| Styling | **Tailwind CSS** (latest) | Utility-first CSS with design token integration via CSS custom properties |
| Animation | **motion.dev** (Framer Motion) | Declarative animations, page transitions, gesture support |
| Video | **Remotion** | Programmatic video generation in React |
| Charts | **recharts** (via shadcn/ui charts) | Data visualization components |
| Icons | **Lucide React** | Consistent icon set |

## Contents

- `tokens.md` — Design tokens: colors (HSL), typography, spacing, shadows, radii, animations
- `component-specs.md` — Component inventory with variants, states, and usage guidelines
- `stack.md` — Full frontend technology stack with version pins and conventions
- `page-layouts.md` — Standard page layout patterns (dashboard, marketing, auth, settings)
- `brand-code-map.md` — How brand guidelines translate to Tailwind classes and CSS variables

## Token Pipeline

```
09-Brand/ (brand decisions)
    ↓ "defines"
05-Design/Design-System/tokens.md (design tokens)
    ↓ "generates"
apps/web/tailwind.config.ts + globals.css (code)
    ↓ "themes"
shadcn/ui components (rendered UI)
```

Use `/project:sync-design-tokens` to keep this pipeline in sync.

## Key Principles

1. **Brand-first:** Every visual decision traces back to `09-Brand/`
2. **Token-driven:** No hardcoded values — everything comes from tokens
3. **Component-first:** Use shadcn/ui primitives before building custom
4. **Accessible by default:** WCAG 2.1 AA minimum, keyboard navigable
5. **Motion-meaningful:** Animations serve UX purpose, not decoration
