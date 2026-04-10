---
title: "[Phase Name] — Frontend Implementation"
status: "template"
version: "1.0"
created: "2026-03-12"
updated: "2026-03-12"
owner: "Frontend Lead"
tags: ["phase", "frontend", "ui", "implementation"]
---

# [Phase Name] — Frontend Implementation

<!-- GUIDANCE: Document all frontend components, pages, and layouts introduced in this phase.
Include: file paths, component hierarchy, state management, styling approach.
This is the implementation blueprint for UI engineers. -->

**Phase:** PX
**Framework:** Next.js (App Router)
**UI Library:** shadcn/ui (Radix UI)
**Styling:** Tailwind CSS (latest)
**Component Library:** `packages/ui/`
**Updated:** 2026-03-12

## Pages Overview

<!-- GUIDANCE: List all new or significantly modified pages in this phase.
Include: route, purpose, ownership, design mockup link. -->

| Page | Route | Purpose | Owner | Mockup Link |
|------|-------|---------|-------|-------------|
| [Page Name] | `/[route]` | [What does user do here?] | [Engineer/Team] | [Figma link] |
| [Page Name] | `/[route]` | [Purpose] | [Owner] | [Link] |

### Page Detail: [Page Name]

**Route:** `/[route]`

**Purpose:** [What is this page for? What user goals does it serve?]

**Main Features:**
- [Feature 1 — visible on this page]
- [Feature 2]
- [Feature 3]

**Layout Structure:**

```
[Page Name]
├── Header
│   ├── Logo
│   ├── Navigation
│   └── User Menu
├── Main Content
│   ├── Sidebar (if applicable)
│   │   ├── Filter 1
│   │   └── Filter 2
│   └── Content Area
│       ├── [Component 1]
│       ├── [Component 2]
│       └── Pagination
└── Footer
```

**Components Used:**
- `<Header />` — `components/layout/Header.tsx`
- `<SidebarNav />` — `components/layout/SidebarNav.tsx`
- `<ProductTable />` — `components/products/ProductTable.tsx`
- `<Button />`, `<Card />`, `<Dialog />` — shadcn/ui

**State Management:**
- [Store/Provider]: [What state is managed? Example: "React Context for filters, user selection"]
- [API Calls]: [What data is fetched? Example: "GET /api/products (server-side)")
- [Local State]: [Form fields, UI toggles]

**Data Flow:**

```
Page Load
  ↓
useEffect: Fetch products from API
  ↓
Set state: products, loading, error
  ↓
Render: <ProductTable products={products} />
  ↓
User clicks filter
  ↓
Update state: filters
  ↓
Re-render table with filtered data
```

**Responsive Design:**
- **Desktop:** [Layout description]
- **Tablet:** [Layout description]
- **Mobile:** [Layout description]

---

## Component Hierarchy

<!-- GUIDANCE: Visual tree of all components introduced in this phase.
Show parent-child relationships and shared/reused components. -->

```
[Feature Area Components]
├── FeatureProvider (Context)
├── FeaturePage
│   ├── FeatureHeader
│   ├── FeatureLayout
│   │   ├── FeatureSidebar
│   │   │   ├── FilterPanel
│   │   │   └── HelperCard
│   │   └── FeatureContent
│   │       ├── FeatureList
│   │       │   ├── FeatureListItem
│   │       │   │   ├── FeatureItemActions
│   │       │   │   └── FeatureItemStatus
│   │       │   └── [nth item]
│   │       └── Pagination
│   └── FeatureFooter
└── [Modal/Dialog Components]
    ├── CreateFeatureModal
    │   └── CreateFeatureForm
    ├── EditFeatureModal
    │   └── EditFeatureForm
    └── DeleteFeatureModal
```

## Component Catalog

<!-- GUIDANCE: For each new component, document: purpose, props, state, hooks, design system compliance. -->

### Component: [ComponentName]

**File:** `apps/web/src/components/[feature]/[ComponentName].tsx`

**Purpose:** [What does this component do? What UI element does it represent?]

**Props:**

```typescript
interface [ComponentName]Props {
  // Required props
  id: string;
  title: string;

  // Optional props
  description?: string;
  isLoading?: boolean;

  // Event handlers
  onSubmit?: (data: FormData) => Promise<void>;
  onCancel?: () => void;
}
```

**State & Hooks:**

```typescript
// Local state
const [isOpen, setIsOpen] = useState(false);
const [formData, setFormData] = useState<FormData>({...});

// API mutations
const mutation = useMutation({
  mutationFn: submitForm,
  onSuccess: () => { /* refresh data */ }
});

// Custom hooks
const { isSubmitting, error } = useSubmit();
```

**Usage Example:**

```tsx
<[ComponentName]
  id="feature-1"
  title="Feature Name"
  description="Optional description"
  onSubmit={handleSubmit}
/>
```

**Styling:**
- Design System: [Which design tokens? e.g., "color: var(--primary-500), spacing: gap-4"]
- CSS Approach: [Tailwind classes, CSS modules, styled-components?]
- Responsive Classes: [e.g., "md:flex-row lg:gap-8"]

**Accessibility:**
- ARIA Labels: [Which ARIA attributes? e.g., aria-label, aria-describedby]
- Keyboard Navigation: [Tab order, Enter/Esc handling]
- Screen Reader: [Focus announcements, live regions]

### Component: [ComponentName]

[Repeat structure above]

---

## Pages & Layouts

<!-- GUIDANCE: Detail major page templates and layout wrappers. -->

### Layout: [LayoutName]

**File:** `apps/web/src/app/[feature]/layout.tsx`

**Purpose:** [Shared layout for a section of the app. What's common across pages?]

**Children:** [What pages use this layout?]

**Components:**
- Navigation: [Header, sidebar, breadcrumbs]
- Sidebars: [Left sidebar, right panel]
- Modals: [Global modals that appear here?]

---

## State Management

<!-- GUIDANCE: How is app state organized? Use React Context, Zustand, Redux, or other? -->

**Approach:** [React Context / Zustand / Redux / TanStack Query / other]

**Providers:**

```tsx
// In app layout or wrapper
export default function App() {
  return (
    <FeatureProvider>
      <QueryClientProvider>
        <ToastProvider>
          <Children />
        </ToastProvider>
      </QueryClientProvider>
    </FeatureProvider>
  );
}
```

**Key Stores/Contexts:**

| Store | Purpose | State Shape |
|-------|---------|-------------|
| `FeatureContext` | [What state?] | `{ items, filters, selectedId, isLoading }` |
| `UIContext` | [What state?] | `{ theme, sidebarOpen, modalState }` |

---

## API Integration

<!-- GUIDANCE: How does frontend call backend? Which hooks or utilities? -->

**Approach:** [TanStack Query / SWR / fetch / custom hooks]

**Key Queries/Mutations:**

| Operation | Endpoint | Trigger | Response Type |
|-----------|----------|---------|----------------|
| Fetch items | `GET /api/items` | Page load, filter change | `Item[]` |
| Create item | `POST /api/items` | Form submit | `Item` |
| Update item | `PATCH /api/items/:id` | Edit form submit | `Item` |
| Delete item | `DELETE /api/items/:id` | Confirm delete | `{ success: boolean }` |

**Example Hook:**

```typescript
// apps/web/src/lib/hooks/useItems.ts
export function useItems(filters?: ItemFilters) {
  const query = useQuery({
    queryKey: ['items', filters],
    queryFn: () => fetchItems(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return {
    items: query.data,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
```

---

## Styling & Design Tokens

<!-- GUIDANCE: How do we apply design system tokens?
Reference the design system in 05-Design/Design-System/. -->

**Tailwind Config:** See `05-Design/Design-System/tailwind.config.ts`

**Color Usage:**

```tsx
// Primary action buttons
<Button className="bg-primary-600 hover:bg-primary-700">
  Submit
</Button>

// Cards with neutral background
<Card className="bg-neutral-50 border border-neutral-200">
  Content
</Card>
```

**Spacing Convention:**
- `gap-4` — Between sibling elements (16px)
- `p-6` — Padding inside cards (24px)
- `mb-8` — Margin below sections (32px)

**Responsive Breakpoints:**
```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

**Typography:**
- Headings: `text-2xl font-bold text-neutral-900`
- Body: `text-base text-neutral-700`
- Captions: `text-sm text-neutral-500`

---

## Forms & Validation

<!-- GUIDANCE: Form libraries, validation strategy, error handling. -->

**Form Library:** [React Hook Form / Formik / custom / Zod validation]

**Validation Approach:**
- Client-side: [Real-time validation using Zod or similar]
- Server-side: [Backend validates before processing]

**Example Form:**

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createItemSchema } from '@/lib/schemas';

export function CreateItemForm() {
  const form = useForm({
    resolver: zodResolver(createItemSchema),
    mode: 'onChange',
  });

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <input {...form.register('name')} />
      {form.formState.errors.name && (
        <p className="text-red-600">{form.formState.errors.name.message}</p>
      )}
    </form>
  );
}
```

---

## Performance Optimizations

<!-- GUIDANCE: Code splitting, lazy loading, caching, image optimization. -->

- **Code Splitting:** [Route-based with Next.js dynamic imports]
- **Lazy Loading:** [Images with next/image, components with React.lazy()]
- **Caching:** [Query cache duration, cache invalidation strategy]
- **Image Optimization:** [Use next/image, optimal formats, sizes]
- **Bundle Analysis:** [Tools used to measure bundle size]

---

## Testing Strategy

<!-- GUIDANCE: Unit tests, integration tests, E2E tests for this phase's frontend. -->

**Test Files Location:** `apps/web/tests/`

**Unit Tests:** `components/__tests__/`
- [Test file for Component A]
- [Test file for Component B]

**Integration Tests:** `integration/`
- [Test: Page renders with data]
- [Test: Form submission flow]

**E2E Tests:** `e2e/`
- [Test: User creates item]
- [Test: User filters table]

---

## File Paths & Organization

<!-- GUIDANCE: Show the actual file structure for this phase. -->

```
apps/web/src/
├── app/
│   ├── [feature]/
│   │   ├── page.tsx                          # Main page
│   │   ├── layout.tsx                        # Layout wrapper
│   │   ├── [id]/
│   │   │   └── page.tsx                      # Detail page
│   │   ├── _components/
│   │   │   ├── [FeaturePage].tsx             # Page component
│   │   │   ├── [FeatureList].tsx
│   │   │   └── ...
│   │   └── create/
│   │       └── page.tsx
│   ├── layout.tsx                            # Root layout
│   └── page.tsx                              # Home
├── components/
│   ├── [feature]/
│   │   ├── [ComponentA].tsx
│   │   ├── [ComponentA].module.css
│   │   ├── [ComponentA].stories.tsx          # Storybook
│   │   └── [ComponentB].tsx
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx
│   └── ui/                                   # shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       └── ...
├── lib/
│   ├── api/
│   │   └── client.ts                         # API client config
│   ├── hooks/
│   │   └── useItems.ts
│   ├── schemas/
│   │   └── items.ts                          # Zod validation schemas
│   └── utils/
│       └── formatting.ts
├── types/
│   ├── api.ts
│   └── domain.ts
└── styles/
    └── globals.css
```

---

**Related Documents:**
- **06-user-experience.md** — UX flows and interaction design
- **08-api-contracts.md** — Backend API specifications
- **05-Design/Design-System/** — Design tokens, components, brand guidelines
