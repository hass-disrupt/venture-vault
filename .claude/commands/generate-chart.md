Generate chart/data visualization component.

## Context

Read `docs/CLAUDE.md` for vault rules. Read `docs/05-Design/Design-System/` for tokens.

## Default Stack

- **recharts** — Primary charting library (shadcn/ui charts are built on recharts)
- **shadcn/ui Chart components** — Pre-styled chart wrappers
- **Tailwind CSS** — Layout and spacing
- **TypeScript** — Fully typed chart data and configs

## Instructions

1. **Read design system:**
   - `docs/05-Design/Design-System/tokens.md` — Chart color palette, typography
   - `docs/05-Design/Design-System/component-specs.md` — Existing chart components

2. **Determine chart type:**
   - **Line chart:** Time series, trends, comparisons over time
   - **Bar chart:** Categorical comparisons, rankings
   - **Area chart:** Volume over time, stacked compositions
   - **Pie/Donut chart:** Part-of-whole compositions (use sparingly)
   - **Scatter plot:** Correlations, distributions
   - **Radar chart:** Multi-dimensional comparisons
   - **KPI card:** Single metric with trend indicator

3. **Generate using shadcn/ui chart patterns:**
   ```tsx
   import { ChartConfig, ChartContainer, ChartTooltip } from "@/components/ui/chart"
   import { LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts"

   const chartConfig = {
     revenue: { label: "Revenue", color: "hsl(var(--chart-1))" },
     users: { label: "Users", color: "hsl(var(--chart-2))" },
   } satisfies ChartConfig
   ```

4. **Brand-consistent charts:**
   - Use chart color tokens from design system (--chart-1 through --chart-5)
   - Font family matches brand typography
   - Tooltips styled with shadcn/ui popover patterns
   - Responsive: readable on mobile (simplify labels, adjust aspect ratio)
   - Accessible: colorblind-friendly palette, aria labels, keyboard navigation

5. **Component structure:**
   ```
   packages/ui/src/components/charts/
   ├── [chart-name].tsx           # Chart component with ChartContainer
   ├── [chart-name].stories.tsx   # Storybook with sample data
   └── index.ts                   # Barrel export
   ```

6. **Document the chart:** Add to `docs/05-Design/Components/` via _inbox/

## Validation

- [ ] Uses shadcn/ui ChartContainer and ChartConfig
- [ ] Colors from design token chart palette
- [ ] Responsive: works on mobile
- [ ] Accessible: aria labels, keyboard nav, colorblind-friendly
- [ ] TypeScript: chart data interface typed
- [ ] Loading state: skeleton while data fetches
- [ ] Empty state: message when no data
