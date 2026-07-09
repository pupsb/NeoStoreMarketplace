# System Architecture (Version 2)

> Status: Canonical Architecture Blueprint

## Purpose

Defines the overall architecture of the Marketplace Platform and acts as the master blueprint for backend, admin, mobile, infrastructure, and future scaling.

---

# Architecture Style

- Modular Monolith
- API First
- Mobile First
- Domain-Oriented Design
- Security by Design
- Event-Ready
- AI-Friendly Engineering

---

# High-Level Components

```text
Mobile App (Expo)
        |
Admin Panel (React)
        |
   HTTPS / REST API
        |
   NestJS Backend
        |
+---------------------------+
| Domain Modules            |
| Auth                      |
| Users                     |
| Games                     |
| Categories                |
| Products                  |
| Search                    |
| Uploads                   |
| Reviews                   |
| Wishlist                  |
| Promotions                |
| Giveaways                 |
| Notifications             |
| Analytics                 |
+---------------------------+
        |
 Repository Layer
        |
 MongoDB
```

---

# Monorepo Layout

```text
apps/
  backend/
  admin/
  mobile/

packages/
  shared-types/
  shared-utils/
  shared-config/
  ui/

docs/
specs/
infra/
```

---

# Request Lifecycle

Request
→ Guard
→ Interceptor
→ Validation Pipe
→ Controller
→ Service
→ Repository
→ MongoDB
→ Response

---

# Module Rules

Each module owns:

- Controllers
- Services
- DTOs
- Validation
- Repository
- Database models
- Tests

Modules communicate only through services or published events.

---

# Infrastructure

Backend:

- NestJS
- MongoDB
- Mongoose

Supporting Services:

- Redis
- BullMQ
- Cloudinary
- Firebase Cloud Messaging

Development:

- Docker Compose

Production:

- Docker
- Nginx
- GitHub Actions CI/CD

---

# Search Strategy

Phase 1:

- MongoDB Text Search

Phase 2:

- Meilisearch

Search implementation must be abstracted behind a SearchService.

---

# Background Jobs

BullMQ + Redis will process:

- Notifications
- Search indexing
- Image optimization
- Analytics aggregation
- Scheduled tasks

---

# Observability

Logging:

- Pino

Health Endpoints:

- /health
- /ready

Future:

- OpenTelemetry
- Prometheus metrics

---

# Security

- JWT Authentication
- RBAC
- Audit Logging
- Zod Validation
- Helmet
- Rate Limiting
- Secure Secrets Management

---

# Scalability Roadmap

Stage 1

- Single NestJS instance
- Single MongoDB database

Stage 2

- Redis caching
- Background workers
- CDN

Stage 3

- Multiple backend instances
- MongoDB replica set
- Dedicated search service
- Horizontal scaling

---

# Engineering Principles

- SOLID
- DRY
- KISS
- Explicit contracts
- Testability
- Security first
- Feature-first organization

---

# Development Order

1. Repository
2. Monorepo
3. Backend Foundation
4. Admin Foundation
5. Mobile Foundation
6. Shared Infrastructure
7. Authentication
8. Games
9. Categories
10. Products
11. Search
12. Remaining modules
13. Production Hardening
