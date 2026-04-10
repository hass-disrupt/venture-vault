---
title: "apps/web — Environment Variables"
status: draft
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CTO
tags: [environment, web, config]
---

# apps/web — Environment Variables

## Overview

Environment configuration for the web application. Variables are sourced from:
- **Development**: `.env.local` (local machine, git-ignored)
- **Production**: Vercel environment dashboard

## Setup Instructions

1. **Copy the template**
   ```bash
   cp apps/web/.env.example apps/web/.env.local
   ```

2. **Fill required variables**
   - Replace all `REQUIRED` placeholders with actual values
   - Mark as complete once all REQ variables are populated

3. **Retrieve secrets**
   - Get `SECRET` variables from 1Password (Team vault)
   - Never commit `.env.local` to git
   - On Vercel, secrets are injected at deployment time

## Variable Reference

### Supabase

| Variable | Type | Description | Where to Get | Required |
|----------|------|-------------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | String | Supabase project URL | [Supabase Dashboard](https://supabase.io) → Settings → API | ✓ REQ |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | String | Public anonymous key for client-side requests | Supabase Dashboard → Settings → API → `anon` key | ✓ REQ |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret | Service role key for server-side operations | Supabase Dashboard → Settings → API → `service_role` key | ✓ SECRET |

### Authentication & WorkOS

| Variable | Type | Description | Where to Get | Required |
|----------|------|-------------|-------------|----------|
| `NEXT_PUBLIC_WORKOS_CLIENT_ID` | String | WorkOS OAuth client ID | [WorkOS Dashboard](https://dashboard.workos.com) → Applications | ✓ REQ |
| `WORKOS_API_KEY` | Secret | WorkOS server-side API key | WorkOS Dashboard → API Keys | ✓ SECRET |

### AI & LLM

| Variable | Type | Description | Where to Get | Required |
|----------|------|-------------|-------------|----------|
| `NEXT_PUBLIC_OPENAI_API_KEY` | Secret | OpenAI API key for client-side requests | [OpenAI Platform](https://platform.openai.com) → API Keys | ✓ SECRET |
| `ANTHROPIC_API_KEY` | Secret | Anthropic API key for server-side requests | [Anthropic Console](https://console.anthropic.com) → API Keys | ✓ SECRET |

### Error Tracking

| Variable | Type | Description | Where to Get | Required |
|----------|------|-------------|-------------|----------|
| `NEXT_PUBLIC_SENTRY_DSN` | String | Sentry Data Source Name for error tracking | [Sentry Dashboard](https://sentry.io) → Settings → Client Keys (DSN) | ○ OPT |

### Analytics

| Variable | Type | Description | Where to Get | Required |
|----------|------|-------------|-------------|----------|
| `NEXT_PUBLIC_ANALYTICS_KEY` | String | Analytics provider key (Segment, Mixpanel, etc.) | Analytics provider dashboard | ○ OPT |

### Feature Flags

| Variable | Type | Description | Where to Get | Required |
|----------|------|-------------|-------------|----------|
| `NEXT_PUBLIC_FEATURE_FLAGS` | JSON | Feature flag configuration | 04-Product/Feature-Flags.md | ○ OPT |

## Environment Checklist

- [ ] `.env.example` reviewed and matches current dependencies
- [ ] `.env.local` created locally with all REQ variables
- [ ] All SECRET variables retrieved from 1Password
- [ ] Vercel project environment variables synced
- [ ] Development server tested with `npm run dev`
- [ ] Build tested with `npm run build`

## Related Docs

- **Shared Environment**: `shared.env.md`
- **Mobile Environment**: `mobile.env.md`
- **Architecture Overview**: `../README.md`
