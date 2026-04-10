---
title: Security Review Template
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: CTO
tags: [template, security, architecture, threat-model, review]
---

# Security Review Template

Use this template for security reviews of new features, major changes, or third-party integrations. All significant architectural changes require a security review before deployment.

**Instructions**: Copy this file, fill in the sections below, and submit to `_review/` with the naming convention: `YYYY-MM-DD-security-review-[feature-name].md`

---

## Review Metadata

**Feature/Change Name**: [E.g., "Enterprise SSO Integration" or "Customer Data Export"]

**Change Type**: ☐ New Feature ☐ Architecture Change ☐ Integration ☐ Dependency Upgrade

**Reviewer**: [Name of security reviewer]

**Review Date**: [YYYY-MM-DD]

**Status**: ☐ Approved ☐ Approved with conditions ☐ Rejected - Remediation needed

---

## Executive Summary

**Overview**: [1-2 sentence summary of the change]

**Security Risk Level**: ☐ Critical ☐ High ☐ Medium ☐ Low

**Key Findings**: [3-5 bullet points of main security implications]

---

## Feature/Change Description

### What is being changed or added?

[Detailed description of the feature or change]

### Why is this change being made?

[Business justification]

### Who will have access to this feature?

[User roles, internal teams, third parties]

### What data will be involved?

[Types of data: PII, financial, technical, etc.]

---

## Threat Model

### Assets at Risk

**What are we protecting?**

| Asset | Data Type | Sensitivity | Owner |
|-------|-----------|-------------|-------|
| [E.g., User PII] | [Type] | [High/Med/Low] | [Team] |
| | | | |
| | | | |

### Threat Actors

**Who might attack this?**

| Threat Actor | Motivation | Capability | Likelihood |
|--------------|-----------|-----------|-----------|
| External attacker | Financial gain / data theft | High | Medium |
| Disgruntled employee | Malicious | High | Low |
| Competitor | Espionage | Medium | Low |
| Supply chain partner | Compromise | Medium | Low |

### Attack Scenarios

**How could this system be compromised?**

**Scenario 1: Unauthorized Data Access**
- **How**: Attacker gains API credentials and accesses customer data
- **Impact**: Data breach, regulatory fines
- **Likelihood**: Medium

**Scenario 2: Privilege Escalation**
- **How**: User tricks system into granting admin privileges
- **Impact**: Unauthorized feature access, data modification
- **Likelihood**: Low

**Scenario 3: Data Exfiltration**
- **How**: Employee with access exports all customer data
- **Impact**: Data breach, loss of trust
- **Likelihood**: Low (mitigated by audit logging)

---

## Data Flow Analysis

### Data Flow Diagram

[Describe the flow of data through this feature]

```
User Input
    ↓
[Frontend Validation]
    ↓
API Endpoint
    ↓
[Authentication & Authorization]
    ↓
Database
    ↓
[Response to User]
```

### Data at Each Step

| Step | Data Processed | Sensitivity | Protection |
|------|-----------------|-------------|-----------|
| User input | [Type] | [Sensitivity] | [Validation rules] |
| API request | [Type] | [Sensitivity] | [Encryption, auth] |
| Database | [Type] | [Sensitivity] | [RLS, encryption] |
| Response | [Type] | [Sensitivity] | [TLS, filtering] |

---

## Attack Vector Analysis

### Potential Attack Vectors

**Vector 1: SQL Injection**
- **Attack**: Malicious SQL in input fields
- **Current Mitigation**: Parameterized queries, ORM usage
- **Additional Controls Needed**: ☐ Input validation ☐ WAF rules ☐ Testing
- **Status**: ☐ Mitigated ☐ Partially mitigated ☐ Unmitigated

**Vector 2: Broken Authentication**
- **Attack**: Session hijacking, credential stuffing
- **Current Mitigation**: WorkOS SSO, secure cookies (httpOnly)
- **Additional Controls Needed**: ☐ MFA ☐ Rate limiting ☐ Session timeout
- **Status**: ☐ Mitigated ☐ Partially mitigated ☐ Unmitigated

**Vector 3: Insecure Direct Object References (IDOR)**
- **Attack**: User accesses another user's data by changing ID parameter
- **Current Mitigation**: RLS policies, JWT org_id validation
- **Additional Controls Needed**: ☐ Ownership check ☐ Audit logging ☐ Testing
- **Status**: ☐ Mitigated ☐ Partially mitigated ☐ Unmitigated

**Vector 4: Cross-Site Scripting (XSS)**
- **Attack**: Injected JavaScript executed in user's browser
- **Current Mitigation**: React escaping, CSP headers
- **Additional Controls Needed**: ☐ CSP hardening ☐ Input sanitization ☐ Testing
- **Status**: ☐ Mitigated ☐ Partially mitigated ☐ Unmitigated

**Vector 5: Insecure Deserialization**
- **Attack**: Malicious serialized object causes code execution
- **Current Mitigation**: [Describe current controls]
- **Additional Controls Needed**: [Identify gaps]
- **Status**: ☐ Mitigated ☐ Partially mitigated ☐ Unmitigated

[Add more attack vectors as relevant]

---

## Mitigation Strategies

### Current Controls

**Technical Controls:**
- [ ] Encryption at rest (specify algorithm: AES-256)
- [ ] Encryption in transit (TLS 1.2+)
- [ ] Input validation and sanitization
- [ ] Output encoding
- [ ] Role-based access control (RBAC)
- [ ] Audit logging
- [ ] Rate limiting

**Operational Controls:**
- [ ] Code review process
- [ ] Security testing before deployment
- [ ] Monitoring and alerting
- [ ] Incident response procedures
- [ ] Security training

### Additional Mitigations Needed

**High Priority:**
1. [Control]: [What to implement] | Owner: [Team] | Target: [Date]
2. [Control]: [What to implement] | Owner: [Team] | Target: [Date]

**Medium Priority:**
1. [Control]: [What to implement] | Owner: [Team] | Target: [Date]

**Low Priority:**
1. [Control]: [What to implement] | Owner: [Team] | Target: [Date]

---

## Authentication & Authorization Impact

### Authentication Changes

**Will this change authentication flows?** Yes / No

If yes, describe:
- [ ] New authentication method introduced
- [ ] Existing authentication modified
- [ ] Third-party identity provider integrated
- **Details**: [Description]

### Authorization Changes

**Will this change access control?** Yes / No

If yes, describe:
- [ ] New roles introduced
- [ ] New permissions defined
- [ ] RLS policies modified
- **Details**: [Description]

**Authorization Matrix:**

| Role | Can Access | Limitations |
|------|-----------|------------|
| User | [Scope] | [Restrictions] |
| Admin | [Scope] | [Restrictions] |
| [New role] | [Scope] | [Restrictions] |

### Token/Session Handling

- [ ] JWT claims reviewed (no sensitive data)
- [ ] Token expiration configured (access: 1 hour, refresh: 30 days)
- [ ] Cookie flags set (httpOnly, Secure, SameSite)
- [ ] Session revocation possible

---

## Residual Risk Assessment

### Risk Matrix

After implementing mitigations, assess remaining risk:

| Threat | Likelihood | Impact | Residual Risk | Acceptance |
|--------|-----------|--------|--------------|-----------|
| Unauthorized access | Low | High | Medium | ☐ Accept ☐ Reject |
| Data loss | Low | Critical | Low | ☐ Accept ☐ Reject |
| Service disruption | Low | Medium | Low | ☐ Accept ☐ Reject |

### Risk Tolerance

**Can we proceed with this level of residual risk?** Yes / No

**Justification**: [Why we accept the remaining risk or why we need to reduce it]

### Monitoring & Re-evaluation

- [ ] Monitoring rules created for security events
- [ ] Alert thresholds defined
- [ ] Security metrics tracked
- [ ] Quarterly review scheduled

---

## Dependencies & Third Parties

### External Dependencies

**Does this feature introduce new dependencies?** Yes / No

If yes, list them:

| Dependency | Version | Security Posture | Risk |
|-----------|---------|------------------|------|
| [Library/Service] | [Version] | [Maintained?] | [Low/Med/High] |

### Third-Party Integrations

**Does this integrate with external services?** Yes / No

If yes, describe:

| Service | Data Shared | Authentication | Compliance |
|---------|-----------|-----------------|-----------|
| [Service] | [Data] | [Auth method] | [GDPR/SOC2/etc] |

- [ ] Terms of service reviewed
- [ ] Data Processing Agreement (DPA) signed
- [ ] Security compliance verified

---

## Testing & Validation

### Security Testing Plan

- [ ] **Unit Tests**: Input validation, authorization logic
- [ ] **Integration Tests**: API authentication, data isolation
- [ ] **Security Tests**:
  - [ ] OWASP Top 10 scanning
  - [ ] SQL injection testing
  - [ ] XSS testing
  - [ ] Authentication bypass testing
  - [ ] Authorization testing (IDOR, escalation)
  - [ ] Data exposure testing

### Testing Evidence

**Where will test results be documented?**
[Link to test results, OWASP scan report, etc.]

---

## Compliance Impact

### Regulatory Implications

**Does this impact compliance?** Yes / No

If yes, identify affected regulations:
- [ ] GDPR (data protection)
- [ ] CCPA (California privacy)
- [ ] SOC2 (security)
- [ ] HIPAA (healthcare)
- [ ] PCI-DSS (payments)
- [ ] Other: [List]

### Documentation Requirements

- [ ] Privacy policy updated
- [ ] Data Processing Agreement (DPA) updated
- [ ] Audit logging configured
- [ ] Retention policies documented
- [ ] Incident response plan reviewed

---

## Sign-Off & Approval

### Security Review Sign-Off

**Reviewer**: [Name] | **Date**: [YYYY-MM-DD]

**Recommendation**: ☐ Approved ☐ Approved with conditions ☐ Rejected

**Comments**: [Any additional notes or conditions]

**Conditions for Approval** (if applicable):
1. [Condition to be met before deployment]
2. [Condition to be met before deployment]

### Stakeholder Approval

| Role | Name | Date | Approval |
|------|------|------|----------|
| CTO | | | ☐ Approved |
| Security | | | ☐ Approved |
| Product Manager | | | ☐ Approved |
| Compliance/Legal | | | ☐ Approved |

---

## Post-Deployment

### Monitoring Plan

**Security metrics to monitor post-deployment:**
- [ ] API error rates (authentication failures)
- [ ] Unauthorized access attempts
- [ ] Data access patterns (anomalies)
- [ ] Performance metrics (latency spikes)

### Incident Response

**Escalation path if issues are detected**:
1. [Team contact]
2. [Manager contact]
3. [CTO contact]

### Review Schedule

**Post-deployment review date**: [YYYY-MM-DD + 2 weeks]

**Items to review**:
- [ ] Security logs for anomalies
- [ ] Performance impact
- [ ] User feedback on security experience
- [ ] Incident reports

---

## Related Documents

- `06-Architecture/Security.md` — Security framework
- `16-Legal/Compliance/README.md` — Compliance requirements
- `06-Architecture/ADRs/[related ADR].md` — Architecture decisions
- Test results: [Link to test documentation]

