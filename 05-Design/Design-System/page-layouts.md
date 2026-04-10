---
title: Standard Page Layouts
status: draft
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CPO
tags: [layouts, pages, patterns, design-system]
---

# Standard Page Layouts

Reusable page layout patterns for the application. All pages should use one of these layouts as a starting point.

## Layout Types

### 1. Dashboard Layout

For authenticated app pages with navigation.

```
┌──────────────────────────────────────────────┐
│ Top Nav (logo, search, user menu)            │
├────────┬─────────────────────────────────────┤
│        │                                     │
│ Side   │  Main Content Area                  │
│ Nav    │                                     │
│        │  ┌─────────┐ ┌─────────┐           │
│ (240px)│  │  Card    │ │  Card   │           │
│        │  └─────────┘ └─────────┘           │
│        │                                     │
│        │  ┌─────────────────────┐           │
│        │  │  Table / List       │           │
│        │  └─────────────────────┘           │
└────────┴─────────────────────────────────────┘
```

- **Sidebar:** Collapsible on mobile (Sheet component)
- **Main area:** Max-width container with responsive padding
- **Grid:** Use CSS Grid or Tailwind grid for card layouts

### 2. Marketing / Landing Page Layout

For public-facing pages (homepage, pricing, about).

```
┌──────────────────────────────────────────────┐
│ Header (logo, nav links, CTA button)         │
├──────────────────────────────────────────────┤
│                                              │
│  Hero Section (full-width)                   │
│                                              │
├──────────────────────────────────────────────┤
│                                              │
│  Feature Section (centered container)        │
│                                              │
├──────────────────────────────────────────────┤
│                                              │
│  Social Proof / Testimonials                 │
│                                              │
├──────────────────────────────────────────────┤
│                                              │
│  CTA Section                                 │
│                                              │
├──────────────────────────────────────────────┤
│ Footer (links, legal, social)                │
└──────────────────────────────────────────────┘
```

- **Container:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **Sections:** Separated by `py-16 sm:py-24`
- **Animations:** Staggered reveal on scroll using motion.dev

### 3. Auth Layout

For login, signup, forgot password pages.

```
┌──────────────────────────────────────────────┐
│           ┌─────────────────┐                │
│           │                 │                │
│           │  Logo           │                │
│           │                 │                │
│           │  Auth Card      │                │
│           │  (form)         │                │
│           │                 │                │
│           │  Footer links   │                │
│           └─────────────────┘                │
│                                              │
│  [Optional: side image/illustration]         │
└──────────────────────────────────────────────┘
```

- **Centered:** `flex items-center justify-center min-h-screen`
- **Card:** `max-w-md w-full` with shadow and rounded corners
- **Split variant:** Two-column on desktop, full-width card on mobile

### 4. Settings Layout

For account settings, preferences, configuration.

```
┌──────────────────────────────────────────────┐
│ Top Nav                                      │
├────────┬─────────────────────────────────────┤
│        │                                     │
│ Settings│  Settings Content                  │
│ Nav    │                                     │
│ (tabs) │  ┌─────────────────────────┐       │
│        │  │  Section Title          │       │
│        │  │  Description            │       │
│        │  │  ─────────────────────  │       │
│        │  │  Form fields            │       │
│        │  │  Save button            │       │
│        │  └─────────────────────────┘       │
└────────┴─────────────────────────────────────┘
```

- **Nav:** Vertical tabs on desktop, horizontal tabs on mobile
- **Content:** `max-w-2xl` to keep forms readable
- **Sections:** Separated by Separator component

### 5. Detail / Content Layout

For viewing a single item (profile, article, document).

```
┌──────────────────────────────────────────────┐
│ Top Nav (with back button / breadcrumb)      │
├──────────────────────────────────────────────┤
│                                              │
│  ┌────────────────────────┐ ┌──────────┐    │
│  │                        │ │          │    │
│  │  Main Content          │ │ Sidebar  │    │
│  │  (article, profile,    │ │ (meta,   │    │
│  │   document view)       │ │  related,│    │
│  │                        │ │  actions)│    │
│  │  max-w-3xl             │ │  w-80    │    │
│  │                        │ │          │    │
│  └────────────────────────┘ └──────────┘    │
│                                              │
└──────────────────────────────────────────────┘
```

- **Main column:** `max-w-3xl` for readability
- **Sidebar:** Sticky on desktop, collapsed on mobile
- **Breadcrumb:** Shows navigation hierarchy

## Responsive Behavior

| Breakpoint | Sidebar | Layout | Grid Columns |
|-----------|---------|--------|-------------|
| Mobile (`< 768px`) | Hidden (Sheet) | Single column | 1 |
| Tablet (`768-1024px`) | Collapsed (icons only) | Two column | 2 |
| Desktop (`> 1024px`) | Full (240px) | Multi column | 3-4 |

## Page Transitions

All page transitions use motion.dev AnimatePresence:

```tsx
// In layout.tsx
<AnimatePresence mode="wait">
  <motion.main
    key={pathname}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25, ease: "easeInOut" }}
  >
    {children}
  </motion.main>
</AnimatePresence>
```
