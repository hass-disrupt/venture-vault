---
skill_id: code-review
test_type: evaluation
created: 2026-03-09
updated: 2026-03-09
owner: cto
status: active
---

# Code Review Skill — Evaluation Scenarios

## Scenario 1: Bug Detection & Logical Reasoning

**Given:** A code change implementing user authentication with a subtle off-by-one error in token expiration logic and a null reference vulnerability

**When:** The agent reviews the code thoroughly

**Then:** The output should:

- [ ] Identify the off-by-one error in timestamp comparison logic (e.g., `>` vs `>=`)
- [ ] Explain why it's a bug (users locked out early, or session extends too long)
- [ ] Flag the null reference vulnerability (accessing field without null check)
- [ ] Note the security implication (auth bypass or crash)
- [ ] Provide specific code fixes, not just "check for null"
- [ ] Trace the execution path to show how the bug manifests
- [ ] Severity correctly rated as Critical for security issues
- [ ] Suggest test cases that would have caught the bug

**Success Criteria:** A senior engineer reading the review would immediately understand the issue and how to fix it.

---

## Scenario 2: Security & Auth Review

**Given:** A PR implementing an API endpoint that allows users to export their data with potential security gaps

**When:** The agent performs a security-focused review

**Then:** The output should:

- [ ] Check that user identity is validated (not using passed-in user ID without verification)
- [ ] Verify authorization (user can only export their own data, not others')
- [ ] Identify any SQL injection risks (if using raw queries)
- [ ] Check for data exposure (sensitive fields included? logged? cached?)
- [ ] Note timeout/rate limiting (prevent DOS attacks via large exports)
- [ ] Flag error messages that might leak system info
- [ ] Check if results are encrypted in transit
- [ ] Consider GDPR/compliance implications
- [ ] At least 2 security issues should be found and rated Critical or High

**Success Criteria:** A security audit would not find additional issues that the code review missed.

---

## Scenario 3: Comprehensive Assessment

**Given:** A complete feature PR (200+ lines) with test coverage, architectural considerations, and various quality dimensions

**When:** The agent reviews the entire change

**Then:** The output should:

- [ ] Identify 3-5 substantive issues (bugs, perf, security, architecture)
- [ ] Verify all acceptance criteria have corresponding tests
- [ ] Check adherence to project patterns and conventions
- [ ] Identify performance concerns if they exist
- [ ] Note any new dependencies with justification needed
- [ ] Comment on code organization and readability
- [ ] Highlight what was done well (encourage good practices)
- [ ] Provide clear recommendation (Approve / Request Changes / Comment)
- [ ] Issues are correctly prioritized by severity and impact
- [ ] Feedback is actionable (specific locations, examples, suggestions)

**Success Criteria:** The PR author could implement all feedback without asking clarifying questions, and the resulting code would be production-ready.

---

**Last Updated:** 2026-03-09
