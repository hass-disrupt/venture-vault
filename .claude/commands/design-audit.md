Audit existing UI against brand guidelines and design tokens using refero.design MCP.

## Context

Read `docs/CLAUDE.md` for vault rules. Read `docs/09-Brand/` and `docs/05-Design/Design-System/`.

## Instructions

1. **Gather references:**
   - Brand guidelines from `docs/09-Brand/Brand-Guidelines.md`
   - Design tokens from `docs/05-Design/Design-System/tokens.md`
   - Component specs from `docs/05-Design/Design-System/component-specs.md`
   - Color palette from `docs/09-Brand/Color-Palette.md`
   - Typography from `docs/09-Brand/Typography.md`

2. **Use refero.design MCP** to:
   - Find examples of our brand archetype executed well in UI
   - Compare our current UI patterns against brand-consistent reference designs
   - Identify where our UI diverges from brand guidelines
   - Find examples of how similar brands handle specific components

3. **Audit checklist:**
   - [ ] Colors match brand palette (no off-brand hex values)
   - [ ] Typography uses correct font stack and scale
   - [ ] Spacing follows the design token grid
   - [ ] Icons are consistent in style and weight
   - [ ] Illustrations/imagery match brand tone
   - [ ] Micro-interactions align with brand personality (e.g., playful vs. professional)
   - [ ] Accessibility passes WCAG 2.1 AA for brand colors
   - [ ] Dark mode tokens maintain brand identity

4. **Produce audit report:**
   - Compliance summary (% on-brand vs. off-brand)
   - Per-page or per-component findings
   - Specific fixes with before/after token mappings
   - Priority: P0 (breaks brand) → P1 (inconsistent) → P2 (could be better)

5. **Submit to vault:** Save to `docs/05-Design/` via _inbox/

## Validation

- [ ] All brand guidelines checked against current UI
- [ ] Token mismatches identified with correct values
- [ ] Prioritized fix list with specific file/component references
- [ ] Accessibility issues flagged
