# TopNotch Marketplace

# Backend Architecture

> Version: 1.0

## Goals

- Modular Monolith
- Clean Architecture
- Feature-first organization
- Easy AI-assisted development
- Future microservice extraction

---

# Architecture Overview

```text
Client
   │
Routes
   │
Controllers
   │
Services
   │
Repositories
   │
MongoDB
```

Cross-cutting layers:

- Authentication
- Authorization (RBAC)
- Validation
- Logging
- Error Handling
- File Storage
- Notifications

---

# Feature Modules

```text
src/
├── modules/
│   ├── auth/
│   ├── users/
│   ├── games/
│   ├── categories/
│   ├── products/
│   ├── search/
│   ├── wishlist/
│   ├── promotions/
│   ├── reviews/
│   ├── giveaways/
│   ├── banners/
│   ├── notifications/
│   ├── uploads/
│   └── analytics/
├── shared/
├── config/
├── app.ts
└── server.ts
```

Each module owns:

- model
- repository
- service
- controller
- routes
- validators
- DTOs
- types
- tests

---

# Request Lifecycle

```text
HTTP Request
    ↓
Express Route
    ↓
Authentication
    ↓
RBAC
    ↓
Validation
    ↓
Controller
    ↓
Service
    ↓
Repository
    ↓
MongoDB
    ↓
Response Formatter
```

---

# Layer Responsibilities

## Controller

- Parse request
- Call service
- Return response
- No business logic

## Service

- Business rules
- Transactions
- Calls repositories
- Emits events

## Repository

- Database access only
- Aggregations
- Queries
- Pagination

Never access Mongoose directly from controllers.

---

# Shared Components

```text
shared/
├── auth/
├── cache/
├── constants/
├── database/
├── errors/
├── events/
├── logger/
├── middleware/
├── responses/
├── storage/
├── utils/
└── validators/
```

---

# Validation

Use Zod for:

- request body
- params
- query
- environment variables

Reject invalid requests before controllers.

---

# Authentication

- JWT Access Token
- Refresh Token
- Password hashing (bcrypt)
- Optional device tracking

---

# Authorization

Roles:

- ADMIN
- MODERATOR
- CUSTOMER

RBAC middleware checks permissions before controllers.

---

# Error Handling

Centralized error middleware.

Standard format:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

---

# Logging

Use Pino.

Log:

- requests
- responses
- errors
- admin actions
- authentication events

---

# File Uploads

Client
→ Upload API
→ Cloudinary
→ Store URL in MongoDB

Never store binary files in MongoDB.

---

# Search

Current:

- MongoDB text indexes

Future:

- Meilisearch

Service abstraction prevents frontend changes.

---

# Background Jobs

Queue-ready modules:

- notifications
- analytics
- image processing
- search indexing

Initially synchronous, later migrate to BullMQ + Redis.

---

# Configuration

Environment files:

```text
.env
.env.development
.env.production
.env.test
```

---

# Coding Standards

- TypeScript strict mode
- ESLint
- Prettier
- Feature-first folders
- No business logic in controllers
- Repository pattern
- DTOs for API contracts
- Named exports
- Async/await only

---

# Testing Strategy

- Unit tests (services)
- Integration tests (repositories)
- API tests (controllers)
- End-to-end tests (critical flows)

---

# Scalability Roadmap

Phase 1:

- Modular monolith

Phase 2:

- Redis
- BullMQ

Phase 3:

- Extract Search service
- Extract Notification service
- CDN
- Read replicas

This architecture keeps the project simple for a solo developer while allowing future growth without major rewrites.
