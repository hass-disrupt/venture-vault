---
title: "ADR-001: Authentication Provider Selection (WorkOS)"
status: approved
version: "1.0"
created: 2026-03-01
updated: 2026-03-09
owner: CTO
tags: [adr, authentication, security, workos, identity, sso]
---

# ADR-001: Authentication Provider Selection

## Context

We are building a SaaS platform targeting mid-market companies (50-500 employees). Enterprise customers require:

- **Single Sign-On (SSO)** via SAML 2.0 and OIDC
- **Directory Sync** (User/Group provisioning from Okta, Azure AD, Google Workspace)
- **Multi-tenancy support** with isolated user directories
- **Organization management** (user invites, role management, permissions)
- **Compliance** (GDPR, SOC2, HIPAA readiness)
- **Minimal engineering overhead** for auth infrastructure

Building custom authentication/authorization would require:
- OAuth 2.0/OIDC implementation (~200 hours)
- SAML 2.0 integration (~150 hours)
- Directory Sync infrastructure (~200 hours)
- Compliance audit preparation (~100 hours)
- Ongoing maintenance and security patching (~60 hours/year)

**Total cost: ~$200K development + ongoing maintenance burden**

## Decision

We will use **WorkOS** as our authentication and organizational identity provider.

### Why WorkOS?

**1. Feature Completeness**
- Native SAML 2.0 & OIDC support
- Directory Sync (Okta, Azure AD, Google Workspace, Slack)
- Multi-tenancy out-of-the-box
- User management, invitations, and role management

**2. Developer Experience**
- Minimal SDK integration (~4 hours)
- Well-documented SDKs for Node.js, React, Python
- Pre-built UI components for login/organization switching
- Transparent pricing without hidden costs

**3. Enterprise-Ready**
- SOC2 Type II certified
- GDPR compliant with DPA
- No vendor lock-in (standard OAuth/SAML)
- Transparent API with audit logs

**4. Cost Efficiency**
- $999/month ($12K/year) for unlimited users
- Significantly cheaper than building in-house (~$200K cost avoidance)
- Scalable to 10,000+ users without re-architecture
- No seat-based licensing (all users included)

### Architecture

```
┌─────────────┐     ┌──────────────┐     ┌──────────────┐
│ Browser     │────>│ Next.js App  │────>│ WorkOS API   │
│ (React)     │     │ (Auth Lib)   │     │              │
└─────────────┘     └──────────────┘     └──────────────┘
                            │
                            ↓
                    ┌──────────────┐
                    │ RLS Policies │
                    │ (Supabase)   │
                    └──────────────┘
```

**Integration Points:**
1. Frontend: WorkOS React hooks for `useUser()` and `useOrganization()`
2. Backend: JWT from WorkOS validated on every API call
3. Database: RLS policies use `org_id` from JWT
4. User creation: Sync via WorkOS webhook on user invitation

## Consequences

### Positive

- **Reduced scope**: Eliminates ~650 hours of authentication work
- **Enterprise sales**: Can immediately support SSO requirements
- **Compliance**: SOC2 audit simplified (WorkOS handles auth layer)
- **Operational**: No key rotation, no security patches for auth layer
- **Flexibility**: Can switch providers with minimal code changes (standard SAML/OIDC)

### Negative

- **External dependency**: WorkOS outage affects user login
  - *Mitigation*: Implement graceful degradation; cache JWT tokens
- **Vendor relationship**: Dependent on WorkOS roadmap
  - *Mitigation*: Standard protocols mean we can migrate if needed
- **Monthly cost**: $999/month ($12K/year) vs. zero cost for in-house solution
  - *Mitigation*: Cost amortizes to <$10/user after 500 users (far cheaper than engineering time)

### Neutral

- Users are stored in WorkOS, not our database
  - *Consequence*: User data (name, email, photo) synced via webhook on changes
  - *Approach*: Redundant local storage in `users` table with WorkOS ID reference

## Alternatives Considered

### 1. Build Custom Authentication (Firebase)
- **Pros**: Full control, included in Firebase
- **Cons**: Firebase Auth does NOT support SAML 2.0 natively, no Directory Sync, requires custom implementation
- **Estimated cost**: $150K development, limited enterprise features
- **Decision**: Rejected — insufficient for SSO/Directory Sync requirements

### 2. Auth0
- **Pros**: Feature-complete, mature platform
- **Cons**: Complex pricing ($770-$2,960/month), legacy UI, steep learning curve
- **Estimated cost**: $12K-$35K/year, plus engineering overhead
- **Decision**: Rejected — WorkOS is simpler and cheaper for our target market

### 3. Open-source (Keycloak, Authentik)
- **Pros**: Full control, open-source, no recurring costs
- **Cons**: Requires self-hosting, DevOps overhead (~100 hours/year), security responsibility
- **Estimated cost**: $200K development + $50K/year DevOps + security
- **Decision**: Rejected — not viable for early-stage startup

### 4. AWS Cognito
- **Pros**: AWS-native, pay-as-you-go, integrated with Lambda/API Gateway
- **Cons**: SAML setup is complex, user management is clunky, poor developer experience
- **Estimated cost**: ~$4K/year but requires significant engineering
- **Decision**: Rejected — developer experience inferior to WorkOS

## Implementation Plan

**Phase 1: Integration (Week 1-2)**
- [ ] Set up WorkOS account and API keys
- [ ] Install `@workos-inc/node` and `@workos-inc/react` SDKs
- [ ] Implement `/api/auth/callback` endpoint
- [ ] Add `useUser()` hook to React components

**Phase 2: RLS Setup (Week 2-3)**
- [ ] Add `org_id` and `user_id` columns to RLS policies
- [ ] Create policies for organization-scoped access
- [ ] Test isolated data access per org

**Phase 3: User Sync (Week 3-4)**
- [ ] Implement WorkOS webhook handler
- [ ] Create `users` table sync logic
- [ ] Test Directory Sync with test Okta account

**Phase 4: Testing & Launch (Week 4-5)**
- [ ] User signup/login flow
- [ ] SSO with test enterprise customer
- [ ] Security review
- [ ] Documentation

## Validation & Monitoring

- Monitor WorkOS API latency (target: <200ms p95)
- Track authentication error rates
- Quarterly cost analysis vs. team growth
- Review WorkOS alternative offerings annually

## Related Documents

- `06-Architecture/Security.md` — Authentication & Authorization section
- `06-Architecture/Environment/Registry.md` — WORKOS_API_KEY storage
- `specs/features/feature-01-enterprise-sso.md` — Implementation spec

