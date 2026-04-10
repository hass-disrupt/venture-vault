# Husky Git Hooks for Venture Vault

This directory contains Git hooks for the Venture Vault Turborepo monorepo. These hooks enforce documentation, code quality, and commit discipline standards across the entire project.

## Overview

Husky is a tool that makes it easy to use Git hooks. Every time you commit, these hooks automatically validate your changes against the project's rules.

**Location:** `.husky/`  
**Version:** Husky v9+  
**Scope:** All commits to this repository

## Installed Hooks

### 1. `pre-commit` — Primary validation hook

Runs before each commit to enforce Venture Vault standards. This is the most comprehensive hook.

#### Rules Enforced

##### Rule 1: Changelog Requirement
- **Trigger:** Any changes to `docs/specs/features/` or `apps/`
- **Requirement:** Must stage `docs/04-Product/CHANGELOG.md`
- **Error Message:** Displays which files changed and reminds to add to CHANGELOG
- **Why:** Every feature spec and code change must be documented in the changelog for visibility

**Example:**
```bash
# This will FAIL:
git add docs/specs/features/new-feature.md
git add apps/web/components/NewComponent.tsx
git commit -m "[impl] Add new component"

# This will PASS:
git add docs/specs/features/new-feature.md
git add apps/web/components/NewComponent.tsx
git add docs/04-Product/CHANGELOG.md  # Required!
git commit -m "[impl] Add new component"
```

##### Rule 2: Environment Variable Registry
- **Trigger:** New `process.env.VARIABLE_NAME` references in code
- **Requirement:** Variable must be documented in `docs/06-Architecture/Environment/Registry.md`
- **Error Message:** Lists undocumented variables and shows where to register them
- **Why:** All environment variables must be centrally documented for deployment safety

**Example:**
```bash
# This will FAIL:
# In apps/web/lib/api.ts, you reference: process.env.STRIPE_SECRET_KEY
# But STRIPE_SECRET_KEY is not in docs/06-Architecture/Environment/Registry.md
git add apps/web/lib/api.ts
git commit -m "[impl] Add Stripe integration"

# This will PASS:
# First, add to Environment Registry
git add docs/06-Architecture/Environment/Registry.md  # Added STRIPE_SECRET_KEY entry
git add apps/web/lib/api.ts
git commit -m "[impl] Add Stripe integration"
```

##### Rule 3: Commit Message Discipline
- **Trigger:** Every commit (checked during pre-commit)
- **Requirements:**
  - `[spec]` commits: **Cannot** include implementation files (`apps/`)
  - `[test]` commits: **Cannot** include non-test files
  - `[impl]` commits: Warns if no tests or specs are present (soft check, doesn't block)
- **Error Message:** Explains the violation and how to fix it
- **Why:** Keeping specs, tests, and implementations in separate commits makes history clear and reviewable

**Example of violations:**
```bash
# This FAILS - [spec] includes implementation:
git add docs/specs/features/auth.md
git add apps/web/lib/auth.ts
git commit -m "[spec] Add auth specification and implementation"

# This PASSES - [spec] is separate from [impl]:
git add docs/specs/features/auth.md
git commit -m "[spec] Add auth specification"
git add apps/web/lib/auth.ts
git commit -m "[impl] Implement authentication"

# This FAILS - [test] includes non-test files:
git add apps/web/lib/auth.ts
git add apps/web/lib/auth.test.ts
git commit -m "[test] Add auth tests"

# This PASSES - [test] is separate:
git add apps/web/lib/auth.ts
git commit -m "[impl] Implement authentication"
git add apps/web/lib/auth.test.ts
git commit -m "[test] Add auth tests"
```

##### Rule 4: lint-staged
- **Trigger:** Every commit
- **Requirement:** All staged files must pass linting and formatting
- **Behavior:** Runs `lint-staged` configuration if available
- **Why:** Ensures code quality and consistency across the monorepo

#### Output Example

```
Running pre-commit checks...

→ Running lint-staged...
  ✓ Successfully linted 3 files

✓ All pre-commit checks passed
```

#### Failure Example

```
Running pre-commit checks...

✗ VIOLATION: Spec or implementation changes detected
→ docs/specs/features/ or apps/ have changes
→ But docs/04-Product/CHANGELOG.md is NOT staged
→ Stage the CHANGELOG with: git add docs/04-Product/CHANGELOG.md
→ Add an entry describing this change

Pre-commit hook failed. Fix violations above and try again.
To bypass (emergency only): git commit --no-verify
```

---

### 2. `commit-msg` — Message validation hook

Runs before the commit is created to validate the message format.

#### Rules Enforced

##### Rule 1: Valid Prefix
- **Requirement:** Message must start with one of these prefixes: `[spec]`, `[test]`, `[impl]`, `[fix]`, `[refactor]`, `[explore]`, `[docs]`, `[chore]`
- **Error Message:** Lists all valid prefixes with descriptions
- **Why:** Consistent prefix format makes commit history searchable and meaningful

**Valid examples:**
```
[spec] Define API contract for user endpoints
[impl] Add user authentication middleware
[test] Add unit tests for auth service
[fix] Correct timezone handling in date picker
[refactor] Extract shared form validation logic
[explore] Prototype new dashboard layout
[docs] Update deployment guide
[chore] Update dependencies to latest versions
```

**Invalid examples:**
```
Add user authentication
implement feature X
bugfix: wrong date
Fix #123
```

##### Rule 2: First Line Length
- **Requirement:** First line must be under 100 characters
- **Error Message:** Shows character count and the limit
- **Why:** Keep commit messages concise; use body for detailed explanation

**Valid:**
```
[impl] Add user authentication flow

This implements the login/signup flow using OAuth2. Includes:
- Login and signup forms
- Email verification
- Password reset flow

Closes #456
```

**Invalid (first line too long):**
```
[impl] Add user authentication flow including login signup email verification and password reset using OAuth2 provider integration
```

##### Rule 3: Common Mistakes Detection
- **Check:** Warns if commit includes WIP, TODO, FIXME, or XXX markers
- **Behavior:** Warning only (doesn't block)
- **Why:** Prevents accidentally committing incomplete work

**Example:**
```
✗ Invalid commit message format

Your message:
  [impl] WIP Add user authentication

⚠ WARNING: Commit message contains WIP/TODO/FIXME markers
→ Resolve these before committing
```

#### Output Example

```
Validating commit message...
✓ Commit message is valid
```

#### Failure Example

```
Validating commit message...

✗ Invalid commit message format

Your message:
  Add authentication feature

Commit messages must start with a valid prefix:
  [spec]     - Specification/documentation change
  [test]     - Test additions or updates
  [impl]     - Implementation/code changes
  [fix]      - Bug fix
  [refactor] - Code refactoring without behavior change
  [explore]  - Experimental work (not for production)
  [docs]     - Documentation-only changes
  [chore]    - Maintenance, config, dependencies

Example:
  [impl] Add user authentication flow
  [spec] Document API endpoint for user login
  [test] Add tests for authentication middleware

Commit message validation failed.
To bypass (emergency only): git commit --no-verify
```

---

### 3. `_/husky.sh` — Utilities and helper functions

This is not a hook itself, but a library of reusable functions for other hooks.

**Contents:**
- Color and formatting utilities (`echo_error`, `echo_success`, etc.)
- Git utilities (`get_staged_files`, `get_unstaged_files`, etc.)
- File type checking (`is_test_file`, `is_spec_file`, etc.)
- Validation utilities (`require_command`, `require_file`, etc.)
- Commit discipline helpers (`get_commit_prefix`, `validate_commit_prefix`, etc.)

**Usage in other hooks:**
```bash
#!/bin/sh
source ./.husky/_/husky.sh

echo_success "Hook started"
STAGED=$(get_staged_files)
echo_section "Checking files..."
```

---

## File Locations Reference

| Hook | Purpose | Scope |
|------|---------|-------|
| `.husky/pre-commit` | Validates specs, env vars, commit discipline, linting | Before commit creation |
| `.husky/commit-msg` | Validates message format and prefixes | Before commit creation |
| `.husky/_/husky.sh` | Shared utilities and helper functions | Sourced by other hooks |

---

## Commit Prefix Guide

Choose the prefix that matches your change:

### `[spec]` — Specifications and documentation
Use for:
- New feature specifications in `docs/specs/features/`
- ADRs (Architecture Decision Records)
- API contract definitions
- Design system updates
- Any docs-only changes

**Example:**
```
[spec] Define user authentication endpoints
[spec] Add ADR for database migration strategy
```

### `[impl]` — Implementation and code changes
Use for:
- New features or functions
- Bug implementations
- Code improvements
- Component development
- Library updates

**Example:**
```
[impl] Add user login endpoint
[impl] Create reusable form validation hook
```

### `[test]` — Tests and test coverage
Use for:
- Unit tests
- Integration tests
- E2E tests
- Test utilities and fixtures

**Example:**
```
[test] Add tests for authentication middleware
[test] Increase coverage for API endpoints
```

### `[fix]` — Bug fixes
Use for:
- Fixing bugs or regressions
- Patching security issues
- Correcting logic errors

**Example:**
```
[fix] Correct timezone handling in date picker
[fix] Prevent XSS in rich text editor
```

### `[refactor]` — Code improvements without behavior change
Use for:
- Refactoring code structure
- Improving readability
- Optimizing performance
- Extracting shared logic
- Simplifying logic

**Example:**
```
[refactor] Extract shared form validation logic
[refactor] Simplify complex conditional logic
```

### `[explore]` — Experimental or prototype work
Use for:
- POCs and prototypes
- Research and spikes
- Experimental branches
- **Not for production**

**Example:**
```
[explore] Test new React patterns for data fetching
[explore] Prototype WebSocket-based sync
```

### `[docs]` — Documentation changes only
Use for:
- README updates
- Guide updates
- Comment improvements
- Documentation site changes
- Any non-code documentation

**Example:**
```
[docs] Update deployment guide
[docs] Add inline comments to complex algorithm
```

### `[chore]` — Maintenance, dependencies, build config
Use for:
- Dependency updates
- Build configuration changes
- CI/CD configuration
- Tooling updates
- Non-functional changes

**Example:**
```
[chore] Update dependencies to latest versions
[chore] Configure ESLint rules
```

---

## Bypassing Hooks (Emergency Only)

**For pre-commit hook:**
```bash
git commit --no-verify
```

**For commit-msg hook:**
```bash
git commit --no-verify
```

**For both hooks:**
```bash
git commit --no-verify
```

**IMPORTANT:** Only use `--no-verify` in genuine emergencies (e.g., critical hotfix, emergency rollback). Bypassing hooks defeats quality checks and should be logged/reviewed.

---

## Troubleshooting

### "Pre-commit hook failed. Fix violations above and try again."

**Solution:** Read the error message carefully. It will tell you exactly what's wrong:
- Missing CHANGELOG update → Add the file and document your change
- Undocumented environment variable → Register it in the Environment Registry
- Wrong commit discipline → Split into separate commits
- Lint failure → Fix the linting errors in the affected files

### "Invalid commit message format"

**Solution:** Your commit message must start with a valid prefix. Examples:
```
# Before: ✗
git commit -m "Add authentication"

# After: ✓
git commit -m "[impl] Add authentication"
```

### "lint-staged not found"

**Solution:** This is just a warning. lint-staged is optional. If you want to enable it:
```bash
npm install -D lint-staged
```

Then configure in `package.json`:
```json
{
  "lint-staged": {
    "*.{js,ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.md": ["prettier --write"]
  }
}
```

### "First line too long (124 chars, max 100)"

**Solution:** Shorten your commit message's first line to under 100 characters:
```
# Before: ✗ (124 chars)
[impl] Add user authentication flow including login signup email verification and password reset

# After: ✓ (63 chars)
[impl] Add user authentication flow
```

Use the message body for details:
```
[impl] Add user authentication flow

This implements the login/signup flow using OAuth2. Includes:
- Login and signup forms
- Email verification
- Password reset flow
```

### Hooks not running at all

**Solution:** Ensure Husky is installed:
```bash
npm install husky --save-dev
npx husky install
```

---

## Configuration

### Customizing hook behavior

Edit the hook files directly:
- `.husky/pre-commit` — Modify validation rules
- `.husky/commit-msg` — Modify message validation
- `.husky/_/husky.sh` — Add utility functions

### Disabling hooks globally (not recommended)

```bash
# Disable all hooks temporarily
husky uninstall

# Re-enable later
npx husky install
```

### Environment variables

Hooks can use `.env.local` for configuration:
```bash
# .env.local
SKIP_PRECOMMIT_CHECKS=false
SKIP_LINT_STAGED=false
```

---

## Architecture and Design

### Why these specific rules?

1. **Changelog requirement** ensures every change is documented and visible to stakeholders
2. **Environment variable registry** centralizes secrets and config for deployment safety
3. **Commit discipline** makes history readable and allows selective cherry-picking
4. **lint-staged** catches quality issues before they enter the codebase

### Integration with Venture Vault

These hooks align with the Venture Vault documentation system:
- Specs in `docs/specs/` → Pre-commit validates CHANGELOG
- Environment vars in `docs/06-Architecture/` → Pre-commit validates registry
- Commit messages → Align with architectural decision-making

---

## See Also

- **Husky Documentation:** https://typicode.github.io/husky/
- **Venture Vault Structure:** `/docs/Venture-Vault-Structure-Proposal.md`
- **Environment Registry:** `/docs/06-Architecture/Environment/Registry.md`
- **Changelog:** `/docs/04-Product/CHANGELOG.md`
- **Commit Message Guide:** Best practices in our CONSTITUTION.md

---

**Last Updated:** 2026-03-09  
**Maintained by:** Development team  
**Review frequency:** Every quarter or when architecture changes
