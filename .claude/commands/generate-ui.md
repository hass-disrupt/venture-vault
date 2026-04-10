Generate a UI component from design spec + brand tokens.

## Context

Read `docs/CLAUDE.md` for vault rules. Read the design system docs before generating any UI code.

## Default Stack

- **shadcn/ui** — Component library (built on Radix UI primitives)
- **Tailwind CSS** (latest) — Utility-first CSS
- **motion.dev** (Framer Motion) — Animations and transitions
- **TypeScript** — All components are typed
- **React** — Functional components with hooks

## Instructions

1. **Read design system files (MANDATORY):**
   - `docs/05-Design/Design-System/tokens.md` — Colors, typography, spacing, shadows, radii
   - `docs/05-Design/Design-System/component-specs.md` — Existing component inventory
   - `docs/05-Design/Design-System/stack.md` — Tech stack conventions
   - `docs/09-Brand/Brand-Guidelines.md` — Brand rules
   - `docs/09-Brand/Color-Palette.md` — Brand colors (map to Tailwind tokens)
   - `docs/09-Brand/Typography.md` — Font stack

2. **Read the input spec:** This could be:
   - A PRD section from `docs/04-Product/PRDs/`
   - A user flow from `docs/05-Design/User-Flows/`
   - A component spec from `docs/05-Design/Components/`
   - A verbal description from the user

3. **Generate the component:**
   - Use shadcn/ui primitives where they exist (Button, Card, Dialog, etc.)
   - Apply design tokens via Tailwind classes (use CSS variables from tokens.md)
   - Add motion.dev animations for:
     - Mount/unmount transitions
     - Hover/focus state animations
     - Layout shifts (AnimatePresence)
   - Ensure full TypeScript typing with proper interface/props
   - Include responsive behavior (mobile-first)
   - Include accessibility (aria labels, keyboard nav, focus management)

4. **File structure for generated component:**
   ```
   packages/ui/src/components/[component-name]/
   ├── [component-name].tsx        # Main component
   ├── [component-name].stories.tsx # Storybook story (if applicable)
   └── index.ts                     # Barrel export
   ```

5. **Document the component:** Create or update the component spec in `docs/05-Design/Components/` via _inbox/

## Brand-to-Code Mapping

Always check `docs/05-Design/Design-System/tokens.md` for the mapping:
```
Brand color "Primary" → Tailwind: bg-primary, text-primary
Brand font "Heading" → Tailwind: font-heading
Brand spacing "md" → Tailwind: p-4, gap-4
Brand radius "default" → Tailwind: rounded-lg
Brand shadow "card" → Tailwind: shadow-card
```

## Validation

- [ ] Uses shadcn/ui primitives (not custom implementations of existing components)
- [ ] All colors from design tokens (no hardcoded hex values)
- [ ] Typography from brand font stack
- [ ] Responsive: works on mobile, tablet, desktop
- [ ] Accessible: keyboard navigable, aria labels, sufficient contrast
- [ ] TypeScript: fully typed props with JSDoc comments
- [ ] Animations: motion.dev for transitions (not CSS @keyframes)
- [ ] Component spec documented in docs/05-Design/Components/
