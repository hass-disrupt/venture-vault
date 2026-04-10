---
title: "Root / Shared — Environment Variables"
status: draft
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CTO
tags: [environment, shared, monorepo, config]
---

# Root / Shared — Environment Variables

## Overview

Environment variables at the monorepo root and shared packages. These affect:
- Build pipeline and CI/CD
- Turbo cache and remote compute
- Node.js runtime defaults
- Package manager behavior

Variables are sourced from:
- **`.env.local`** (git-ignored, local development only)
- **CI/CD secrets** (GitHub Actions, Vercel, etc.)
- **System environment** (shell profile, Docker, etc.)

## Setup Instructions

1. **Local development**
   ```bash
   cp .env.example .env.local
   ```
   - Fill in CI/CD tokens if running builds locally
   - No secrets needed for normal development

2. **CI/CD configuration**
   - GitHub: Set secrets in repo Settings → Secrets and variables
   - Vercel: Set in Project Settings → Environment Variables
   - Docker: Build with `docker build --build-arg VAR=value`

## Variable Reference

### Node.js Runtime

| Variable | Type | Description | Where to Get | Required |
|----------|------|-------------|-------------|----------|
| `NODE_ENV` | Enum: `development` \| `production` \| `test` | Node.js runtime environment | Set automatically by build tools | ✓ REQ |
| `NODE_OPTIONS` | String | Additional Node.js CLI options | Custom if needed for memory limits | ○ OPT |

### Build & CI

| Variable | Type | Description | Where to Get | Required |
|----------|------|-------------|-------------|----------|
| `CI` | Boolean: `true` \| `false` | Indicates running in CI environment | Set automatically by CI/CD platform | ✓ REQ |

### Turbo (Monorepo Cache)

| Variable | Type | Description | Where to Get | Required |
|----------|------|-------------|-------------|----------|
| `TURBO_TOKEN` | Secret | Authentication token for Vercel's Turbo Remote Cache | [Vercel Dashboard](https://vercel.com) → Team Settings → Turbo → Token | ✓ SECRET |
| `TURBO_TEAM` | String | Vercel team slug for Turbo cache | Vercel Team Settings → Team URL slug | ✓ REQ |

## Environment Configurations

### Development (`.env.local`)
```env
NODE_ENV=development
CI=false
TURBO_TOKEN=<local-dev-token>
TURBO_TEAM=<team-slug>
```

### CI/CD (GitHub Actions)
```env
NODE_ENV=production
CI=true
TURBO_TOKEN=<secret>
TURBO_TEAM=<team-slug>
```

### Docker Build
```dockerfile
ARG NODE_ENV=production
ARG TURBO_TOKEN
ARG TURBO_TEAM
ENV NODE_ENV=$NODE_ENV
ENV TURBO_TOKEN=$TURBO_TOKEN
ENV TURBO_TEAM=$TURBO_TEAM
```

## Turbo Cache Configuration

### Enable Remote Cache
```bash
# Authenticate with Vercel
turbo login

# Verify cache is working
turbo run build --dry
```

### Cache Hit Indicators
- `[CACHED]` prefix in turbo output = hit from remote cache
- Significantly faster builds when cache is warm
- Cache invalidates on `package.json` or source changes

## Environment Checklist

- [ ] `.env.example` created at repository root
- [ ] `.env.local` created locally (if needed)
- [ ] CI/CD platform has all SECRET variables set
- [ ] Turbo token created and registered
- [ ] Turbo team slug configured correctly
- [ ] Local `turbo run build` completes successfully
- [ ] CI pipeline runs with cached layers
- [ ] Docker build includes environment args

## CI/CD Platform Integration

### GitHub Actions
```yaml
env:
  NODE_ENV: production
  CI: true
  TURBO_TOKEN: ${{ secrets.TURBO_TOKEN }}
  TURBO_TEAM: ${{ secrets.TURBO_TEAM }}
```

### Vercel
- Environment variables auto-synced from project settings
- `CI=true` set automatically
- `NODE_ENV` set per deployment context

## Related Docs

- **Web Environment**: `web.env.md`
- **Mobile Environment**: `mobile.env.md`
- **Architecture Overview**: `../README.md`
- **Turbo Docs**: https://turbo.build/repo/docs
