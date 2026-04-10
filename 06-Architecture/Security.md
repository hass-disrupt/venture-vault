---
title: Security Framework & Guidelines
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CTO
tags: [security, architecture, compliance, authentication, data-protection, infrastructure]
---

# Security Framework & Guidelines

This document outlines the security principles, practices, and controls for the platform. All team members and deployments must adhere to these guidelines.

## Security Principles

1. **Defense in Depth**: Multiple layers of security controls (no single point of failure)
2. **Least Privilege**: Users and services access only what they need
3. **Encryption by Default**: Data encrypted at rest and in transit
4. **Fail Secure**: When in doubt, deny access
5. **Audit Everything**: Comprehensive logging and monitoring
6. **Assume Breach**: Design for detection and containment

## Authentication & Authorization

### Authentication (WorkOS)

**Provider**: WorkOS (see ADR-001)

**Supported Methods:**
- Email/password (local authentication)
- OAuth 2.0 (Google, GitHub)
- SAML 2.0 (enterprise SSO)
- Directory Sync (Okta, Azure AD, Google Workspace)

**Flow:**
```
User Login → WorkOS → JWT Token (signed, contains org_id, user_id, roles)
            ↓
   Store in httpOnly cookie (not accessible to JavaScript)
            ↓
   API requests include JWT in Authorization header
```

**JWT Claims:**
```json
{
  "sub": "user_12345",
  "org_id": "org_67890",
  "email": "user@company.com",
  "roles": ["user", "org_admin"],
  "iat": 1678363200,
  "exp": 1678449600
}
```

**Token Lifecycle:**
- Short-lived access tokens: 1 hour expiration
- Refresh tokens: 30 days expiration (httpOnly)
- Automatic refresh on token expiration

### Authorization (Row-Level Security)

**Mechanism**: PostgreSQL RLS + Application-level checks

**Policy:**
```sql
-- Only users within same organization can access data
CREATE POLICY org_isolation ON documents
  USING (org_id = current_setting('app.org_id')::uuid)
  WITH CHECK (org_id = current_setting('app.org_id')::uuid);
```

**Role-Based Access Control (RBAC):**

| Role | Permissions |
|------|-------------|
| Owner | All actions (invite users, delete org, billing) |
| Admin | User management, workspace settings |
| Member | Create/edit documents, limited to own work |
| Guest | Read-only access to shared documents |

**Implementation:**
- Roles stored in WorkOS Organization
- Synced to local `org_members` table on login
- Evaluated on every API request
- Include in JWT claims for frontend authorization

### API Security

**Rate Limiting:**
```
- Public endpoints: 100 requests/minute per IP
- Authenticated endpoints: 1,000 requests/minute per user
- Sensitive endpoints (login, password reset): 5 requests/minute per IP
```

**Input Validation:**
- All inputs validated against schema (TypeBox, Zod)
- Maximum request size: 5MB
- SQL injection prevention: Parameterized queries (Supabase pg_graphql)
- XSS prevention: Strict Content Security Policy (CSP)

**CORS Policy:**
```
Allow-Origin: https://app.example.com
Allow-Credentials: true
Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Allow-Headers: Content-Type, Authorization
Max-Age: 3600
```

**API Keys:**
- Service-to-service authentication via Bearer tokens
- API keys rotated every 90 days
- Audit log for all API key operations

## Data Protection

### Encryption at Rest

**Database:**
- Supabase transparent disk encryption (AES-256)
- Sensitive fields encrypted with application keys:
  - `credit_card` → encrypted before storage
  - `api_keys` → never stored in plaintext
  - `ssn` → encrypted with per-tenant key

**File Storage (S3):**
- Server-side encryption: AES-256
- Enable versioning and MFA delete protection
- Block public access by default

**Encryption Keys:**
- Master key stored in AWS Secrets Manager
- Rotated annually
- Never logged or exposed in error messages

### Encryption in Transit

**HTTPS/TLS:**
- Minimum TLS 1.2 (prefer TLS 1.3)
- Certificates managed by AWS Certificate Manager (auto-renewal)
- HSTS header enabled (max-age=31536000)

**API Communications:**
```
POST /api/auth/login HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer <token>

{ "email": "user@company.com", "password": "..." }
```

### Data Retention & Deletion

**Retention Policies:**
- Active user data: Retained indefinitely
- Deleted user data: Soft delete (30-day grace period)
- Audit logs: Retained for 2 years
- Payment records: Retained for 7 years (tax compliance)

**GDPR Right to Erasure:**
- User-initiated deletion triggers anonymization
- PII fields cleared (name → "Deleted User")
- Associated data retained for audit/compliance

**Secure Deletion:**
```sql
-- Schedule async job to permanently delete after 30 days
UPDATE users SET deleted_at = NOW() WHERE id = user_id;
-- After 30 days:
DELETE FROM users WHERE deleted_at < NOW() - interval '30 days';
```

## Dependency Management

### Vulnerability Scanning

**Tools:**
- npm audit (on every `npm install`)
- GitHub Security Advisories (automated PRs)
- Snyk (continuous scanning)

**Process:**
1. Critical/High severity: Fix within 24 hours
2. Medium severity: Fix within 1 week
3. Low severity: Fix within 1 month

**Automated:**
```yaml
# .github/workflows/security.yml
on: [push, pull_request]
- npm audit --production
- snyk test
```

### Supply Chain Security

- Lock dependencies with npm-lock.json (committed to repo)
- Verify package integrity (npm shrinkwrap)
- Review dependency licenses (FOSSA scanning)
- Minimize dependencies (prefer stdlib where possible)

## Secret Management

### Environment Variables

**Never commit secrets** to version control.

**Secrets stored in:**
- AWS Secrets Manager (production)
- `.env.local` (local development, .gitignored)
- GitHub Actions Secrets (CI/CD)

**Required secrets:**
```
WORKOS_API_KEY
DATABASE_URL
JWT_SECRET
STRIPE_API_KEY
SENDGRID_API_KEY
AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY
```

**Rotation:**
- API keys: Every 90 days
- Database passwords: Every 6 months
- Certificate keys: Every 1 year

**Access Control:**
- Only necessary services have access to secrets
- Audit log all secret access
- Database password stored in AWS Secrets Manager, accessed only by app

### Secure Configuration

**No secrets in:**
- Error messages (return generic error to user)
- Logs (use redaction)
- Analytics/monitoring (exclude PII)

**Example:**
```javascript
// WRONG
console.error(`Database error: ${error.message}`);

// CORRECT
console.error('Database operation failed', { errorId: 'DB_001' });
logger.error('db_error', { errorCode: 'connection_timeout' });
```

## OWASP Top 10 Checklist

| Risk | Mitigation | Status |
|------|-----------|--------|
| **A1: Broken Access Control** | RLS policies, role-based access, JWT validation | ✓ |
| **A2: Cryptographic Failures** | TLS 1.2+, AES-256 encryption, secure key storage | ✓ |
| **A3: Injection** | Parameterized queries, input validation, CSP | ✓ |
| **A4: Insecure Design** | Threat modeling, security reviews, least privilege | ✓ |
| **A5: Security Misconfiguration** | Infrastructure as code, automated scanning, hardening | ✓ |
| **A6: Vulnerable/Outdated Components** | Dependency scanning, automated updates, SCA | ✓ |
| **A7: Authentication Failures** | WorkOS (SAML/OIDC), MFA ready, password policies | ✓ |
| **A8: Unauthorized Data Access** | Encryption, access controls, audit logging | ✓ |
| **A9: API & Function Errors** | Rate limiting, input validation, error handling | ✓ |
| **A10: Logging Failures** | Centralized logging, monitoring, alerting | ✓ |

## Incident Response

### Security Incident Definition

Any unauthorized access, data breach, or suspected compromise.

### Response Plan

**1. Containment (Immediate)**
- Disable affected user/API key access
- Preserve evidence (logs, memory dumps)
- Notify security team

**2. Investigation (2 hours)**
- Determine scope and nature of incident
- Identify compromised systems/data
- Root cause analysis

**3. Communication (4 hours)**
- Notify affected customers (if data exposed)
- Legal review before disclosure
- Public statement if material impact

**4. Remediation (24 hours)**
- Patch vulnerabilities
- Rotate secrets/certificates
- Update access controls

**5. Post-Incident (7 days)**
- Complete incident report
- Update security controls
- Share learnings with team

## Compliance & Auditing

### SOC2 Type II Preparation

- Maintain detailed audit logs (6 months minimum)
- Document security policies and procedures
- Annual penetration testing
- Employee security training (required)

### GDPR Compliance

- Data Processing Agreement (DPA) with customers
- Privacy by Design principles
- Encryption and pseudonymization
- Regular Data Protection Impact Assessment (DPIA)

### Audit Logging

**What to log:**
- User login/logout
- Permission changes
- Data access (API calls)
- Administrative actions
- Failed authentication attempts

**What NOT to log:**
- Passwords or API keys
- Credit card numbers
- PII (SSN, phone, address)
- JWT tokens

**Log Storage:**
- Centralized logging (CloudWatch)
- Immutable (write-once)
- Encrypted at rest
- Retained for 2 years

## Security Training & Reviews

### Team Training

- Annual security awareness training (required)
- Quarterly security newsletters
- Incident simulations twice per year

### Code Reviews

- Security review required for:
  - Authentication/authorization changes
  - Cryptographic operations
  - External API integrations
  - Data access patterns
  - Infrastructure changes

### Penetration Testing

- Annual professional penetration test
- Ad-hoc security audits for major features
- Bug bounty program (future)

## Related Documents

- `06-Architecture/ADRs/2026-03-01-ADR-001-authentication-provider/adr.md` — WorkOS authentication
- `16-Legal/Compliance/README.md` — Compliance requirements
- `06-Architecture/Environment/Registry.md` — Secret management reference
- `07-Engineering/Observability/Logging-Standards.md` — Secure logging practices

