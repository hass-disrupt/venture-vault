---
title: Page Layout Template
status: template
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: Design
tags: [template, page-layout, responsive]
---

# Page Layout: [Layout Name]

Template for documenting a single-page layout pattern. Copy this to 05-Design/Design-System/layouts/[layout-name].md and fill in the details.

> **Example:** 05-Design/Design-System/layouts/dashboard-page.md

## Overview

**Name:** [e.g., "Dashboard Page"]
**Purpose:** [One-sentence description of what this page does]
**Used In:** [List pages/features that use this layout]
**Status:** [draft | active | deprecated]
**Last Updated:** [Date]

Example:
```
Name: Dashboard Page
Purpose: Display user's project overview with key metrics and actions
Used In: /dashboard, /app/home, /workspace
Status: active
Last Updated: 2026-03-09
```

## ASCII Wireframe

Rough ASCII representation of layout structure:

```
┌─────────────────────────────────────────────────────┐
│ Header (Navigation, Profile Menu)                   │
├──────────────┬──────────────────────────────────────┤
│              │                                      │
│  Sidebar     │  Main Content Area                   │
│  (Nav Menu)  │                                      │
│              │                                      │
│              ├──────────────────────────────────────┤
│              │  Secondary Panel (Details/Info)      │
└──────────────┴──────────────────────────────────────┘
```

More detailed example:

```
Desktop (1024px+):
┌─────────────────────────────────────────────────────┐
│ [Logo] [Search] [Nav Items]      [Profile] [Menu]   │
├─────────┬───────────────────────────────────────────┤
│ • Home  │ [Heading] [CTA Button]                    │
│ • Items │ ┌─────────────────────────────────────┐   │
│ • Team  │ │ Card 1      │ Card 2      │ Card 3 │   │
│ • Docs  │ │ (50%)       │ (25%)       │ (25%)  │   │
│         │ └─────────────────────────────────────┘   │
│         │ [Table with 10 items, pagination]         │
└─────────┴───────────────────────────────────────────┘

Mobile (< 768px):
┌─────────────────────────────────────┐
│ [Menu] [Logo]         [Profile]     │
├─────────────────────────────────────┤
│ [Heading] [CTA Button]              │
│ [Card 1]                            │
│ [Card 2]                            │
│ [Card 3]                            │
│ [Table - stacked layout]            │
└─────────────────────────────────────┘
```

## Responsive Behavior

Describe how layout adapts across breakpoints:

| Breakpoint | Width | Sidebar | Cards | Table |
|-----------|-------|---------|-------|-------|
| **Mobile** | < 640px | Hidden (hamburger menu) | 1 column, full width | Stacked rows |
| **Tablet** | 640-1024px | Visible, 200px | 2 columns | Horizontal scroll |
| **Desktop** | > 1024px | Visible, 280px | 3 columns | Full width |

## Component Composition

List all components and their arrangement:

### Header Section
- **Component:** `<Header>`
- **Content:** Logo, search bar, navigation menu, user profile dropdown
- **Height:** 64px (token: `space-16`)
- **Background:** `color-white` with `shadow-md`
- **Behavior:** Sticky on scroll (z-index: 20)

### Sidebar Navigation
- **Component:** `<SidebarNav>`
- **Content:** Logo, navigation menu items, team switcher
- **Width:** 280px on desktop, 200px on tablet, hidden on mobile
- **Background:** `color-gray-50`
- **Behavior:** Collapsible on tablet/mobile, sticky height

### Main Content Area
- **Component:** `<MainContent>`
- **Layout:** Flex column, padding: `space-8`
- **Max Width:** None (full available width minus sidebar)
- **Spacing:** Gap between sections: `space-8`

### Card Grid
- **Component:** `<CardGrid>`
- **Cards per row:** 3 (desktop), 2 (tablet), 1 (mobile)
- **Card Component:** `<Card>` with `rounded-lg`, `shadow-md`, padding: `space-6`
- **Gap:** `space-4` between cards

### Data Table
- **Component:** `<DataTable>`
- **Columns:** [list columns]
- **Row Height:** 48px
- **Pagination:** 20 items per page
- **Sortable:** Yes, click headers
- **Selectable:** Yes, checkboxes in first column

### Footer Section
- **Component:** `<Footer>`
- **Content:** Links, copyright, contact info
- **Height:** 120px
- **Background:** `color-gray-900`
- **Text Color:** `color-white`
- **Sticky:** No, scrolls with page

## Navigation Patterns

How users navigate this page:

### Primary Navigation
- Top navigation bar (Header)
- Left sidebar (if applicable)
- Breadcrumbs (if nested)

Example breadcrumb path:
```
Dashboard > Projects > [Project Name] > Tasks
```

### Secondary Navigation
- Tab navigation (if multiple sections)
- Filter/sort controls
- Action menus

## Animation Specs

Transitions and interactions on this page:

### Sidebar Toggle Animation
```
Trigger: Click hamburger menu (mobile)
Duration: var(--duration-base) = 300ms
Easing: var(--easing-ease-in-out)
Animation:
  - Sidebar slides in from left
  - Backdrop appears (opacity 0 → 0.5)
  - Content dims
```

### Card Hover Effect
```
Trigger: Mouse hover over card
Duration: 150ms
Easing: ease-out
Changes:
  - Shadow: shadow-md → shadow-lg
  - Transform: translateY(0) → translateY(-2px)
  - Background: subtle color shift (optional)
```

### Page Transition In
```
Trigger: Page mounts
Duration: 300ms
Easing: ease-in-out
Animation:
  - Opacity: 0 → 1
  - Content fades in gradually
  - Staggered: children animate in sequence (50ms delay each)
```

## State Variations

How this layout changes based on state:

### Loading State
- Skeleton loaders replace content
- `<Skeleton height="48px" />` for table rows
- Cards show shimmer animation
- Navigation stays visible

### Empty State
- Table shows: "No items yet. Create one to get started."
- Empty illustration
- Primary CTA to create first item

### Error State
- Error banner at top of page
- Affected sections show error message
- Retry button

### Dark Mode
- All `color-gray-*` tokens switch to dark variants
- Backgrounds: white → gray-900
- Text: gray-900 → gray-50
- Shadows: adjusted for contrast

## Design Tokens Used

List all design tokens applied in this layout:

**Colors:**
- Primary: `color-primary` (#1E40AF)
- Text: `color-gray-700`, `color-gray-900`
- Backgrounds: `color-white`, `color-gray-50`
- Dividers: `color-gray-200`

**Typography:**
- Headings: `text-2xl`, font-weight: bold
- Body: `text-base`, line-height: 1.5
- Labels: `text-sm`, font-weight: medium

**Spacing:**
- Padding: `space-4`, `space-6`, `space-8`
- Gaps: `space-4` (between items), `space-8` (between sections)

**Shadows:**
- Header: `shadow-md`
- Cards: `shadow-md`
- Modals: `shadow-lg`

**Animations:**
- Transitions: `duration-base` (300ms)
- Easing: `ease-in-out`
- Spring: `springConfig.smooth`

## Accessibility

How to make this layout accessible:

- [ ] Semantic HTML: `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`
- [ ] ARIA labels: `aria-label`, `aria-describedby`
- [ ] Keyboard navigation: Tab order logical, skip links
- [ ] Focus indicators: Visible on all interactive elements
- [ ] Color contrast: WCAG AA minimum (4.5:1 text, 3:1 graphics)
- [ ] Text alternatives: Images have `alt` attributes
- [ ] Form labels: All inputs have associated `<label>`
- [ ] Mobile touch targets: 44px minimum (tap-friendly)

## Code Example

Quick React component example (using Next.js + shadcn/ui):

```typescript
// app/dashboard/page.tsx
import { Header } from "@/components/Header";
import { SidebarNav } from "@/components/SidebarNav";
import { CardGrid } from "@/components/CardGrid";
import { DataTable } from "@/components/DataTable";

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <SidebarNav className="hidden lg:flex lg:w-64 bg-white shadow-md" />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header className="h-16 bg-white shadow-md sticky top-0 z-20" />
        
        {/* Content */}
        <main className="flex-1 overflow-y-auto p-8">
          <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
          
          {/* Card Grid */}
          <CardGrid 
            columns={{ sm: 1, md: 2, lg: 3 }}
            gap="space-4"
            className="mb-8"
          >
            {/* Cards render here */}
          </CardGrid>
          
          {/* Data Table */}
          <DataTable 
            data={data}
            columns={columns}
            sortable
            pagination={{ pageSize: 20 }}
          />
        </main>
      </div>
    </div>
  );
}
```

## Related Design Docs

- **Design System:** 05-Design/Design-System/README.md
- **Design Tokens:** 05-Design/Design-System/tokens.md
- **Components:** 05-Design/Design-System/components.md
- **Brand Guidelines:** 09-Brand/Guidelines.md

---

## Maintenance Checklist

When updating this layout:

- [ ] Wireframe reflects current design
- [ ] All components listed and described
- [ ] Responsive breakpoints documented
- [ ] Animation timings specified
- [ ] Design tokens match actual usage
- [ ] Code example still compiles
- [ ] Accessibility checklist verified
- [ ] Dark mode tested
- [ ] Mobile UX reviewed
- [ ] Version updated (date & number)

---

**Pro Tip:** Version this layout when major changes occur. Keep old versions in `05-Design/Design-System/layouts/_archive/` for reference.

