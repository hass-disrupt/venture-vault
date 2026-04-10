Competitor teardown using parallel.ai MCP.

## Context

Read `docs/CLAUDE.md` for vault rules. Read `docs/01-Concept/Competitor-Analysis.md` if it exists.

## Instructions

1. **Gather context:** Read existing competitor analysis, ICPs, and solution docs from `docs/01-Concept/`.

2. **Use parallel.ai MCP** to research each competitor:
   - Company overview (founding, funding, team size, revenue estimates)
   - Product features — complete feature matrix
   - Pricing model and tiers
   - Go-to-market strategy (channels, messaging, positioning)
   - Strengths and weaknesses
   - Customer sentiment (reviews, NPS signals, social mentions)
   - Technology stack (if detectable)
   - Recent news, launches, pivots

3. **Classify competitors:**
   - **Direct:** Same problem, same audience
   - **Indirect:** Same problem, different audience (or vice versa)
   - **Adjacent:** Could pivot into our space

4. **Identify gaps:** Where do ALL competitors fall short? This informs our positioning.

5. **Use the template:** Copy `docs/_templates/concept/competitor-analysis.md`, fill all sections.

6. **Submit to vault:** Create `docs/_inbox/YYYY-MM-DD-[agent-slug]-competitor-teardown/` with:
   - `submission.yaml` → target: `01-Concept/Competitor-Analysis.md`
   - The completed competitor analysis
   - A `sources.md` with all parallel.ai citations

7. **Also submit detailed research:** Target: `14-Research/Competitor/YYYY-MM-DD-competitor-landscape/`

## Validation

- [ ] At least 5 competitors analyzed (direct + indirect)
- [ ] Feature matrix includes our product for comparison
- [ ] Pricing comparison table included
- [ ] Gap analysis identifies at least 3 unmet needs
- [ ] All parallel.ai sources documented
- [ ] Submitted to _inbox/ with correct submission.yaml
