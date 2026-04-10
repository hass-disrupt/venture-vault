---
title: Observability Framework & Standards
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: Engineering Lead
tags: [observability, logging, monitoring, alerting, tracing, metrics]
---

# Observability Framework & Standards

Observability is the foundation of reliable systems. This document defines our logging, monitoring, metrics, alerting, and tracing standards.

## Observability Pillars

The three pillars of observability work together to provide visibility into system behavior:

1. **Logging**: Discrete events and state changes (structured, detailed)
2. **Metrics**: Quantitative measurements (aggregated, time-series)
3. **Tracing**: Request flow across services (distributed, causal)

```
Logs → "User ID 456 performed action X at 10:30:45"
Metrics → "5000 requests/minute, 95th percentile latency 250ms"
Traces → "Request starts at API → calls DB (150ms) → calls external service (200ms)"
```

## Logging Standards

See: `07-Engineering/Observability/Logging-Standards.md`

### Quick Reference

**Log Format**: Structured JSON (not plain text)

```json
{
  "timestamp": "2026-03-09T14:23:45.123Z",
  "level": "INFO",
  "logger": "auth-service",
  "message": "User login successful",
  "userId": "user_456",
  "orgId": "org_789",
  "traceId": "trace_abc123",
  "attributes": {
    "method": "workos_sso",
    "duration_ms": 245
  }
}
```

**Log Levels**:
| Level | When to Use | Example |
|-------|-----------|---------|
| DEBUG | Detailed info for developers | Variable values, function entry/exit |
| INFO | Significant application events | Login success, job completion |
| WARN | Potentially harmful situations | Retry attempt #3, slow query detected |
| ERROR | Recoverable errors | Failed API call with retry, validation failure |
| FATAL | Unrecoverable errors | Database connection lost, out of memory |

**What to Log**:
- ✓ API requests (method, path, status, duration)
- ✓ Authentication events (login, logout, permission checks)
- ✓ Database operations (query count, duration)
- ✓ Errors and exceptions (stack trace, context)
- ✓ Business events (user signup, payment processed)

**What NOT to Log**:
- ✗ Passwords or API keys
- ✗ Credit card numbers or payment tokens
- ✗ Personal information (SSN, phone, address)
- ✗ JWT tokens or session cookies
- ✗ Internal IP addresses
- ✗ Source code or SQL queries

**Log Retention**: 
- Hot storage (searchable): 30 days
- Cold storage (archived): 2 years
- Delete after retention period automatically

## Metrics

### Key Metrics by Service

**API Service**:
- Request rate (requests/second by endpoint)
- Response time (p50, p95, p99 latency)
- Error rate (4xx, 5xx errors)
- Authentication success rate

**Database**:
- Query count (queries/second)
- Query duration (p95, p99)
- Slow queries (>1000ms)
- Connection pool utilization

**Frontend**:
- Page load time (Core Web Vitals: LCP, FID, CLS)
- JavaScript error rate
- User interactions per session
- Feature usage (e.g., "created_project" events)

### Metrics Storage

**Tool**: Prometheus (scrapes endpoints)
**Retention**: 15 days (real-time queries)
**Long-term**: CloudWatch (push metrics, 1-year retention)

**Example metric:**
```
http_request_duration_seconds{endpoint="/api/auth/login",status="200"} 0.245
http_request_duration_seconds{endpoint="/api/auth/login",status="401"} 0.089
```

## Alerting

### Alert Strategy

**Alert Philosophy**: Alert on symptoms, not on causes.

**Bad**: "CPU usage > 80%" (could be expected)
**Good**: "API response time > 500ms" (users are affected)

### Common Alerts

| Alert | Threshold | Severity | Action |
|-------|-----------|----------|--------|
| API response time p95 | >500ms | Warning | Check for slow queries |
| Error rate | >1% | Critical | Page on-call, start investigation |
| Database connection pool | >80% utilized | Warning | Prepare to scale |
| Disk usage | >85% | Warning | Monitor growth |
| Failed logins | >10/minute | Warning | Check for attack |
| Unhandled exceptions | >5/minute | Critical | Page on-call |

### Alert Channels

| Severity | Channel | Response Time |
|----------|---------|----------------|
| Critical | PagerDuty + Slack + SMS | Immediate |
| Warning | Slack + email | Within 1 hour |
| Info | Slack only | Best effort |

**Alert Fatigue Prevention**:
- Alert thresholds tuned to avoid false positives
- Minimum alert frequency: 5 minutes between repeat alerts
- Automatic resolution: Alert cleared when condition is no longer true

## Distributed Tracing

### Trace Standards

A trace represents one request flowing through the system:

```
Trace ID: trace_abc123
├─ Span: frontend (client) [0-1000ms]
├─ Span: api_gateway (HTTP handler) [100-950ms]
│  ├─ Span: auth_check (WorkOS) [100-250ms]
│  ├─ Span: database_query (fetch user) [300-400ms]
│  └─ Span: cache_set (Redis) [900-920ms]
└─ Response sent
```

### Trace Implementation

**Tool**: OpenTelemetry (vendor-agnostic)
**Backend**: Jaeger (open-source) or Datadog APM

**Instrumentation**:
- Auto-instrumentation for common libraries (HTTP, database, cache)
- Manual spans for business logic
- Propagate trace ID through all logs and metrics

**Example**:
```javascript
const tracer = opentelemetry.trace.getTracer('app');
const span = tracer.startSpan('processPayment');
try {
  const result = await stripe.charge(amount);
  span.addEvent('payment_success', { amount, stripeId: result.id });
} catch (error) {
  span.recordException(error);
  throw error;
} finally {
  span.end();
}
```

### Trace Retention

- Sampled traces (all errors, slow requests >500ms): 30 days
- Random sampling (10% of fast requests): 7 days

## Dashboards

### Standard Dashboards

**Dashboard 1: System Health**
- API response time (p95)
- Error rate (5min moving average)
- Database query latency
- Memory/CPU usage
- Disk utilization

**Dashboard 2: Application Metrics**
- Requests per second by endpoint
- Authentication success rate
- Feature usage (events/minute)
- User sign-ups per hour
- Payment processing volume

**Dashboard 3: Business Metrics**
- Active users (last 24h)
- Signups (last 7d)
- Churn rate
- Feature adoption
- NPS score (if tracked)

**Access**: [Team members get read access to all dashboards]

## Error Tracking

### Error Reporting

**Tool**: Sentry

**Auto-captured**:
- Unhandled exceptions (JavaScript, backend)
- Promise rejections
- API errors (4xx, 5xx)
- Performance issues (slow transactions)

**Source Maps**: Published with every release for JavaScript stack trace resolution

**Error Grouping**:
- Errors grouped by stack trace fingerprint
- Deduplicate similar errors across releases
- Group releases for before/after comparison

**Error Severity**:
| Level | Example | Action |
|-------|---------|--------|
| Fatal | Out of memory, database gone | Page on-call |
| Error | Unhandled exception | Review before release |
| Warning | Deprecated API usage | Review when convenient |
| Info | Expected edge cases | Track for analysis |

## Monitoring Runbook

### System is Slow

1. Check API response time dashboard → identify slow endpoint
2. Check database query metrics → identify slow query
3. Pull trace for slow request → see where time is spent
4. Escalate to on-call engineer if P95 latency > 500ms

### Error Rate Spiking

1. Check Sentry for common error pattern
2. Check for recent deployments
3. If caused by recent change: rollback or hotfix
4. Update on-call status page
5. Post-mortem once resolved

### Database Issues

1. Check connection pool utilization
2. Check slow query log for long-running queries
3. Check for locks or high load
4. Contact database team for scaling

---

## Implementation Checklist

For every service, ensure:

- [ ] Structured logging (JSON format)
- [ ] Log levels appropriate and configured
- [ ] No sensitive data in logs
- [ ] Metrics exported (Prometheus format)
- [ ] Key metrics instrumented
- [ ] Alerts configured for critical paths
- [ ] Distributed tracing enabled
- [ ] Dashboards created
- [ ] Error tracking configured (Sentry)
- [ ] Runbooks documented
- [ ] Team trained on observability tools

## Tools & Stack

| Purpose | Tool | Cost | Status |
|---------|------|------|--------|
| Log aggregation | CloudWatch + ELK (future) | $200/mo | In use |
| Metrics & monitoring | Prometheus + CloudWatch | Free/included | In use |
| Alerting | CloudWatch Alarms + PagerDuty | $300/mo | In use |
| Distributed tracing | Jaeger (self-hosted) | Free | Planning |
| Error tracking | Sentry | $500/mo | In use |
| Dashboards | CloudWatch + Grafana | Free/included | In use |

## Training

**Required for all engineers**:
- [ ] Understanding log levels and when to use each
- [ ] How to search logs in CloudWatch
- [ ] How to read metrics and dashboards
- [ ] How to set up alerts for your service
- [ ] On-call procedures and runbooks

**Training resources**:
- Observability training deck: [Link]
- Sentry setup guide: [Link]
- Prometheus/Grafana tutorial: [Link]

## Review & Optimization

**Quarterly review**:
- [ ] Analyze alert effectiveness (false positive rate <5%)
- [ ] Review metrics and identify gaps
- [ ] Update dashboards based on feature changes
- [ ] Document new common issues in runbooks
- [ ] Validate retention policies align with compliance needs

---

## Related Documents

- `07-Engineering/Observability/Logging-Standards.md` — Detailed logging conventions
- `06-Architecture/Security.md` — Secure logging (what not to log)
- `skills/ops/` — Operational procedures

**Last updated**: March 2026
**Next review**: June 2026

