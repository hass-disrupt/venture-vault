---
title: Design — How It Looks, Feels, and Flows
status: approved
version: "2.0"
created: 2026-03-09
updated: 2026-03-09
owner: CPO
tags: [design, ux, ui, flows, components, design-system]
---

# 05-Design

HOW it looks, feels, and flows. The design system, UI/UX specifications, user flows, components, and visual references.

## Contents

- `Design-System/` — **The design system** — tokens, component specs, tech stack, page layouts, brand-to-code mapping
- `User-Flows/` — Organized by persona or feature
- `Components/` — Reusable UI component documentation
- `Happy-Paths/` — End-to-end ideal user journeys
- `Visual-References/` — Inspiration, screenshots, mockups by category
- `Platform-Experiences/` — Platform-specific design considerations

## Default Frontend Stack

| Technology | Purpose |
|-----------|---------|
| **shadcn/ui** | Component library (Radix UI primitives) |
| **Tailwind CSS** (latest) | Utility-first styling with design tokens |
| **motion.dev** | Animations, transitions, gestures |
| **Remotion** | Programmatic video generation |
| **recharts** | Charts and data visualization |
| **Lucide React** | Icon set |

## How It Connects

```
09-Brand/ (brand identity)
    ↓ "informs"
05-Design/Design-System/ (tokens + specs)
    ↓ "generates"
packages/ui/ (code components)
    ↓ "used by"
apps/web/ (rendered pages)
```

Brand decisions flow through the design system into code. Use `/project:sync-design-tokens` to keep the pipeline in sync.

## Key Commands

- `/project:generate-ui` — Generate a UI component from spec + brand tokens
- `/project:generate-page` — Generate a full page layout
- `/project:generate-animation` — Generate motion.dev animations
- `/project:generate-chart` — Generate chart components
- `/project:design-inspiration` — Find design inspiration via refero.design
- `/project:design-patterns` — Research UI patterns
- `/project:design-benchmark` — Benchmark design system
- `/project:design-audit` — Audit UI against brand guidelines
