---
title: Component Specifications
status: draft
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CPO
tags: [components, specs, shadcn, ui, design-system]
---

# Component Specifications

Inventory of all UI components with variants, states, and usage guidelines. This is the design-side specification — the code lives in `packages/ui/`.

## Component Inventory

### shadcn/ui Base Components (Available)

These components are installed from shadcn/ui and should be used as-is. Customization happens through design tokens, not by modifying the component source.

| Component | Status | Variants | Notes |
|-----------|--------|----------|-------|
| Button | Available | default, destructive, outline, secondary, ghost, link | Sizes: default, sm, lg, icon |
| Card | Available | — | CardHeader, CardTitle, CardDescription, CardContent, CardFooter |
| Dialog | Available | — | Use for confirmations, forms, detail views |
| Sheet | Available | side: top, bottom, left, right | Mobile-friendly slide-out panels |
| Dropdown Menu | Available | — | Radix-based, accessible |
| Tabs | Available | — | Use for in-page navigation |
| Table | Available | — | For data display with sorting/filtering |
| Input | Available | — | With label, description, error message |
| Textarea | Available | — | Auto-resize variant available |
| Select | Available | — | Radix-based, searchable |
| Checkbox | Available | — | With label and description |
| Radio Group | Available | — | With label and description |
| Switch | Available | — | Toggle behavior |
| Badge | Available | default, secondary, destructive, outline | Status indicators |
| Avatar | Available | — | With fallback initials |
| Tooltip | Available | — | Radix-based, accessible |
| Toast | Available | — | Notification system (sonner) |
| Skeleton | Available | — | Loading placeholders |
| Separator | Available | horizontal, vertical | Visual dividers |
| Scroll Area | Available | — | Custom scrollbar styling |
| Command | Available | — | Command palette (cmdk) |
| Popover | Available | — | Floating content |
| Alert | Available | default, destructive | System messages |
| Alert Dialog | Available | — | Destructive confirmations |
| Accordion | Available | — | Collapsible sections |
| Navigation Menu | Available | — | Site navigation |
| Breadcrumb | Available | — | Page hierarchy |
| Pagination | Available | — | List pagination |
| Progress | Available | — | Progress indicators |
| Slider | Available | — | Range inputs |
| Calendar | Available | — | Date selection |
| Date Picker | Available | — | Calendar + input combo |
| Chart | Available | Line, Bar, Area, Pie, Radar, Radial | Built on recharts |

### Custom Components (Project-Specific)

<!-- Add custom components as they're built -->

| Component | Status | Location | Description |
|-----------|--------|----------|-------------|
| <!-- e.g., UserCard --> | <!-- planned/built --> | <!-- packages/ui/src/components/... --> | <!-- Brief description --> |

## Component States

Every interactive component must handle these states:

| State | Visual Treatment | Implementation |
|-------|-----------------|----------------|
| Default | Base token styles | No special classes |
| Hover | Subtle background change | `hover:bg-accent` or component variant |
| Focus | Visible ring | `focus-visible:ring-2 ring-ring` |
| Active/Pressed | Slight scale down | `active:scale-[0.98]` or motion.dev whileTap |
| Disabled | Reduced opacity | `disabled:opacity-50 disabled:pointer-events-none` |
| Loading | Skeleton or spinner | Skeleton component or inline spinner |
| Error | Destructive color | `border-destructive text-destructive` |
| Success | Success color (green) | Custom token or accent variant |

## Component Guidelines

### When to Use shadcn/ui

- **Always first.** Before building a custom component, check if shadcn/ui has it.
- **Extend, don't modify.** If you need a variant, create a wrapper component that composes the shadcn/ui primitive.
- **Never copy-paste-modify** the shadcn/ui source files directly.

### When to Build Custom

- The pattern genuinely doesn't exist in shadcn/ui
- The interaction is complex enough to warrant a domain-specific component
- Document the component here before building it

### Motion Integration

Every component with state changes should use motion.dev for transitions:

```tsx
// Example: Animated card with hover and layout animation
<motion.div
  layout
  whileHover={{ y: -2 }}
  transition={{ type: "spring", stiffness: 400, damping: 17 }}
>
  <Card>{/* content */}</Card>
</motion.div>
```
