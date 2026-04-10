---
title: "apps/mobile — Environment Variables"
status: draft
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CTO
tags: [environment, mobile, expo, config]
---

# apps/mobile — Environment Variables

## Overview

Environment configuration for the Expo mobile application (iOS & Android). Variables are sourced from:
- **Development**: `.env.local` (local machine, git-ignored)
- **EAS Build**: Environment variables in EAS project configuration
- **Runtime**: Injected at build time via `app.json` and `.env` files

## Setup Instructions

1. **Copy the template**
   ```bash
   cp apps/mobile/.env.example apps/mobile/.env.local
   ```

2. **Fill required variables**
   - Replace all `REQUIRED` placeholders with actual values
   - Update `app.json` with environment-specific configuration

3. **Configure EAS**
   ```bash
   eas secret create
   ```
   - Add all SECRET variables to EAS project
   - They'll be injected at build time

4. **Test locally**
   ```bash
   expo start --local
   ```

## Variable Reference

### API Configuration

| Variable | Type | Description | Where to Get | Required |
|----------|------|-------------|-------------|----------|
| `EXPO_PUBLIC_API_URL` | String | Backend API base URL | Backend service URL (dev/prod) | ✓ REQ |

### Supabase

| Variable | Type | Description | Where to Get | Required |
|----------|------|-------------|-------------|----------|
| `EXPO_PUBLIC_SUPABASE_URL` | String | Supabase project URL | [Supabase Dashboard](https://supabase.io) → Settings → API | ✓ REQ |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | String | Public anonymous key for client-side requests | Supabase Dashboard → Settings → API → `anon` key | ✓ REQ |

### Error Tracking

| Variable | Type | Description | Where to Get | Required |
|----------|------|-------------|-------------|----------|
| `SENTRY_DSN` | String | Sentry Data Source Name for mobile error tracking | [Sentry Dashboard](https://sentry.io) → Settings → Client Keys (DSN) | ○ OPT |

### EAS Build

| Variable | Type | Description | Where to Get | Required |
|----------|------|-------------|-------------|----------|
| `EAS_PROJECT_ID` | String | EAS project ID for builds and updates | `eas.json` or `eas project:info` | ✓ REQ |

## Environment-Specific Configs

### Development
```
EXPO_PUBLIC_API_URL=http://localhost:3000
EXPO_PUBLIC_SUPABASE_URL=https://dev.supabase.co
EAS_PROJECT_ID=<dev-project-id>
```

### Staging
```
EXPO_PUBLIC_API_URL=https://staging-api.example.com
EXPO_PUBLIC_SUPABASE_URL=https://staging.supabase.co
EAS_PROJECT_ID=<staging-project-id>
```

### Production
```
EXPO_PUBLIC_API_URL=https://api.example.com
EXPO_PUBLIC_SUPABASE_URL=https://prod.supabase.co
EAS_PROJECT_ID=<prod-project-id>
```

## Environment Checklist

- [ ] `.env.example` created with all template variables
- [ ] `.env.local` created locally with all REQ variables
- [ ] `app.json` updated with environment-specific values
- [ ] EAS secrets created for all SECRET variables
- [ ] `eas.json` configured with proper profiles (dev, staging, prod)
- [ ] Local build tested: `eas build --platform ios --local`
- [ ] Remote build tested: `eas build --platform android`
- [ ] Over-the-air updates configured in `app.json`

## Related Docs

- **Shared Environment**: `shared.env.md`
- **Web Environment**: `web.env.md`
- **Architecture Overview**: `../README.md`
- **Expo Documentation**: https://docs.expo.dev

## Troubleshooting

**Variables not injecting at build time?**
- Ensure `EXPO_PUBLIC_*` prefix for public vars
- Check that secrets are created in EAS project
- Verify `app.json` has correct `plugins` configuration

**API connection fails?**
- Confirm `EXPO_PUBLIC_API_URL` is correct for environment
- Check backend CORS configuration allows mobile clients
- Test with `curl` from build machine

