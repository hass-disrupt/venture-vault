---
title: Frontend Technology Stack
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CTO
tags: [stack, frontend, shadcn, tailwind, motion, remotion, react]
---

# Frontend Technology Stack

The default technology stack for all frontend development. Every UI component, page, and interaction follows these conventions.

## Core Stack

| Layer | Technology | Version | Purpose | Docs |
|-------|-----------|---------|---------|------|
| Framework | **Next.js** (App Router) | latest | Server/client rendering, routing, API routes | nextjs.org |
| Language | **TypeScript** | latest | Type safety across all frontend code | typescriptlang.org |
| Component Library | **shadcn/ui** | latest | Pre-built, accessible components built on Radix UI | ui.shadcn.com |
| Styling | **Tailwind CSS** | latest (v4+) | Utility-first CSS with design token integration | tailwindcss.com |
| Animation | **motion.dev** | latest | Declarative animations, gestures, layout transitions | motion.dev |
| Video | **Remotion** | latest | Programmatic React video generation | remotion.dev |
| Charts | **recharts** | latest | Data visualization (used by shadcn/ui charts) | recharts.org |
| Icons | **Lucide React** | latest | Consistent, customizable SVG icon set | lucide.dev |
| Forms | **React Hook Form** + **Zod** | latest | Form management with schema validation | react-hook-form.com |
| State | **Zustand** / **React Context** | latest | Client-side state management | zustand-demo.pmnd.rs |

## Conventions

### Component Structure

```
packages/ui/src/
├── components/
│   ├── ui/                    # shadcn/ui base components (DO NOT modify directly)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   └── ...
│   ├── charts/                # Custom chart components (using shadcn chart patterns)
│   │   └── [chart-name].tsx
│   ├── [domain]/              # Domain-specific composed components
│   │   └── [component].tsx
│   └── index.ts               # Barrel exports
```

### File Naming

| Type | Convention | Example |
|------|-----------|---------|
| Component file | `kebab-case.tsx` | `user-avatar.tsx` |
| Component name | `PascalCase` | `UserAvatar` |
| Prop interface | `PascalCase + Props` | `UserAvatarProps` |
| Story file | `kebab-case.stories.tsx` | `user-avatar.stories.tsx` |
| Test file | `kebab-case.test.tsx` | `user-avatar.test.tsx` |
| Hook | `use-kebab-case.ts` | `use-sidebar.ts` |
| Utility | `kebab-case.ts` | `format-date.ts` |

### Import Order

```tsx
// 1. React/Next.js
import { useState } from "react"
import { useRouter } from "next/navigation"

// 2. External libraries
import { motion, AnimatePresence } from "motion/react"
import { z } from "zod"

// 3. Internal packages
import { Button, Card } from "@/components/ui"
import { cn } from "@/lib/utils"

// 4. Types
import type { UserProfile } from "@/types"
```

### Animation Standards

```tsx
// ALWAYS use motion.dev for animations, NOT CSS @keyframes
import { motion } from "motion/react"

// Micro-interactions
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  transition={{ type: "spring", stiffness: 400, damping: 17 }}
/>

// Page transitions
<AnimatePresence mode="wait">
  <motion.div
    key={route}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
  />
</AnimatePresence>

// Layout animations
<motion.div layout layoutId="shared-element" />

// ALWAYS respect reduced motion
const prefersReducedMotion = useReducedMotion()
```

### Responsive Design

Mobile-first with Tailwind breakpoints:

```tsx
// Mobile first — base styles are mobile
<div className="flex flex-col gap-4 md:flex-row md:gap-6 lg:gap-8">
  <main className="w-full md:w-2/3 lg:w-3/4">
    {/* Content */}
  </main>
  <aside className="w-full md:w-1/3 lg:w-1/4">
    {/* Sidebar */}
  </aside>
</div>
```

### Accessibility Requirements

- All interactive elements: keyboard navigable (focus visible)
- All images: `alt` text
- All forms: labels, error messages, aria-describedby
- Color contrast: WCAG 2.1 AA minimum (4.5:1 text, 3:1 large text)
- Screen reader: semantic HTML, aria-live for dynamic content
- Motion: respect `prefers-reduced-motion`

## Adding New Dependencies

Before adding any new UI dependency:

1. Check if shadcn/ui has the component → use it
2. Check if the design system already covers the pattern → extend it
3. If genuinely new, create an ADR in `docs/06-Architecture/ADRs/` explaining why
4. Update this stack document with the new dependency
