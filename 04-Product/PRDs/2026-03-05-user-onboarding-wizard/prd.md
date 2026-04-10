---
title: "PRD: User Onboarding Wizard"
status: draft
version: "1.0"
created: 2026-03-05
updated: 2026-03-09
owner: Product Manager
tags: [prd, product, onboarding, user-experience, growth]
---

# Product Requirement Document: User Onboarding Wizard

## Overview

This PRD describes the interactive onboarding wizard that new users complete after signing up. The wizard guides users through workspace setup, team invitations, and feature discovery in ~5 minutes.

**Goal**: Increase day-30 retention by 20% and reduce time-to-first-action by 40%.

## Problem Statement

Currently, new users land on an empty dashboard with no guidance. This results in:
- 35% of users not completing any action in their first session
- 45% of signups churning within 7 days
- Support team fielding "How do I get started?" emails

The onboarding wizard addresses:
1. **Orientation**: Explain core product features
2. **Setup**: Collect necessary configuration (workspace name, team size)
3. **Team**: Invite first team members to increase stickiness
4. **Activation**: Guide user to first meaningful action (e.g., create a project)

## User Flows

### Happy Path (5 minutes)

```
Sign Up/Login
    ↓
[Step 1] Welcome & Feature Overview (60s)
    ↓
[Step 2] Workspace Setup (90s)
    ├─ Workspace name
    ├─ Company size
    └─ Role
    ↓
[Step 3] Invite Team Members (120s)
    ├─ Email list input
    ├─ Bulk invite preview
    └─ Send invitations
    ↓
[Step 4] Quick Actions (120s)
    ├─ Create first project
    ├─ Add team members
    └─ Explore templates
    ↓
Dashboard (activated)
```

### Skip Path

Users can skip at any step:
- Skip feature overview → go to setup
- Skip team invite → go to dashboard
- Skip quick actions → go to dashboard

### Resume Path

Users can resume interrupted wizard:
- Closing wizard shows "Resume later" CTA
- Sidebar prompt if user has incomplete setup
- Email prompt after 24 hours if not completed

## Requirements

### Functional Requirements

**FR1: Feature Overview Step**
- [ ] Animated carousel (3 slides) showing core features
- [ ] Estimated time: 60 seconds
- [ ] "Next" button, "Skip" link

**FR2: Workspace Setup Step**
- [ ] Input: Workspace name (required, max 50 chars)
- [ ] Input: Company size (dropdown: 1-10, 11-50, 51-250, 250+)
- [ ] Input: Role (dropdown: Founder, Manager, Engineer, Designer, Other)
- [ ] Validation on all fields
- [ ] "Next" button progresses, "Back" returns to previous step

**FR3: Team Invitation Step**
- [ ] Textarea for email addresses (comma/newline separated)
- [ ] Real-time email validation
- [ ] Preview of invitations before sending
- [ ] "Send Invitations" button
- [ ] Skip option ("I'll do this later")
- [ ] Tracks sent invitations for monitoring

**FR4: Quick Actions Step**
- [ ] 3 card options:
  1. Create first project
  2. Create first team/channel
  3. Customize workspace settings
- [ ] Each card links to relevant feature
- [ ] "Complete Onboarding" button

**FR5: Persistence**
- [ ] Save progress to database (allow resume)
- [ ] Mark onboarding complete in `users` table
- [ ] Disable wizard for users who completed onboarding

### Non-Functional Requirements

**NFR1: Performance**
- [ ] Page load: <500ms
- [ ] Image optimization (lazy-loaded carousel images)
- [ ] No layout shift during step transitions

**NFR2: Analytics**
- [ ] Track step completion rate (Target: >80% by Step 2, >65% by Step 3)
- [ ] Track time per step
- [ ] Track skip rate per step
- [ ] Track team invitations sent

**NFR3: Accessibility**
- [ ] WCAG 2.1 Level AA compliant
- [ ] Keyboard navigation (Tab through all inputs)
- [ ] Screen reader support (Aria labels)
- [ ] Focus indicators visible

## Design

### Component Structure

```
OnboardingWizard
├── Header (progress indicator: Step X of 4)
├── Content Area
│   ├── Step1_Overview
│   ├── Step2_WorkspaceSetup
│   ├── Step3_TeamInvite
│   └── Step4_QuickActions
└── Footer (Previous/Next/Skip buttons)
```

### Visual Design

- Design tokens: See `05-Design/Design-System/tokens.md`
- Component: shadcn/ui Card, Button, Input, Select
- Animations: motion.dev transitions (fade-in, slide-up on step change)
- Progress bar: Top of modal showing visual progress (4 steps)

## Acceptance Criteria

- [ ] All 4 steps render correctly
- [ ] Form validation works on all inputs
- [ ] Users can progress, skip, and resume onboarding
- [ ] Team invitations send successfully and emails are received
- [ ] Analytics events fire correctly (Segment/Amplitude)
- [ ] Mobile responsive (tested on iPhone 12+)
- [ ] Accessibility audit passes (WAVE, axe DevTools)
- [ ] Performance meets targets (Lighthouse score >90)
- [ ] 80%+ of new users complete Steps 1-2
- [ ] Day-7 retention increases by 10%+ compared to control group

## Success Metrics

| Metric | Baseline | Target | Timeline |
|--------|----------|--------|----------|
| Step completion rate (Step 4) | 35% | 65% | 30 days |
| Day-7 retention | 55% | 75% | 30 days |
| Time-to-first-action | 12 mins | 5 mins | 30 days |
| Team invitations per user | 0.3 | 2.0 | 60 days |
| Support tickets ("How do I start?") | 8/week | <2/week | 30 days |

## Timeline

- **Design**: 2 days
- **Development**: 5 days
- **QA/Polish**: 2 days
- **Launch**: Week of March 16
- **Analysis**: 30 days post-launch

## Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|-----------|
| Low completion rate | Growth impact | Medium | A/B test copy and visual design |
| Email bounce (invitations) | User frustration | Low | Validate emails with verification service |
| Mobile responsiveness issues | Lost mobile users | Low | Test early with devices |
| Team invitations not sent | Data issue | Low | Add retry logic and monitoring |

## Future Enhancements (Post-Launch)

- [ ] Template selection (choose workspace template: Sales, Engineering, Marketing)
- [ ] Advanced role/permission setup
- [ ] Zapier/integration setup for power users
- [ ] Video tutorials embedded in steps
- [ ] Personalization based on role/company size

## Related Documents

- `05-Design/Design-System/` — Component library and tokens
- `14-Research/User-Interviews/onboarding-research.md` — User research notes
- `specs/features/feature-03-onboarding.md` — Technical implementation spec

