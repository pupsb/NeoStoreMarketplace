# Engineering Standards (Version 2)

> Status: Canonical Engineering Standard

## Mission

Build a production-grade digital marketplace platform that is secure, modular, scalable, testable, maintainable, AI-friendly, and ready for future multi-vendor expansion.

## Source of Truth

1. Engineering_Standards.md
2. Security_Architecture.md
3. System_Architecture.md
4. Backend_Architecture.md
5. API_Specification.md
6. Database_Design.md
7. Mongoose_Schema_Spec.md
8. Product_Design_Language.md
9. Module Specifications

## Official Technology Stack

### Monorepo

- pnpm
- Turborepo

### Backend

- NestJS
- TypeScript
- MongoDB
- Mongoose
- Redis
- BullMQ
- Passport
- JWT
- Helmet
- Pino
- Swagger
- Zod

### Admin

- React
- Vite
- Tailwind CSS
- shadcn/ui
- TanStack Query
- TanStack Table
- React Hook Form

### Mobile

- Expo
- Expo Router
- React Native
- NativeWind
- Zustand
- TanStack Query

### Infrastructure

- Docker
- Docker Compose
- GitHub Actions
- Nginx
- Cloudinary
- Firebase Cloud Messaging

## Architecture Rules

Request → Guard → Interceptor → Validation Pipe → Controller → Service → Repository → MongoDB → Response

- Controllers contain no business logic.
- Services own business rules.
- Repositories only access MongoDB.
- Modules never access another module's data directly.

## Security Standards

Always:

- Validate with Zod
- Hash passwords with Argon2id (bcrypt acceptable if required)
- Enforce RBAC
- Sanitize input
- Audit privileged actions
- Keep secrets in environment variables

Never:

- Trust client roles
- Expose password hashes or tokens
- Commit secrets
- Log sensitive credentials

## Coding Standards

- TypeScript strict mode
- Async/await
- Named exports
- Feature-first organization
- Small focused functions

Forbidden:

- any (without justification)
- console.log in production
- TODO/FIXME placeholders
- Hardcoded business values

## API Standards

- REST
- /api/v1 versioning
- Consistent JSON responses
- Pagination
- Validation before controllers

## Database Standards

- ObjectId references
- Soft deletes
- Audit metadata
- Proper indexes
- Cloudinary URLs only

## UI Standards

Follow:

1. Product Design Language
2. Impeccable Style

Every screen requires:

- Loading state
- Error state
- Empty state
- Accessibility
- Responsive layout

## Performance

- Lazy loading
- Debounced search
- Optimized images
- Cache-ready architecture

Avoid:

- N+1 queries
- Large payloads
- Unnecessary renders

## Testing

Every feature:

- Unit tests
- Integration tests where appropriate
- Validation tests
- Error-path tests

## AI Rules

AI must:

- Follow architecture documents.
- Reuse existing code.
- Explain assumptions.
- Ask when requirements conflict.

AI must never:

- Invent APIs.
- Skip validation.
- Skip security.
- Change architecture without approval.

## Definition of Done

A task is complete only if it:

- Builds
- Passes lint
- Passes tests
- Meets architecture
- Meets security requirements
- Is documented
- Is production-ready

## Future Compatibility

Design for:

- Multi-vendor
- Payments
- Coupons
- AI recommendations
- Redis
- BullMQ
- Meilisearch
- Horizontal scaling
- Future microservices
