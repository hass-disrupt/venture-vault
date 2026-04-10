---
title: Logging Standards & Conventions
status: approved
version: "1.0"
created: 2026-03-09
updated: 2026-03-09
owner: Engineering Lead
tags: [logging, standards, observability, structured-logs, json]
---

# Logging Standards & Conventions

All application logs must follow these standards for consistency, security, and searchability.

## Log Format

### Structured JSON Logging

All logs must be emitted as JSON for machine parsing and aggregation.

**Required Fields:**
```json
{
  "timestamp": "2026-03-09T14:23:45.123Z",    // ISO 8601 UTC
  "level": "INFO",                              // DEBUG | INFO | WARN | ERROR | FATAL
  "logger": "service-name",                     // Component/service emitting log
  "message": "User login successful",           // Human-readable message
  "traceId": "trace_abc123def456",             // Distributed trace ID (if applicable)
  "attributes": {                               // Context-specific key-value pairs
    "userId": "user_123",
    "orgId": "org_456",
    "method": "workos_sso",
    "duration_ms": 245
  }
}
```

**Log Format Example Output:**
```
{"timestamp":"2026-03-09T14:23:45.123Z","level":"INFO","logger":"auth-service","message":"User login successful","traceId":"trace_abc123def456","attributes":{"userId":"user_123","orgId":"org_456","method":"workos_sso","duration_ms":245}}
```

### Log Levels

Use appropriate log levels for each type of event:

#### DEBUG
**When**: Development and detailed troubleshooting
**Retention**: 7 days (auto-purged in production)
**Examples**:
- Function entry/exit
- Variable values at checkpoints
- Detailed loop iterations
- Cache hits/misses

```json
{
  "level": "DEBUG",
  "message": "Processing batch payment",
  "attributes": {
    "batchId": "batch_789",
    "count": 150,
    "processedSoFar": 42
  }
}
```

#### INFO
**When**: Significant application events
**Retention**: 30 days
**Examples**:
- User signup/login
- Job completion
- Feature activation
- Configuration changes
- Daily summaries

```json
{
  "level": "INFO",
  "message": "User signup completed",
  "attributes": {
    "userId": "user_123",
    "source": "google_oauth",
    "signupDate": "2026-03-09"
  }
}
```

#### WARN
**When**: Potentially harmful situations (degraded but functioning)
**Retention**: 30 days
**Examples**:
- Retry attempts (after first failure)
- Slow operation (but still successful)
- Deprecated API usage
- Near-threshold conditions
- Fallback behavior activated

```json
{
  "level": "WARN",
  "message": "Slow database query",
  "attributes": {
    "query": "SELECT * FROM documents WHERE org_id=?",
    "duration_ms": 1250,
    "threshold_ms": 1000,
    "rowsReturned": 10000
  }
}
```

#### ERROR
**When**: Recoverable errors (user-impacting but recoverable)
**Retention**: 30 days, indexed in error tracker
**Examples**:
- API call failed (will retry)
- User validation failed
- Payment processing failed
- Third-party integration error
- Expected error cases

```json
{
  "level": "ERROR",
  "message": "Payment processing failed",
  "attributes": {
    "userId": "user_123",
    "orderId": "order_456",
    "stripError": "card_declined",
    "retryCount": 2,
    "nextRetryAt": "2026-03-09T14:30:00Z"
  }
}
```

#### FATAL
**When**: Unrecoverable errors (service must stop)
**Retention**: 2 years (critical audit trail)
**Examples**:
- Database connection lost (cannot recover)
- Out of memory error
- Corrupted data structure
- Missing required configuration
- Critical security violation

```json
{
  "level": "FATAL",
  "message": "Database connection pool exhausted",
  "attributes": {
    "maxConnections": 100,
    "activeConnections": 100,
    "waitingRequests": 15
  }
}
```

## What to Log

### Always Log

#### API Requests & Responses
```javascript
// On request received
logger.info('API request', {
  method: req.method,
  path: req.path,
  userId: req.user?.id,
  orgId: req.user?.orgId,
  traceId: req.traceId,
  ip: req.ip,
  userAgent: req.headers['user-agent']
});

// On response sent
logger.info('API response', {
  method: req.method,
  path: req.path,
  status: res.statusCode,
  duration_ms: Date.now() - startTime,
  userId: req.user?.id
});
```

#### Authentication Events
```javascript
// Login
logger.info('User login', {
  userId: user.id,
  orgId: user.orgId,
  method: 'workos_sso',
  provider: 'okta'
});

// Permission check
logger.info('Permission check', {
  userId: user.id,
  orgId: user.orgId,
  action: 'update_document',
  resource: 'doc_789',
  granted: true
});
```

#### Database Operations
```javascript
logger.info('Database query', {
  table: 'documents',
  operation: 'select',
  duration_ms: 145,
  rowsAffected: 25
});
```

#### Error & Exception Handling
```javascript
try {
  // operation
} catch (error) {
  logger.error('Operation failed', {
    operation: 'processPayment',
    errorMessage: error.message,
    errorCode: error.code,
    stack: error.stack,
    userId: user.id,
    context: { orderId: 'order_123' }
  });
}
```

#### Business Events
```javascript
logger.info('Document created', {
  userId: user.id,
  orgId: user.orgId,
  documentId: doc.id,
  documentType: 'project',
  templateUsed: true
});
```

### Sometimes Log

#### Cache Operations
```javascript
// Log cache misses (but not hits, too verbose)
if (!cached) {
  logger.debug('Cache miss', {
    key: cacheKey,
    source: 'database'
  });
}
```

#### Retry Attempts
```javascript
// Log on retry, not on initial attempt
logger.warn('Retry attempt', {
  operation: 'sendEmail',
  attempt: 2,
  error: 'timeout',
  nextRetryIn_ms: 5000
});
```

#### Performance Warnings
```javascript
if (duration_ms > threshold_ms) {
  logger.warn('Slow operation', {
    operation: 'generateReport',
    duration_ms: 2500,
    threshold_ms: 1000
  });
}
```

## What NOT to Log

### Never Log

#### Passwords & Secrets
```javascript
// WRONG - DO NOT DO THIS
logger.info('User login', { password: req.body.password });
logger.debug('Config loaded', { dbPassword: config.db.password });

// CORRECT
logger.info('User login', { username: req.body.username });
```

#### API Keys & Tokens
```javascript
// WRONG
logger.debug('API initialized', { apiKey: 'sk_live_abc123' });
logger.info('Auth response', { token: 'eyJhbGciOi...' });

// CORRECT
logger.debug('API initialized', { provider: 'stripe' });
logger.info('Auth response', { userId: 'user_123', expiresIn: 3600 });
```

#### Payment Information
```javascript
// WRONG
logger.info('Payment processed', {
  cardNumber: '4111-1111-1111-1111',
  cvv: '123',
  amount: 99.99
});

// CORRECT
logger.info('Payment processed', {
  cardLast4: '1111',
  amount: 99.99,
  status: 'success',
  processedAt: '2026-03-09T14:23:45Z'
});
```

#### Personally Identifiable Information (PII)
```javascript
// WRONG
logger.info('User updated', {
  email: 'john@company.com',
  phone: '555-1234',
  ssn: '123-45-6789',
  address: '123 Main St'
});

// CORRECT
logger.info('User updated', {
  userId: 'user_123',
  fieldsUpdated: ['email', 'phone'],
  updateCount: 2
});
```

#### SQL Queries & Raw Requests
```javascript
// WRONG
logger.debug('Executing query', {
  sql: `SELECT * FROM users WHERE email = '${email}'`
});

// CORRECT
logger.debug('Database query', {
  table: 'users',
  operation: 'select',
  duration_ms: 145
});
```

#### Internal URLs & IPs
```javascript
// WRONG
logger.debug('Cache call', {
  url: 'https://internal-cache.example.com:6379',
  ip: '10.0.2.15'
});

// CORRECT
logger.debug('Cache operation', {
  service: 'redis',
  operation: 'get',
  duration_ms': 5
});
```

### Redaction Function

Create a redaction utility to filter sensitive data:

```javascript
function sanitizeLog(obj) {
  const sensitive = ['password', 'apiKey', 'token', 'secret', 'creditCard', 'cvv', 'ssn', 'phone'];
  const sanitized = JSON.parse(JSON.stringify(obj));
  
  function redact(obj) {
    for (let key in obj) {
      if (sensitive.some(s => key.toLowerCase().includes(s))) {
        obj[key] = '***REDACTED***';
      } else if (typeof obj[key] === 'object') {
        redact(obj[key]);
      }
    }
  }
  redact(sanitized);
  return sanitized;
}

// Usage
logger.info('Process user', sanitizeLog(userData));
```

## Log Context

### Trace & Request IDs

Every request should have a unique trace ID for correlation:

```javascript
// Express middleware
app.use((req, res, next) => {
  const traceId = req.get('x-trace-id') || generateUUID();
  res.set('x-trace-id', traceId);
  
  // Add to request context
  req.traceId = traceId;
  
  // All logs include trace ID
  logger.info('Request received', { 
    traceId,
    path: req.path,
    method: req.method 
  });
  
  next();
});
```

### User & Organization Context

Include user/org context in relevant logs:

```javascript
// Instead of logging bare event
logger.info('Document created');

// Always include context
logger.info('Document created', {
  userId: user.id,
  orgId: user.orgId,
  documentId: doc.id,
  traceId: req.traceId
});
```

## Log Aggregation

### CloudWatch Logs

**Search syntax**:
```
# Find all errors in last hour
fields @timestamp, @message, userId
| filter @message like /ERROR/
| stats count() by userId

# Find slow API requests
fields @timestamp, duration_ms, path
| filter duration_ms > 500
| stats avg(duration_ms) as avg_duration by path
```

### Querying Logs

**Common queries**:
```
# Errors by user in last 24h
fields @timestamp, userId, @message
| filter level = "ERROR"
| stats count() as error_count by userId

# API latency percentiles
fields @timestamp, duration_ms
| filter logger = "api-server"
| stats pct(duration_ms, 50), pct(duration_ms, 95), pct(duration_ms, 99)

# Failed authentication attempts
fields @timestamp, userId, method
| filter message like /login.*fail/ OR status = 401
| stats count() as failed_logins by userId
```

## Implementation Guide

### Node.js (Winston)

```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

// Usage
logger.info('User login', {
  userId: 'user_123',
  method: 'sso'
});
```

### Python (Structlog)

```python
import structlog

logger = structlog.get_logger()

# Usage
logger.info('user_login', userId='user_123', method='sso')
```

### TypeScript

```typescript
interface LogContext {
  userId?: string;
  orgId?: string;
  traceId?: string;
  [key: string]: any;
}

function logInfo(message: string, context: LogContext = {}) {
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    level: 'INFO',
    logger: 'app',
    message,
    attributes: context
  }));
}
```

## Log Retention

| Log Type | Hot Storage | Cold Storage | Deletion |
|----------|-----------|-------------|----------|
| INFO/WARN | 30 days | 2 years (archive) | Auto-delete after 2 years |
| ERROR | 30 days | 2 years (archive) | Auto-delete after 2 years |
| DEBUG | 7 days | None | Auto-delete after 7 days |
| FATAL | 30 days | 7 years (compliance) | Never auto-delete |

## Auditing & Compliance

**Logs are auditable evidence** for compliance (SOC2, GDPR, incident investigation).

### Compliance Logging

Ensure these events are always logged:
- User authentication (success/failure)
- Authorization decisions (grant/deny)
- Data access (read/write/delete)
- Administrative actions (user management, configuration changes)
- Security events (failed attempts, permission escalation)

### Log Immutability

- Logs written to immutable storage (append-only)
- No post-facto log modification
- Centralized logging prevents local tampering

---

## Related Documents

- `07-Engineering/Observability/README.md` — Overall observability framework
- `06-Architecture/Security.md` — Secure logging practices
- CloudWatch Logs: [AWS documentation](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/)

**Last updated**: March 2026
**Next review**: June 2026

