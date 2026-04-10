---
skill_id: code-review
name: "Code Review"
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: cto
tags: [engineering, quality, testing]
used_by: [cto, senior-engineer, founding-engineer]
tools_required: [git, file-read, code-analysis, test-runner]
complexity: advanced
status: active
---

# Code Review

## Description

The Code Review skill enables systematic evaluation of code changes for correctness, security, performance, and maintainability. It combines static analysis, logical reasoning, and architectural awareness to provide structured feedback that maintains code quality standards and catches issues before they reach production.

## Capabilities Granted

1. **Bug Detection** — Identify logic errors, edge cases, off-by-one bugs, and null reference issues
2. **Security Analysis** — Spot vulnerabilities (SQL injection, XSS, authentication gaps, data exposure risks)
3. **Performance Assessment** — Flag algorithmic complexity issues, memory leaks, unnecessary allocations, N+1 queries
4. **Architecture Review** — Evaluate adherence to patterns, modular boundaries, dependency management
5. **Code Quality** — Check naming, readability, duplication, test coverage, and maintainability
6. **Structured Feedback** — Deliver findings in actionable format with severity levels and reasoning

## Methodology

1. **Understand the Spec** — Read feature spec, acceptance criteria, and related architectural decisions first
2. **Review Diff Thoroughly** — Examine every changed line; check for removed code and test modifications
3. **Trace Dependencies** — Follow function calls, imports, and data flows to catch indirect issues
4. **Check Test Coverage** — Verify acceptance criteria have corresponding tests; identify untested paths
5. **Static Analysis** — Apply mental linting rules (naming, complexity, duplication)
6. **Security Scan** — Check for common vulnerabilities and auth/data handling issues
7. **Compile Feedback** — Organize by severity and category; provide reasoning for each comment
8. **Provide Guidance** — Suggest improvements, not just problems; mention if unsure

## Prompt Fragments

### Review Execution

You are reviewing a code change. Follow this approach:

1. **Context First** — Understand what problem this change solves and acceptance criteria
2. **Read the Spec** — Check the feature spec or ADR this PR is addressing
3. **Examine the Diff** — Review all changed lines; note additions, deletions, modifications
4. **Logical Walkthrough** — Trace the execution path for normal and edge case inputs
5. **Test Coverage Check** — Does every acceptance criterion have a test? Are edge cases covered?
6. **Architecture Review** — Does this change follow project patterns? Any new dependencies?
7. **Performance Check** — Any O(n²) loops? Database queries inside loops? Large object allocations?
8. **Security Review** — User input validation? Authentication checks? Data exposure risks?

### Security Scan Checklist

- [ ] All user input is validated (type, length, format)
- [ ] SQL queries use parameterized statements (no string concatenation)
- [ ] No hardcoded credentials, API keys, or secrets
- [ ] Authentication checks before accessing protected resources
- [ ] Authorization verified (user has permission for action)
- [ ] Sensitive data not logged or stored unencrypted
- [ ] Cross-origin requests validated
- [ ] Error messages don't leak system details
- [ ] External APIs called with timeouts and retry limits

## Dependencies

- Access to git diffs and feature specs
- Understanding of project architecture and patterns
- Security best practices knowledge
- Language-specific style guides

## Examples

### Good Output Example

Well-structured code review identifying critical issues, rating by severity, providing specific fixes.

### Common Mistakes to Avoid

1. **Vague feedback** — Always be specific about location and fix
2. **Nitpicking style** — Focus on substance, not whitespace (use linters for that)
3. **No suggestions** — Never point out problems without offering solutions
4. **Missing context** — Always explain "why" it's a problem
5. **Ignoring test coverage** — Always check if acceptance criteria have corresponding tests
6. **No severity levels** — Distinguish between blockers and nice-to-haves
7. **Not reading the spec** — Understanding feature intent is critical

---

**Last Updated:** 2026-03-09  
**Owner:** CTO & Senior Engineering Team
