Research UI patterns for specific components or flows using refero.design MCP.

## Context

Read `docs/CLAUDE.md` for vault rules. Read `docs/05-Design/Design-System/` for our component library and tokens.

## Instructions

1. **Identify the pattern need:** What component, flow, or interaction are you researching? (e.g., onboarding wizard, data table, dashboard layout, pricing page)

2. **Use refero.design MCP** to research patterns:
   - Search for the specific UI pattern across industries
   - Compare approaches: how do 10+ products solve this?
   - Identify common patterns vs. innovative approaches
   - Note accessibility considerations for each pattern
   - Evaluate mobile/responsive behavior

3. **Analyze against our stack:**
   - Which patterns are achievable with shadcn/ui components?
   - What custom components would be needed?
   - Which patterns work well with Tailwind CSS utility classes?
   - Are there motion/animation patterns that suit motion.dev?
   - Any data visualization patterns for recharts/chart components?

4. **Produce pattern recommendation:**
   - **Recommended pattern** with rationale
   - **Alternative patterns** considered and why they were deprioritized
   - **Component mapping** — which shadcn/ui components implement this
   - **Interaction spec** — hover states, transitions, loading states
   - **Responsive behavior** — mobile, tablet, desktop variations

5. **Submit to vault:** Save pattern research to `docs/05-Design/Components/` or `docs/05-Design/User-Flows/` via _inbox/

## Validation

- [ ] At least 5 pattern examples researched
- [ ] Recommendation maps to our shadcn/ui + Tailwind stack
- [ ] Responsive behavior documented
- [ ] Accessibility considerations noted
- [ ] All refero.design sources documented
