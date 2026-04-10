---
title: Compliance Checklist Template
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: Legal
tags: [template, compliance, audit, checklist, gdpr, soc2]
---

# Compliance Checklist Template

Use this template to audit compliance for a specific regulation, feature release, or vendor integration.

**Instructions**: Copy this file, fill in the metadata below, and complete the checklist sections. Submit to `16-Legal/Compliance/` with the naming convention: `YYYY-MM-DD-[regulation-or-feature]-compliance.md`

---

## Document Metadata

**Checklist Type**: [Select: Regulatory | Feature | Vendor | Incident]

**Regulation/Topic**: [e.g., GDPR, SOC2, HIPAA, Product Launch]

**Scope**: [What does this checklist cover?]

**Date Completed**: [YYYY-MM-DD]

**Reviewed By**: [Team member name]

**Approval Status**: ☐ Pending ☐ Approved ☐ Needs Remediation

---

## Regulation Overview

### Applicability

**Does this regulation apply to us?** Yes / No / Partial

**Why or why not?**
[Explanation of applicability based on jurisdiction, customer base, data types]

### Key Requirements

[List 3-5 most critical requirements]

---

## Current Status Assessment

### Data Audit

**What personal/sensitive data do we process?**

| Data Type | Volume (est.) | Retention | Purpose | Sensitivity |
|-----------|--------------|-----------|---------|------------|
| [E.g., email] | [Count] | [Duration] | [Purpose] | [High/Med/Low] |
| | | | | |

**Data Flow Diagram**
[Describe how data flows through your system: Collection → Storage → Use → Deletion]

### Access & Control

**Who has access to sensitive data?**

| Role | Access Level | Justification | Review Date |
|------|--------------|---------------|------------|
| [E.g., Admin] | [Read/Write/Delete] | [Why needed] | [Date] |
| | | | |

**How is access controlled?**
- [ ] Role-based access control (RBAC)
- [ ] Single sign-on (SSO)
- [ ] API key management
- [ ] Audit logging

### Encryption & Protection

**Data at Rest**
- [ ] Encrypted with AES-256 or equivalent
- [ ] Encryption keys managed securely
- [ ] Key rotation schedule defined
- Status: [Compliant / Non-Compliant / Partial]

**Data in Transit**
- [ ] TLS 1.2 or higher enforced
- [ ] HSTS headers enabled
- [ ] Certificate management automated
- Status: [Compliant / Non-Compliant / Partial]

---

## Gap Analysis

### Identified Gaps

**Gap 1: [Issue]**
- **Requirement**: [What regulation requires?]
- **Current State**: [What we're doing now]
- **Required State**: [What we need to do]
- **Risk Level**: ☐ Critical ☐ High ☐ Medium ☐ Low

**Gap 2: [Issue]**
- **Requirement**: [What regulation requires?]
- **Current State**: [What we're doing now]
- **Required State**: [What we need to do]
- **Risk Level**: ☐ Critical ☐ High ☐ Medium ☐ Low

[Add more gaps as needed]

### Risk Assessment

| Gap | Risk | Impact | Probability | Mitigation |
|-----|------|--------|-------------|-----------|
| [Gap 1] | [Risk description] | [Impact on business] | [High/Med/Low] | [Action] |
| | | | | |

---

## Remediation Plan

### Priority 1: Critical Items

**Item 1: [What needs to be fixed?]**
- **Owner**: [Team member]
- **Target Date**: [YYYY-MM-DD]
- **Effort**: [Estimate hours]
- **Success Criteria**: [How we'll know it's done]
- **Status**: ☐ Not Started ☐ In Progress ☐ Complete

**Item 2: [What needs to be fixed?]**
- **Owner**: [Team member]
- **Target Date**: [YYYY-MM-DD]
- **Effort**: [Estimate hours]
- **Success Criteria**: [How we'll know it's done]
- **Status**: ☐ Not Started ☐ In Progress ☐ Complete

### Priority 2: High Items

[List items with lower urgency but still important]

### Priority 3: Medium Items

[List items that can be deferred]

---

## Compliance Requirements Checklist

### Authentication & Access Control

- [ ] User authentication implemented (WorkOS, SSO, etc.)
- [ ] Multi-factor authentication (MFA) available for admins
- [ ] Role-based access control (RBAC) configured
- [ ] Principle of least privilege enforced
- [ ] Access reviews conducted quarterly
- [ ] Unused accounts disabled after 90 days

### Data Protection

- [ ] Data classification framework documented
- [ ] Encryption at rest enabled for sensitive data
- [ ] Encryption in transit (TLS 1.2+) enforced
- [ ] Cryptographic key management policy defined
- [ ] Key rotation schedule implemented
- [ ] No sensitive data logged

### Data Retention & Deletion

- [ ] Retention periods defined for each data type
- [ ] Automated deletion processes implemented
- [ ] User data deletion capability enabled
- [ ] Secure deletion verification (certification)
- [ ] Backup deletion procedures documented
- [ ] Deletion logs maintained

### Incident Response

- [ ] Incident response plan documented
- [ ] Team trained on incident procedures
- [ ] 72-hour notification timeline confirmed
- [ ] Breach notification templates prepared
- [ ] Communication channels defined (legal, customers, authorities)
- [ ] Post-incident review process established

### Vendor & Third-Party Management

- [ ] Vendor risk assessment process defined
- [ ] Data Processing Agreements (DPA) signed
- [ ] Sub-processor list published
- [ ] Vendor audit schedule maintained
- [ ] Vendor onboarding checklist created
- [ ] Vendor offboarding procedures documented

### Monitoring & Logging

- [ ] Centralized logging implemented
- [ ] Audit logs retained for 2+ years
- [ ] Real-time alerting for security events
- [ ] Regular log reviews conducted
- [ ] Failed login attempts tracked
- [ ] Administrative actions logged

### Compliance Documentation

- [ ] Privacy policy published and current
- [ ] Terms of service updated
- [ ] Policies and procedures documented
- [ ] Staff training records maintained
- [ ] Audit evidence collected and organized
- [ ] Compliance certifications current

---

## Evidence & Documentation

### Documentation Provided

- [ ] Privacy policy
- [ ] Data Processing Agreement (DPA)
- [ ] Risk assessment document
- [ ] Security audit report
- [ ] Training records
- [ ] Incident response plan
- [ ] Vendor agreements
- [ ] System architecture diagram
- [ ] Access control matrix
- [ ] Encryption certificate

**Evidence Storage Location**: [URL or path to evidence folder]

---

## Stakeholder Sign-Off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Legal | | | |
| Security | | | |
| CTO/Engineering | | | |
| Business Lead | | | |

---

## Review & Update Schedule

**Next Review Date**: [YYYY-MM-DD]

**Review Frequency**: ☐ Quarterly ☐ Semi-annually ☐ Annually ☐ On-demand

**Trigger for Immediate Review**: 
- Regulatory changes
- Security incident
- New feature launch
- Vendor changes

**Last Updated**: [YYYY-MM-DD]

