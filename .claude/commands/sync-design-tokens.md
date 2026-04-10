Sync brand guidelines → design tokens → Tailwind config → shadcn theme.

## Context

Read `docs/CLAUDE.md` for vault rules. This command ensures brand decisions flow into code.

## The Token Pipeline

```
docs/09-Brand/              docs/05-Design/             apps/web/
┌──────────────────┐        ┌──────────────────┐        ┌──────────────────┐
│ Brand-Guidelines  │───────▶│ Design-System/    │───────▶│ tailwind.config  │
│ Color-Palette     │ "defines│ tokens.md         │ "generates│ globals.css      │
│ Typography        │  brand" │                  │  code"  │ components.json  │
│ Tone-of-Voice     │        │                  │        │                  │
└──────────────────┘        └──────────────────┘        └──────────────────┘
```

## Instructions

1. **Read brand source files:**
   - `docs/09-Brand/Color-Palette.md` — Brand colors (primary, secondary, accent, neutrals)
   - `docs/09-Brand/Typography.md` — Font families, scale, weights
   - `docs/09-Brand/Brand-Guidelines.md` — Spacing philosophy, border-radius, shadow style

2. **Read current design tokens:**
   - `docs/05-Design/Design-System/tokens.md` — Current token definitions

3. **Sync tokens.md:**
   Update `docs/05-Design/Design-System/tokens.md` to reflect any brand changes:
   - Colors (with HSL values for CSS custom properties)
   - Typography scale (with rem/px values)
   - Spacing scale (4px base grid)
   - Border radius scale
   - Shadow definitions
   - Animation durations, easings, springs
   - Chart color palette (5-8 distinct, accessible colors)

4. **Generate Tailwind config:**
   From tokens.md, generate/update:
   ```
   apps/web/tailwind.config.ts    → extends theme with token values
   apps/web/app/globals.css       → CSS custom properties (:root and .dark)
   ```

   Example mapping:
   ```css
   :root {
     --background: 0 0% 100%;
     --foreground: 222 47% 11%;
     --primary: 222 47% 31%;        /* ← from Brand Color-Palette.md */
     --primary-foreground: 0 0% 100%;
     --secondary: 210 40% 96%;
     --accent: 262 83% 58%;         /* ← from Brand accent color */
     --radius: 0.5rem;              /* ← from Brand border-radius */
     --chart-1: 222 47% 31%;
     --chart-2: 262 83% 58%;
     --chart-3: 174 62% 47%;
     --chart-4: 43 96% 56%;
     --chart-5: 0 72% 51%;
   }

   .dark {
     --background: 222 47% 7%;
     --foreground: 210 40% 98%;
     /* ... dark mode tokens */
   }
   ```

5. **Update shadcn components.json** (if theme values changed):
   ```json
   {
     "style": "default",
     "tailwind": {
       "config": "tailwind.config.ts",
       "css": "app/globals.css"
     }
   }
   ```

6. **Document changes:** Update `docs/05-Design/Design-System/tokens.md` via _inbox/ with the new sync.

## Validation

- [ ] All brand colors mapped to CSS custom properties
- [ ] HSL format used for all colors (shadcn/ui requirement)
- [ ] Dark mode tokens defined for every light mode token
- [ ] Typography scale matches brand spec
- [ ] Tailwind config extends (not overrides) default theme
- [ ] Chart colors are distinct and accessible
- [ ] tokens.md updated to reflect current state
- [ ] No hardcoded hex values in any component files
