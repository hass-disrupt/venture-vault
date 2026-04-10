---
title: Validation Workspace
status: approved
version: "1.0"
created: 2026-03-12
updated: 2026-03-12
owner: CPO
tags: [validation, experiments, hypothesis, evidence]
---

# Validation Workspace

Consolidated workspace for all validation experiments — landing page tests, waitlists, pre-sales, demand testing, and any other hypothesis-driven validation.

## Why This Exists

Validation artifacts naturally scatter across the vault: customer interviews in `14-Research/Customer/`, pre-sale data in `10-Sales/`, feature validation in `04-Product/PRDs/`. This folder consolidates the **hypothesis → experiment → evidence → decision** loop in one place, close to the concept context it informs.

## Structure

```
Validation/
├── README.md              # This file — hypothesis tracker and index
├── Experiments/           # One folder per experiment
│   └── YYYY-MM-DD-hypothesis-slug/
│       ├── hypothesis.md  # What we believe, how we'll test it, success criteria
│       ├── results.md     # Raw data, metrics, observations
│       └── decision.md    # Go/No-go decision with rationale
└── Evidence/              # Supporting artifacts (waitlist data, receipts, screenshots)
    └── YYYY-MM-DD-slug.md
```

## Experiment Lifecycle

```
1. HYPOTHESIS  → Define what you believe and how you'll test it
2. DESIGN      → Set up the experiment (landing page, waitlist, pre-sale offer)
3. RUN         → Collect data over the defined period
4. ANALYZE     → Document results in results.md
5. DECIDE      → Go/No-go/Pivot in decision.md with rationale
```

## Naming Conventions

- Experiment folders: `YYYY-MM-DD-hypothesis-slug/` (date experiment started)
- Evidence files: `YYYY-MM-DD-slug.md` (date evidence collected)
- Hypothesis slugs should be descriptive: `smb-willingness-to-pay`, `landing-page-conversion`, `waitlist-demand-signal`

## Experiment Types

| Type | What It Validates | Example |
|------|-------------------|---------|
| Landing page test | Messaging resonance, conversion | "Does our value prop convert at >5%?" |
| Waitlist | Demand signal | "Will 500 people sign up in 2 weeks?" |
| Pre-sale | Willingness to pay | "Will 10 customers pay $X before we build?" |
| Demand testing | Market pull | "Do search volumes support this niche?" |
| Prototype test | Usability, desirability | "Can users complete the core flow unassisted?" |
| Concierge MVP | Solution fit | "Will users pay for this if we do it manually?" |

## Cross-References

- Customer validation interviews → `14-Research/Customer/`
- Market sizing that informs hypotheses → `14-Research/Market/`
- Pre-sale pipeline tracking → `10-Sales/Pipeline/`
- Feature specs informed by validation → `04-Product/PRDs/`
- Jobs-to-be-Done driving hypotheses → `01-Concept/JTBD.md`

## Rules

1. **Every experiment starts with a hypothesis.** No experiment folder without `hypothesis.md`.
2. **Every experiment ends with a decision.** Even "inconclusive" is a decision — document the rationale.
3. **Evidence is immutable.** Once collected, evidence files are not edited. New evidence gets a new dated file.
4. **Link back to the experiment from downstream docs.** If a PRD was greenlit because of a validation experiment, the PRD should reference the experiment's `decision.md`.
