---
title: "[Phase Name] — Acceptance Criteria & Definition of Done"
status: "template"
version: "1.0"
created: "2026-03-12"
updated: "2026-03-12"
owner: "Product Manager"
tags: ["phase", "acceptance-criteria", "definition-of-done", "qa"]
---

# [Phase Name] — Acceptance Criteria & Definition of Done

<!-- GUIDANCE: Define measurable exit criteria for this phase.
Every feature and system must meet these criteria before shipping.
This is the truth source for "done"—objective, verifiable, and ambitious but achievable. -->

**Phase:** PX
**Updated:** 2026-03-12

## Executive Definition of Done

<!-- GUIDANCE: 1-2 sentences capturing the essence of phase completion.
What would a stakeholder observe when this phase ships? -->

[Phase Name] is complete when all features are implemented, tested, and meeting performance standards.
Users can [core user action], the system supports [core business metric], and the team can safely deploy to production.

---

## Feature Acceptance Criteria

<!-- GUIDANCE: For each feature, define specific, measurable acceptance criteria.
Use SMART criteria: Specific, Measurable, Achievable, Relevant, Time-bound. -->

### Feature 1: [Feature Name]

**User Story:** As a [user role], I want to [action], so that [benefit].

**Acceptance Criteria:**

- [ ] User can [specific action 1]
- [ ] User can [specific action 2]
- [ ] System returns [result] in [timeframe]
- [ ] Error handling: If [condition], show [error message]
- [ ] Data is persisted correctly (verify in database)
- [ ] Feature works on mobile/tablet (if applicable)

**Verification Method:**
- [ ] Manual testing by QA
- [ ] Automated test coverage: [test file reference]
- [ ] Product sign-off

**Measurable Thresholds:**
- **Response Time:** < 200ms for [operation]
- **Uptime:** 99.9% availability during testing window
- **Data Accuracy:** 100% of [data type] migrated correctly

**Stakeholder Sign-Off:**
- QA Lead: ____________  Date: ______
- Product Manager: ____________  Date: ______

### Feature 2: [Feature Name]

[Repeat structure above]

---

## Code Quality Acceptance Criteria

<!-- GUIDANCE: Code standards: coverage, style, documentation, security. -->

**Code Coverage:**

| Category | Target | Current | Status |
|----------|--------|---------|--------|
| Unit Test Coverage | 80% | [%] | [ ] Pass |
| Integration Test Coverage | 50% | [%] | [ ] Pass |
| Critical Path E2E Tests | 100% | [%] | [ ] Pass |

**Code Review:**
- [ ] All code reviewed by at least 2 engineers
- [ ] No unresolved comments on PRs
- [ ] No TODO comments without tickets

**Linting & Formatting:**
- [ ] ESLint/Prettier: 0 errors, 0 warnings
- [ ] TypeScript: 0 strict mode errors
- [ ] No console.log statements in production code

**Documentation:**
- [ ] Function-level comments for complex logic
- [ ] README updated with new features/setup instructions
- [ ] API endpoints documented (OpenAPI/Swagger)
- [ ] Architecture decisions documented (ADRs)
- [ ] Database schema documented (04-schema.md)

**Security Checklist:**
- [ ] No hardcoded secrets or API keys
- [ ] Input validation on all user inputs
- [ ] SQL injection prevention (parameterized queries)
- [ ] CSRF protection enabled
- [ ] Rate limiting implemented
- [ ] Authentication/authorization enforced
- [ ] Security review completed (optional: third-party audit)

**Performance Checklist:**
- [ ] Database indexes created for all foreign keys and filters
- [ ] API response times < 200ms (p95)
- [ ] Frontend bundle size reviewed (no unexpected growth)
- [ ] No memory leaks detected in frontend
- [ ] Database query performance profiled

---

## Testing Acceptance Criteria

<!-- GUIDANCE: QA sign-off thresholds: test execution, coverage, bug severity. -->

**Test Execution:**

| Test Type | Count | Pass Rate | Status |
|-----------|-------|-----------|--------|
| Unit Tests | [N] | ≥ 95% | [ ] Pass |
| Integration Tests | [N] | ≥ 95% | [ ] Pass |
| E2E Tests | [N] | 100% | [ ] Pass |
| Manual QA Test Cases | [N] | 100% | [ ] Pass |

**Bug Severity Thresholds:**

| Severity | Definition | Max Allowed |
|----------|-----------|-------------|
| **Critical** | System crash, data loss, security breach | 0 |
| **High** | Feature broken, user blocked from task | 0 |
| **Medium** | Feature degraded but workaround exists | ≤ 3 |
| **Low** | Minor UI issue, typo, cosmetic | ≤ 10 |

**Bug Resolution Timeline:**
- Critical: Fixed within 4 hours
- High: Fixed within 24 hours
- Medium: Fixed before phase ship
- Low: Can defer to next phase

**Testing Sign-Off:**
- [ ] QA Lead certifies: "Ready for production"
- [ ] Test summary report attached
- [ ] Known limitations documented (if any)

**Regression Testing:**
- [ ] All regression tests pass
- [ ] No new bugs introduced
- [ ] Performance not degraded

---

## Performance Acceptance Criteria

<!-- GUIDANCE: Measurable performance targets: response time, throughput, resource usage. -->

**API Performance:**

| Metric | Target | Measurement | Status |
|--------|--------|-------------|--------|
| Response Time (p50) | < 100ms | Load test @ 100 concurrent | [ ] Pass |
| Response Time (p95) | < 200ms | Load test @ 100 concurrent | [ ] Pass |
| Response Time (p99) | < 500ms | Load test @ 100 concurrent | [ ] Pass |
| Error Rate | < 0.1% | Load test @ 100 concurrent | [ ] Pass |
| Throughput | ≥ 1000 req/sec | Load test capacity | [ ] Pass |

**Database Performance:**

| Query | Target | Actual | Status |
|-------|--------|--------|--------|
| [Query Name] | < 50ms | [ms] | [ ] Pass |
| [Query Name] | < 100ms | [ms] | [ ] Pass |
| Replication Lag | < 1s | [ms] | [ ] Pass |

**Frontend Performance:**

| Metric | Target | Actual | Status |
|--------|--------|--------|--------|
| Largest Contentful Paint (LCP) | < 2.5s | [s] | [ ] Pass |
| First Input Delay (FID) | < 100ms | [ms] | [ ] Pass |
| Cumulative Layout Shift (CLS) | < 0.1 | [score] | [ ] Pass |
| Bundle Size (JavaScript) | < 300KB (gzipped) | [KB] | [ ] Pass |

**Infrastructure Performance:**
- [ ] CPU usage: < 70% under normal load
- [ ] Memory usage: < 80% of allocated
- [ ] Disk usage: < 80% of available
- [ ] No throttling or timeouts detected

**Performance Sign-Off:**
- DevOps/Infrastructure: ____________  Date: ______
- Performance: ____________  Date: ______

---

## Accessibility Acceptance Criteria

<!-- GUIDANCE: WCAG 2.1 AA compliance verification. -->

**Automated Accessibility Testing:**
- [ ] axe-core: 0 critical violations
- [ ] axe-core: 0 serious violations
- [ ] Lighthouse Accessibility: ≥ 90 score

**Manual Accessibility Testing:**
- [ ] Keyboard navigation: Tab, Enter, Escape work as expected
- [ ] Focus visible: Visual indicator on all interactive elements
- [ ] Screen reader tested: NVDA / JAWS / VoiceOver
- [ ] Color contrast: 4.5:1 for text, 3:1 for graphics (WCAG AA)
- [ ] Form labels: All inputs have associated labels
- [ ] Alt text: All images have descriptive alt text
- [ ] ARIA roles: Semantic HTML and ARIA used correctly
- [ ] Motion: Respects prefers-reduced-motion preference

**Mobile Accessibility:**
- [ ] Touch targets ≥ 44x44 pixels
- [ ] No horizontal scrolling on mobile
- [ ] Readable text size (≥ 16px)
- [ ] Zoom not disabled

**Accessibility Sign-Off:**
- QA Lead: ____________  Date: ______
- Accessibility Auditor (if external): ____________  Date: ______

---

## Data & Analytics Acceptance Criteria

<!-- GUIDANCE: Metrics instrumentation, analytics, data accuracy. -->

**Event Tracking:**
- [ ] All user interactions tracked (pageviews, clicks, form submissions)
- [ ] Events include required metadata (user_id, timestamp, context)
- [ ] No personally identifiable information (PII) in events
- [ ] Event schema validated against analytics platform

**Data Accuracy:**
- [ ] Data exports match source of truth (database)
- [ ] No duplicate records in analytics
- [ ] Date/time correctly timezone-adjusted
- [ ] Calculations verified by manual audit (sample)

**Dashboard Readiness:**
- [ ] Key business metrics dashboard created
- [ ] Real-time and historical views available
- [ ] Alerts configured for critical metrics
- [ ] Documentation written for dashboard users

**Analytics Sign-Off:**
- Analytics Lead: ____________  Date: ______
- Data Validation: ____________  Date: ______

---

## Security Acceptance Criteria

<!-- GUIDANCE: Security standards: vulnerability scanning, pen testing, compliance. -->

**Vulnerability Scanning:**
- [ ] SAST (static analysis): 0 critical, 0 high issues
- [ ] Dependency scanning: No known vulnerabilities in production dependencies
- [ ] Container scanning: No critical vulnerabilities in Docker images
- [ ] DAST (dynamic analysis): Tested against OWASP Top 10

**Penetration Testing:**
- [ ] Scheduled: [Date or "Deferred to P3"]
- [ ] Scope: [Features to test]
- [ ] Results: [No critical findings]
- [ ] Remediation: All findings addressed

**Compliance:**
- [ ] GDPR: Data handling compliant (if applicable)
- [ ] PCI-DSS: Payment data handling (if applicable)
- [ ] SOC2: Security controls in place (if pursuing certification)

**Secrets Management:**
- [ ] No secrets in code or environment files
- [ ] All secrets in secure vault (e.g., HashiCorp Vault, AWS Secrets Manager)
- [ ] Secret rotation policy in place
- [ ] Access controls on secrets reviewed

**Security Sign-Off:**
- Security Lead: ____________  Date: ______
- CISO (if required): ____________  Date: ______

---

## Deployment & DevOps Acceptance Criteria

<!-- GUIDANCE: Infrastructure readiness, deployment procedures, monitoring. -->

**Infrastructure:**
- [ ] All required infrastructure provisioned and tested
- [ ] Load balancers configured and health checks working
- [ ] Database backups automated and tested
- [ ] Disaster recovery plan documented and tested
- [ ] Monitoring and alerting configured

**Deployment:**
- [ ] Deployment runbook documented and tested
- [ ] Rollback procedure documented and tested
- [ ] Zero-downtime deployment supported (if applicable)
- [ ] Blue-green deployment or canary release process defined
- [ ] Deployment checklist created

**Monitoring & Observability:**
- [ ] Application metrics: Error rate, latency, throughput
- [ ] Infrastructure metrics: CPU, memory, disk, network
- [ ] Business metrics: Revenue, user signups, feature usage
- [ ] Log aggregation configured
- [ ] Distributed tracing enabled
- [ ] Alerting thresholds set and tested

**Incident Response:**
- [ ] On-call rotation established
- [ ] Runbooks written for common incidents
- [ ] War room process documented
- [ ] Post-incident review (retrospective) process in place

**DevOps Sign-Off:**
- DevOps Lead: ____________  Date: ______
- Release Manager: ____________  Date: ______

---

## Documentation Acceptance Criteria

<!-- GUIDANCE: User-facing and internal documentation must be complete. -->

**User Documentation:**
- [ ] Feature guides written
- [ ] API documentation complete and published
- [ ] Tutorials/walkthroughs for key flows
- [ ] FAQ updated with common questions
- [ ] Video walkthrough (if applicable)

**Internal Documentation:**
- [ ] Architecture Decision Records (ADRs) written
- [ ] Database schema documented (04-schema.md)
- [ ] API contracts finalized (08-api-contracts.md)
- [ ] Deployment runbook complete
- [ ] Troubleshooting guide created
- [ ] Knowledge base articles written

**Code Documentation:**
- [ ] README files for all new services/libraries
- [ ] Function-level comments for complex logic
- [ ] Type definitions documented (TypeScript interfaces)
- [ ] Configuration options documented

**Documentation Sign-Off:**
- Technical Writer (or Developer): ____________  Date: ______
- Documentation Review: ____________  Date: ______

---

## Product Acceptance Criteria

<!-- GUIDANCE: Business-level sign-off: feature completeness, user satisfaction, business metrics. -->

**Feature Completeness:**
- [ ] All features in scope 02-feature-summary.md delivered
- [ ] No features deferred or cut
- [ ] Feature parity with acceptance criteria met

**User Experience:**
- [ ] Usability testing completed (5+ users)
- [ ] Feedback incorporated or prioritized for next phase
- [ ] Happy path completion rate ≥ 90%
- [ ] Error recovery tested and working

**Business Metrics:**
- [ ] Adoption target: [e.g., 80% of target users activated]
- [ ] Engagement target: [e.g., daily active users reach N]
- [ ] Revenue target: [e.g., conversion rate ≥ X%]

**Legal & Compliance:**
- [ ] Terms of Service updated (if needed)
- [ ] Privacy Policy updated (if needed)
- [ ] Legal review completed
- [ ] Compliance certifications obtained (if applicable)

**Product Sign-Off:**
- Product Manager: ____________  Date: ______
- Marketing Lead: ____________  Date: ______
- CEO/Stakeholder: ____________  Date: ______

---

## Go / No-Go Decision Matrix

<!-- GUIDANCE: Final shipping decision criteria. -->

**Shipping Decision Checklist:**

| Category | Criteria | Status | Required? |
|----------|----------|--------|-----------|
| **Code Quality** | Coverage ≥ 80%, 0 critical bugs | [ ] Pass | YES |
| **Testing** | All tests pass, QA sign-off | [ ] Pass | YES |
| **Performance** | Meets p95 latency targets | [ ] Pass | YES |
| **Security** | 0 critical vulnerabilities | [ ] Pass | YES |
| **Accessibility** | WCAG AA compliance | [ ] Pass | YES |
| **Documentation** | All docs complete | [ ] Pass | YES |
| **Deployment** | Runbook tested, rollback ready | [ ] Pass | YES |
| **Product** | Features meet acceptance criteria | [ ] Pass | YES |
| **Business** | Stakeholder approval | [ ] Pass | YES |

**Go/No-Go Vote:**

| Role | Go/No-Go | Comments | Date |
|------|----------|----------|------|
| Engineering Lead | [ ] Go [ ] No-Go | [Reason if no-go] | ___ |
| Product Manager | [ ] Go [ ] No-Go | [Reason if no-go] | ___ |
| QA Lead | [ ] Go [ ] No-Go | [Reason if no-go] | ___ |
| DevOps Lead | [ ] Go [ ] No-Go | [Reason if no-go] | ___ |

**Final Decision:** [ ] GO TO PRODUCTION [ ] NO-GO (Defer to Phase X+1)

**Approval Sign-Off:**
CEO / Executive Sponsor: ____________  Date: ______

---

## Post-Launch Monitoring

<!-- GUIDANCE: How do we monitor phase health in first week post-launch? -->

**Critical Metrics (First 7 Days):**
- Error rate < 0.1%
- Response time p95 < 200ms
- Uptime ≥ 99.9%
- User adoption rate: [target]

**Daily Check-Ins:**
- [ ] Day 1: Deployment successful, no critical issues
- [ ] Day 2-3: Usage patterns normal, no anomalies
- [ ] Day 4-7: Feature adoption healthy, user feedback positive

**Rollback Triggers:**
- If error rate > 1%, rollback immediately
- If P95 latency > 1 second, investigate and rollback if unresolvable
- If data integrity issue detected, rollback immediately

**Post-Launch Retro (7 Days):**
- What went well?
- What could be better?
- Action items for future phases

---

**Related Documents:**
- **01-scope.md** — Phase scope and boundaries
- **02-feature-summary.md** — Feature inventory
- **10-testing-strategy.md** — Testing approach and coverage
