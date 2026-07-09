# Repository Reorganization & Engineering Foundation Task

> **Purpose:** Reorganize the repository into a production-ready engineering workspace.

## AI Operating Rules

You are acting as a **Senior Software Architect** and **Staff Engineer**.

Priorities:
1. Correctness
2. Security
3. Maintainability
4. Scalability
5. Readability
6. Performance

If anything is ambiguous, stop and ask instead of making assumptions.

---

## Scope

Allowed:
- Reorganize folders
- Move existing documentation
- Rename documentation files
- Create empty folders
- Create a root README.md
- Move AGENTS.md to repository root

Not Allowed:
- Generate backend/frontend code
- Initialize NestJS, React, or Expo
- Install dependencies
- Modify document contents
- Delete documentation except the duplicate database design

---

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
- Swagger
- Pino
- Zod
- Helmet

### Admin
- React
- Vite
- TypeScript
- Tailwind CSS
- shadcn/ui
- TanStack Query
- TanStack Table
- React Hook Form

### Mobile
- Expo
- React Native
- Expo Router
- TypeScript
- NativeWind
- Zustand
- TanStack Query

### Infrastructure
- Docker
- Docker Compose
- Nginx
- GitHub Actions
- Cloudinary
- Firebase Cloud Messaging

---

## Target Repository Structure

```text
MarketplacePlatform/

AGENTS.md
README.md
package.json
pnpm-workspace.yaml
turbo.json

apps/
    backend/
    admin/
    mobile/

packages/
    ui/
    shared-types/
    shared-utils/
    shared-config/
    eslint-config/

docs/
    planning/
    architecture/
    database/
    api/
    frontend/
    security/
    implementation/
    adr/

specs/
    auth/
    users/
    games/
    categories/
    products/
    search/
    uploads/
    wishlist/
    promotions/
    giveaways/
    reviews/
    notifications/

standards/
    architecture.md
    api.md
    coding.md
    git.md
    performance.md
    security.md
    testing.md
    ui.md

infra/
    docker/
    nginx/
    github/
    scripts/

tools/
```

---

## Documentation Migration

planning/
- SRS.md
- Feature_Prioritization.md

architecture/
- HLD.md
- Backend_Architecture.md
- Project_Structure.md
- System_Architecture.md

database/
- Database_Design.md
- Mongoose_Schema_Spec.md

api/
- API_Specification.md

frontend/
- Mobile_App_Spec.md
- Admin_Panel_Spec.md
- Design_System.md

security/
- Security_Architecture.md

implementation/
- AI_Development_Context.md

---

## Documentation Cleanup

- Keep only the Production Database Design.
- Rename `Database_Design_Production.md` to `Database_Design.md`.
- Move `AGENTS.md` to the repository root.

---

## README

Include:
- Project overview
- Technology stack
- Repository structure
- Documentation index
- Development workflow

---

## Architecture Rules

Route → Controller → Service → Repository → Database

- Business logic only in Services.
- Repositories only access databases.
- Validation before controllers.
- Authorization before controllers.
- No cross-module database access.

---

## Security Rules

Follow:
- OWASP Top 10
- OWASP ASVS
- Least Privilege
- Defense in Depth
- Zero Trust

Never expose:
- Password hashes
- Tokens
- Stack traces

Always validate and sanitize input.

---

## Performance Rules

Design for:
- Pagination
- Lazy loading
- Efficient indexing
- Cache-ready architecture

Avoid:
- N+1 queries
- Unnecessary populate()
- Large payloads

---

## Coding Rules

Never generate:
- TODOs
- FIXMEs
- Demo code
- Mock implementations
- Temporary code

Everything should target production quality.

---

## Never Do

- Hardcode business values
- Duplicate logic
- Use `any`
- Disable TypeScript
- Disable ESLint
- Store secrets in code
- Skip validation
- Skip RBAC
- Skip audit logging
- Bypass Service or Repository layers

---

## Future Compatibility

Remain compatible with:
- Redis
- BullMQ
- Multi-vendor
- Payments
- Coupons
- Analytics
- AI recommendations
- Meilisearch
- Horizontal scaling
- Future microservices

---

## Deliverables

1. Updated repository structure
2. Documentation relocated
3. Root AGENTS.md
4. Root README.md
5. Empty apps folders
6. Empty packages folders
7. Empty specs folders
8. Empty standards folder/files
9. Empty infra folders
10. Summary of changes

---

## Output Requirements

When complete:
1. Show the final folder tree.
2. Explain every structural change.
3. List assumptions.
4. List conflicts found.
5. Ask before deleting anything not explicitly listed.

Stop after repository reorganization is complete.
