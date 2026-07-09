# Backend Architecture (Version 2)

> Status: Canonical Backend Blueprint

## Purpose

Defines the backend architecture for the Marketplace Platform. All backend development must conform to this document.

---

# Technology Stack

- NestJS
- TypeScript
- MongoDB
- Mongoose
- Redis
- BullMQ
- Passport
- JWT
- Zod
- Pino
- Helmet
- Swagger

---

# Design Principles

- Modular Monolith
- Feature-first organization
- Dependency Injection
- Repository Pattern
- SOLID
- Security by Design
- Test-first mindset

---

# Request Lifecycle

HTTP Request
→ Middleware
→ Guard
→ Interceptor (pre)
→ Validation Pipe
→ Controller
→ Service
→ Repository
→ MongoDB
→ Service
→ Interceptor (post)
→ Response

---

# Module Structure

Every module contains:

- module.ts
- controller.ts
- service.ts
- repository.ts
- dto/
- validators/
- schemas/
- interfaces/
- tests/

No business logic outside services.

---

# Shared Modules

- Config
- Logger
- Database
- Auth
- Common
- Health
- Queue
- Storage

---

# Authentication

- JWT access tokens
- Refresh token rotation
- Passport strategies
- RBAC Guards
- Ownership Guards
- Audit logging

---

# Validation

- Zod schemas
- Global validation pipe
- Reject unknown fields
- Validate ObjectIds
- Sanitize input

---

# Error Handling

Global exception filter.

Standard error response:

- statusCode
- error
- message
- requestId
- timestamp

Never expose stack traces in production.

---

# Logging

Use Pino.

Log:

- Requests
- Errors
- Admin actions
- Security events

Never log secrets or credentials.

---

# Data Access

Repositories are the only layer that interacts with MongoDB.

Rules:

- No queries inside controllers
- No queries inside services except through repositories
- Proper indexes required
- Soft deletes supported

---

# Background Jobs

BullMQ queues:

- Notifications
- Image processing
- Search indexing
- Analytics
- Scheduled maintenance

---

# Security

Mandatory:

- Helmet
- CORS allowlist
- Rate limiting
- RBAC
- JWT
- Audit logging
- Input validation

---

# Testing

Every module includes:

- Unit tests
- Repository tests
- Controller tests
- Integration tests (where applicable)

---

# Performance

- Pagination
- Projection
- Efficient indexes
- Lean queries where appropriate
- Avoid unnecessary populate()

---

# Folder Layout

```text
apps/backend/src/

common/
config/
modules/

modules/
  auth/
  users/
  games/
  categories/
  products/
  uploads/
  search/
  reviews/
  wishlist/
  promotions/
  giveaways/
  notifications/
  analytics/

main.ts
app.module.ts
```

---

# Definition of Done

A backend feature is complete only if:

- Compiles successfully
- Passes lint
- Passes tests
- Follows module architecture
- Includes validation
- Includes security
- Includes logging
- Uses repositories
- Is documented
- Is production-ready
