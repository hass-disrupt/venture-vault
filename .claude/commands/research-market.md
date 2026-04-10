Deep market research using parallel.ai MCP.

## Context

Read `docs/CLAUDE.md` for vault rules. Read `docs/01-Concept/` for existing venture context.

## Instructions

1. **Gather context:** Read `docs/01-Concept/Problem.md`, `docs/01-Concept/Solution.md`, and `docs/01-Concept/Market-Landscape.md` if they exist.

2. **Use parallel.ai MCP** to research:
   - Total Addressable Market (TAM) with sources and methodology
   - Serviceable Addressable Market (SAM) — realistic segment
   - Serviceable Obtainable Market (SOM) — 3-year capture estimate
   - Market growth rate and key drivers
   - Regulatory or macro factors affecting the space
   - Adjacent markets and expansion opportunities

3. **Use the template:** Copy `docs/_templates/concept/market-landscape.md`, fill in all sections.

4. **Submit to vault:** Create `docs/_inbox/YYYY-MM-DD-[agent-slug]-market-research/` with:
   - `submission.yaml` → target: `01-Concept/Market-Landscape.md`
   - The completed market landscape document
   - A `sources.md` with all parallel.ai citations

5. **Update research folder:** Also create a detailed research doc using `docs/_templates/concept/market-landscape.md` and submit with target: `14-Research/Market/YYYY-MM-DD-market-sizing/`

## Validation

- [ ] TAM/SAM/SOM figures include methodology and sources
- [ ] Market growth rate cited with timeframe
- [ ] All parallel.ai sources documented
- [ ] Submitted to _inbox/ with correct submission.yaml
