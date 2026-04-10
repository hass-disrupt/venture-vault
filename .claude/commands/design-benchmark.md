Benchmark design system against industry standards using refero.design MCP.

## Context

Read `docs/CLAUDE.md` for vault rules. Read `docs/05-Design/Design-System/` for our current design system.

## Instructions

1. **Gather our design system:** Read all files in `docs/05-Design/Design-System/`:
   - `tokens.md` — colors, typography, spacing, shadows
   - `component-specs.md` — component inventory and specs
   - `stack.md` — technology stack (shadcn, Tailwind, motion.dev, etc.)

2. **Use refero.design MCP** to benchmark:
   - **Color systems:** Compare our palette to industry leaders in our space. Are we using enough contrast? Are our semantic colors clear?
   - **Typography scales:** Compare our type scale to best-in-class products. Is our hierarchy readable?
   - **Spacing systems:** Compare our spacing scale to established design systems (Shopify Polaris, GitHub Primer, Radix)
   - **Component coverage:** Are we missing critical components that competitors have?
   - **Interaction patterns:** How do our hover/focus/active states compare?
   - **Dark mode readiness:** Do our tokens support light/dark themes?

3. **Score each dimension:**
   - 🟢 On par or better than industry standard
   - 🟡 Adequate but could improve
   - 🔴 Below standard — needs attention

4. **Produce benchmark report:**
   - Scorecard summary table
   - Detailed findings per dimension with refero.design examples
   - Prioritized improvement recommendations
   - Specific token/component changes needed

5. **Submit to vault:** Save to `docs/05-Design/Design-System/` via _inbox/ as a benchmark report

## Validation

- [ ] At least 5 competitor/reference design systems analyzed
- [ ] All dimensions scored with rationale
- [ ] Improvement recommendations are specific and actionable
- [ ] Token changes linked to our Tailwind config format
- [ ] All refero.design sources documented
