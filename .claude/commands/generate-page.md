Generate a full page layout from wireframe or spec.

## Context

Read `docs/CLAUDE.md` for vault rules. Read the design system before generating.

## Default Stack

- **shadcn/ui** — Component library
- **Tailwind CSS** (latest) — Utility-first CSS
- **motion.dev** — Page transitions and scroll animations
- **Next.js** App Router — Page structure (layout.tsx, page.tsx, loading.tsx)
- **TypeScript** — Fully typed

## Instructions

1. **Read design system files (MANDATORY):**
   - `docs/05-Design/Design-System/tokens.md`
   - `docs/05-Design/Design-System/component-specs.md`
   - `docs/05-Design/Design-System/page-layouts.md` (if exists)
   - `docs/09-Brand/Brand-Guidelines.md`

2. **Read the input:** This could be:
   - A user flow from `docs/05-Design/User-Flows/`
   - A wireframe or mockup description
   - A PRD section describing the page
   - A happy path from `docs/05-Design/Happy-Paths/`

3. **Generate the page:**
   - Use Next.js App Router conventions:
     ```
     apps/web/app/(routes)/[page-name]/
     ├── layout.tsx        # Page layout (nav, sidebar, footer)
     ├── page.tsx           # Page content (server component by default)
     ├── loading.tsx        # Loading skeleton
     ├── error.tsx          # Error boundary
     └── _components/       # Page-specific client components
         └── [component].tsx
     ```
   - Compose from shadcn/ui components and custom components from `packages/ui/`
   - Apply page-level motion.dev animations:
     - Page enter/exit transitions
     - Staggered content reveal on scroll
     - Skeleton → content transitions
   - Responsive layout: mobile-first with Tailwind breakpoints
   - SEO: proper metadata export, semantic HTML

4. **Page sections pattern:**
   - Hero / Header area
   - Main content area
   - Supporting content (sidebar, related items)
   - Call-to-action sections
   - Footer area

5. **Document the page:** Create or update page spec in `docs/05-Design/User-Flows/` via _inbox/

## Validation

- [ ] Next.js App Router conventions followed (layout, page, loading, error)
- [ ] All UI composed from design system components
- [ ] Brand colors, typography, spacing from tokens
- [ ] Responsive: mobile, tablet, desktop layouts
- [ ] Page transitions use motion.dev
- [ ] Loading states use skeleton components
- [ ] SEO metadata exported correctly
- [ ] Accessible: landmarks, headings, keyboard navigation
