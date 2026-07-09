# TopNotch Marketplace

# System Architecture

> Version: 1.0

## Purpose

This document is the master engineering blueprint for the platform.

---

# Architecture Style

- Modular Monolith
- API First
- Domain Driven Modules
- Event Ready
- Cloud Native
- Mobile First
- Security by Design

---

# C4 - Context

```text
Customers
      \
       \         +----------------+
        +------> | Mobile App     |
        |        +----------------+
        |                 |
Admin --+------> +----------------+
                 | Admin Panel    |
                 +----------------+
                          |
                     HTTPS REST
                          |
                 +----------------+
                 | Backend API    |
                 +----------------+
                    |    |      |
              MongoDB Cloudinary Firebase
```

---

# Container View

```text
apps/
├── mobile
├── admin
└── backend

Infrastructure
├── MongoDB
├── Cloudinary
├── Firebase FCM
└── Redis (Phase 2)
```

---

# Internal Modules

- Authentication
- Users
- Games
- Categories
- Products
- Search
- Wishlist
- Reviews
- Promotions
- Giveaways
- Notifications
- Uploads
- Analytics

Each module owns:

- Models
- Business Logic
- APIs
- Validation
- Tests

Modules communicate only through services/events.

---

# Dependency Rules

```text
Route
 ↓
Controller
 ↓
Service
 ↓
Repository
 ↓
MongoDB
```

Forbidden:

- Controller → Database
- Route → Service bypass
- Module accessing another module's database directly

---

# Event Flow

Example:

```text
Admin Publishes Product
        ↓
Product Module
        ↓
ProductCreated Event
        ├── Search Index Update
        ├── Notification Queue
        └── Analytics Counter
```

Implement synchronously first, migrate to events/BullMQ later.

---

# Caching Strategy

Phase 1

- No cache

Phase 2

- Redis
- Product cache
- Search cache
- Banner cache

---

# Search Strategy

Current:

- MongoDB text indexes

Future:

- Meilisearch

Abstract search behind SearchService.

---

# Background Jobs

Future workers:

- Notifications
- Search indexing
- Image optimization
- Analytics aggregation
- Cleanup tasks

Technology:

- BullMQ + Redis

---

# Observability

Logging:

- Pino

Metrics:

- Prometheus compatible (future)

Tracing:

- OpenTelemetry ready

Health Endpoints:

- /health
- /ready

---

# Configuration

Environment variables only.

Required:

- Database URI
- JWT secrets
- Cloudinary credentials
- Firebase credentials
- Redis URL (future)

---

# Scalability Roadmap

## Stage 1

- 0–10k users
- Single backend
- Single MongoDB

## Stage 2

- 10k–100k users
- Redis
- Background workers
- CDN

## Stage 3

- 100k–1M users
- MongoDB replica set
- Load balancer
- Multiple backend instances
- Dedicated search service

---

# Deployment

Development

- Docker Compose

Production

- Docker
- Nginx
- Reverse Proxy
- HTTPS
- CI/CD

---

# Disaster Recovery

- Daily backups
- Restore testing
- Immutable audit logs
- Secrets management
- Infrastructure as code (future)

---

# Non-Functional Targets

- API response <300ms (cached <100ms)
- 99.9% availability
- Horizontal scalability
- Zero hardcoded business data
- Secure by default

---

# Engineering Principles

- SOLID
- DRY
- KISS
- Feature-first organization
- Testable services
- Explicit contracts
- Security-first
- AI-friendly architecture

---

# Next Development Order

1. Monorepo setup
2. Backend foundation
3. Authentication
4. Games
5. Categories
6. Products
7. Search
8. Admin Panel
9. Mobile App
10. Notifications
11. Reviews
12. Promotions
13. Deployment
