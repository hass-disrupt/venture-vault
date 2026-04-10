---
skill: bulk-update-progress
command: /bulk-update-progress
version: "1.0"
status: active
created: 2026-03-09
updated: 2026-03-09
owner: Operations
tags: [skill, operations, planning, progress]
---

# Skill: Bulk Update Progress

Update progress across multiple issues and projects at once. Sync status, estimates, and timelines.

## When to Use

- Weekly progress update across entire project
- Project completion or cancellation
- Deadline changes affecting multiple issues
- Status change across many issues (e.g., all "ready" → "in-progress")

## What It Does

1. **Scans** all PLAN-XX-NNN files in a project
2. **Detects** status changes (ready → in-progress → blocked → done)
3. **Updates** _changes.md with progress summary
4. **Updates** _checkpoint.md with metrics
5. **Generates** weekly progress report

## Prerequisites

- Project folder: `07-Engineering/Planning/[project-slug]/`
- Issue files: `PLAN-XX-NNN.md` (with status field)
- Progress files: `_changes.md` and `_checkpoint.md` exist

## Steps

### Step 1: Scan Current Project Status

Read all PLAN files and tally statuses:

```bash
# Count issues by status
ready: 5
in-progress: 3
blocked: 1
done: 1
total: 10
```

Example scan output:

```yaml
project: user-authentication
scan_date: 2026-03-16
scan_summary:
  total_issues: 10
  statuses:
    ready: 2 (20%)
    in-progress: 5 (50%)
    blocked: 1 (10%)
    done: 2 (20%)
  story_points:
    ready: 6 pts
    in-progress: 22 pts
    blocked: 5 pts
    done: 17 pts (34% complete)
  by_phase:
    "Phase 1": 3/3 done (100%)
    "Phase 2": 2/4 in-progress (50%)
    "Phase 3": 0/3 ready (0%)
```

### Step 2: Identify Status Changes

Which issues changed status since last update?

Example:
```yaml
changes:
  - issue: PLAN-AUTH-001
    old_status: in-progress
    new_status: done
    completed_date: 2026-03-15
    actual_estimate: 5 pts (matches estimate)

  - issue: PLAN-AUTH-002
    old_status: ready
    new_status: in-progress
    started_date: 2026-03-16
    
  - issue: PLAN-AUTH-003
    old_status: in-progress
    new_status: blocked
    blocker: "Waiting on design approval from Design team"
    unblock_date: 2026-03-20 (estimated)
```

### Step 3: Update _changes.md

Progress file tracking all work history:

```markdown
---
project: user-authentication
last_updated: 2026-03-16
---

# Project Progress

## Current Status (as of 2026-03-16)

```
████████░░░░░░░░░░░░ 34% Complete (17/50 points)

Ready:      2 issues,  6 pts  (12%)
In Prog:    5 issues, 22 pts  (44%)
Blocked:    1 issue,   5 pts  (10%)
Done:       2 issues, 17 pts  (34%)
```

## This Week's Changes

### Issues Completed
- ✓ PLAN-AUTH-001: Set up authentication library (5 pts)
- ✓ PLAN-AUTH-004: Login page design (5 pts)

### Issues Started
- → PLAN-AUTH-002: Implement password hashing (3 pts)
- → PLAN-AUTH-005: Signup form (5 pts)
- → PLAN-AUTH-006: Password reset email (5 pts)

### Issues Blocked
- 🚫 PLAN-AUTH-003: Create session management
  - Blocker: Waiting on database schema approval
  - Unblock Date: 2026-03-20

## Velocity & Timeline

- Points Completed This Week: 10
- Points In Progress: 22
- Average Velocity: 8 pts/week
- Estimated Completion: 2026-04-15 (4 weeks)

## Risks & Notes

- Design approval is slow, blocking 1 issue
- Good progress in Phase 1 (100% complete)
- Phase 2 on track (50% in-progress)
- Phase 3 not started yet

## Next Week Focus

1. Resolve design blocker (AUTH-003)
2. Finish Phase 2 implementation
3. Start Phase 3 testing
```

### Step 4: Update _checkpoint.md

Milestone tracking and current metrics:

```yaml
---
project: user-authentication
checkpoint_date: 2026-03-16
---

# Project Checkpoint

## Milestones

| Milestone | Date | Status | Progress |
|-----------|------|--------|----------|
| Phase 1 Complete | 2026-03-20 | On Track | 100% (3/3) |
| Phase 2 Complete | 2026-04-10 | On Track | 50% (2/4) |
| Phase 3 Complete | 2026-04-30 | Not Started | 0% (0/3) |
| Final Review | 2026-05-07 | Planned | — |

## Metrics

```
Total Points:        50
Points Complete:     17 (34%)
Points In Progress:  22 (44%)
Points Blocked:      5 (10%)
Points Remaining:    6 (12%)

Burn-Down:
Week 1: 0  → 10 (+10)
Week 2: 10 → 17 (+7)
Trend: Velocity slightly declining, on pace
```

## Team Capacity

| Team Member | Capacity | Allocated | Utilization |
|-------------|----------|-----------|------------|
| Engineer 1 | 20 pts | 18 pts | 90% |
| Engineer 2 | 20 pts | 16 pts | 80% |
| Designer | 10 pts | 8 pts | 80% |
| **Total** | **50 pts** | **42 pts** | **84%** |

## Decision Log

- 2026-03-16: Deprioritized Phase 3 testing (moved to after Phase 2)
- 2026-03-10: Approved architecture decision for session management

## Next Review

📅 Date: 2026-03-23 (one week)
📋 Agenda: Phase 1 retrospective, Phase 2 progress review
```

### Step 5: Generate Weekly Report

Create or update summary report:

```markdown
# Weekly Progress Report: User Authentication Project
**Week of 2026-03-09 to 2026-03-16**

## Summary

Great week! Completed Phase 1 (100%) and made solid progress on Phase 2.
One blocker on session management waiting for design approval.

## Highlights

✓ **Phase 1 Complete (100%)**
- Authentication library set up and tested
- Password hashing implemented
- Ready to move to Phase 2

✓ **Phase 2 Progress (50%)**
- Login page design finalized
- Signup form validation logic implemented

🚫 **Blocked Items (1)**
- Session management blocked on design approval
- Expected unblock: 2026-03-20

## Metrics This Week

| Metric | Last Week | This Week | Change |
|--------|-----------|-----------|--------|
| % Complete | 24% | 34% | +10% |
| Points Done | 12 | 17 | +5 |
| Velocity | — | 10 pts | — |
| Blocked Issues | 0 | 1 | +1 |

## Timeline Status

- **Phase 1:** ✓ Complete (2026-03-09 → 2026-03-15)
- **Phase 2:** On track, finishing 2026-04-10
- **Phase 3:** Starting 2026-04-11, finishing 2026-04-30
- **Overall:** On schedule, completion 2026-05-07

## Blockers & Risks

1. **Design Approval Delay** (Medium Risk)
   - Issue: PLAN-AUTH-003 waiting on session design approval
   - Impact: 1 engineer idle if not unblocked soon
   - Mitigation: Follow up with design lead on 2026-03-18

## Next Week Goals

- [ ] Unblock PLAN-AUTH-003 (session management)
- [ ] Finish PLAN-AUTH-005 (signup form)
- [ ] Start PLAN-AUTH-008 (unit tests)
- [ ] Weekly team sync on progress

**Report Generated:** 2026-03-16 by Bulk Update Progress Skill
```

### Step 6: Commit Changes

```bash
git add 07-Engineering/Planning/[project-slug]/
git commit -m "[progress] Weekly update for user-auth project

Week of 2026-03-09 to 2026-03-16:
- Phase 1: 100% complete (3/3 issues)
- Phase 2: 50% in-progress (2/4 issues)
- Phase 3: Not started (0/3 issues)
- Overall: 34% complete (17/50 points)
- Velocity: 10 points/week
- Timeline: On track for 2026-05-07 completion

Issues completed: AUTH-001, AUTH-004
Issues started: AUTH-002, AUTH-005, AUTH-006
Issues blocked: AUTH-003 (design approval)

Co-Authored-By: Bulk Update Progress Skill <noreply@anthropic.com>"

git push
```

## Automated Execution (Optional)

If running on a schedule, automate weekly updates:

```yaml
# .github/workflows/weekly-progress-update.yml
name: Weekly Progress Update

on:
  schedule:
    - cron: '0 9 * * MON'  # Every Monday 9am

jobs:
  update:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run bulk-update-progress skill
        run: |
          npx ts-node skills/ops/bulk-update-progress.ts \
            --project user-authentication \
            --generate-report
      - name: Commit and push
        run: |
          git config user.name "Bulk Progress Bot"
          git commit -am "[progress] Automated weekly update"
          git push
```

## Common Mistakes

❌ **Don't:** Forget to update _checkpoint.md
✓ **Do:** Update both _changes.md AND _checkpoint.md

❌ **Don't:** Leave issues stuck "ready" for weeks
✓ **Do:** Move issues to in-progress or blocked promptly

❌ **Don't:** Ignore blockers, hoping they disappear
✓ **Do:** Track blockers, set unblock dates, notify team

❌ **Don't:** Update issue count without checking all files
✓ **Do:** Scan entire project folder for complete count

## Tips

1. **Weekly rhythm:** Update every Monday morning
2. **Velocity tracking:** Calculate actual points/week
3. **Blocker management:** Identify and resolve early
4. **Timeline confidence:** Adjust completion date if velocity changes
5. **Team comms:** Share weekly report in Slack

## Related Skills

- `/bulk-create-issues` — Create multiple issues at once
- `/create-issue` — Create single issue
- `/update-progress` — Template for progress updates

---

**Next:** Share weekly report with team. Plan next week at standup.

