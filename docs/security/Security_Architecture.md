# TopNotch Marketplace

# Security Architecture

> Version: 1.0
>
> This document defines the mandatory security controls for the platform.

# Security Objectives

- Protect user accounts
- Protect admin functionality
- Protect business data
- Prevent common web attacks
- Maintain auditability
- Meet OWASP ASVS principles where practical

---

# Authentication

## Passwords

- Argon2id preferred (bcrypt acceptable)
- Minimum length: 12
- Never log passwords
- Never return hashes
- Password reset tokens expire after 15 minutes

## JWT

Access Token

- Lifetime: 15 minutes

Refresh Token

- Lifetime: 30 days
- HttpOnly cookie for web
- Secure storage for mobile
- Rotate on every refresh
- Revoke on logout

---

# Authorization

Roles:

- CUSTOMER
- MODERATOR
- ADMIN

Every protected endpoint requires:

1. Authentication
2. RBAC permission check
3. Ownership validation (where applicable)

Never trust client-supplied roles.

---

# API Protection

- Helmet
- CORS allowlist
- Compression
- Rate limiting
- Request size limits
- Request ID on every request

Suggested limits:

- Login: 5/min/IP
- Register: 5/hour/IP
- Search: 120/min
- Upload: 20/hour/user

---

# Input Validation

Validate using Zod before controllers.

Reject:

- Unknown fields
- Invalid ObjectIds
- Invalid URLs
- Oversized payloads
- Invalid MIME types

Sanitize:

- Strings
- HTML
- Mongo operators

---

# NoSQL Injection

- strictQuery enabled
- sanitizeFilter enabled
- Never pass client filters directly to MongoDB

---

# XSS Prevention

- Escape rendered user content
- Sanitize rich text
- Strict Content Security Policy (web)

---

# CSRF

Web:

- CSRF tokens for cookie-authenticated endpoints

Mobile:

- Not required when using Authorization headers

---

# File Upload Security

Allowed:

- jpg
- jpeg
- png
- webp
- mp4

Maximum sizes:

- Images: 10 MB
- Videos: 100 MB

Verify:

- MIME type
- File signature
- Virus scanning (future)

Store:

- Cloudinary only

---

# Secrets

Never commit:

- API keys
- JWT secrets
- Database URIs

Use:

- Environment variables
- Secret manager in production

Rotate secrets periodically.

---

# Logging

Log:

- Login attempts
- Admin actions
- Permission failures
- Upload failures
- Security events

Never log:

- Passwords
- Tokens
- Payment data

---

# Audit Trail

Record:

- Actor
- Action
- Entity
- Previous values
- New values
- Timestamp
- IP
- User Agent

Audit logs are immutable.

---

# Database Security

- Least privilege DB user
- TLS enabled
- Backups daily
- Point-in-time recovery where available

Indexes reviewed periodically.

---

# Monitoring

Alert on:

- Multiple failed logins
- Excessive API requests
- Privilege escalation
- Suspicious admin actions
- Unusual upload activity

---

# Dependency Security

- Dependabot/Renovate
- npm audit in CI
- Snyk or similar (optional)

---

# Backup & Recovery

- Daily automated backups
- Weekly restore test
- Backup encryption
- Off-site backup retention

---

# Security Headers

- Content-Security-Policy
- X-Content-Type-Options
- Referrer-Policy
- Permissions-Policy
- Strict-Transport-Security

---

# Production Checklist

- HTTPS only
- HSTS enabled
- Strong TLS
- Rate limiting
- RBAC enabled
- Audit logging enabled
- Input validation enabled
- Security headers enabled
- Secrets externalized
- Automated backups enabled
- CI security scans enabled

---

# OWASP Coverage

Mitigations included for:

- Broken Access Control
- Cryptographic Failures
- Injection
- Insecure Design
- Security Misconfiguration
- Vulnerable Components
- Authentication Failures
- Integrity Failures
- Logging & Monitoring
- SSRF (deny by default for outbound requests)
