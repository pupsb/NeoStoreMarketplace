# Sprint 2A — Part 2: Infrastructure Layer

**Version:** 1.0  
**Status:** Approved  
**Sprint:** 2A

## Purpose

Build the shared backend infrastructure required before implementing any business modules.

## Objectives

- MongoDB infrastructure
- Mongoose integration
- Repository abstraction
- Redis infrastructure
- BullMQ infrastructure
- Queue registration
- Health checks
- Graceful shutdown

## Scope

### Included

- Database Module
- MongoDB connection
- Mongoose configuration
- Redis Module
- BullMQ Module
- Repository abstraction
- Infrastructure health checks

### Excluded

- Authentication
- Users
- Products
- Business schemas
- Feature modules

## Folder Structure

```text
apps/backend/src/
├── database/
├── queue/
├── health/
└── common/
    ├── repositories/
    ├── interfaces/
    └── utils/
```

## Database Module

Create:

```text
database/
database.module.ts
database.service.ts
database.constants.ts
database.providers.ts
mongoose.config.ts
index.ts
```

Responsibilities:

- MongoDB connection
- Retry strategy
- Connection pooling
- Health monitoring
- Graceful shutdown

Do not register business schemas.

## Repository Layer

Create:

```text
common/repositories/
base.repository.ts
repository.interface.ts
```

Rules:

Controller → Service → Repository → MongoDB

Services never access MongoDB directly.

## Redis Module

Create:

```text
queue/
redis.module.ts
redis.service.ts
redis.constants.ts
redis.providers.ts
```

No caching or sessions yet.

## BullMQ Module

Create:

```text
queue/
queue.module.ts
queue.service.ts
queue.constants.ts
queue.providers.ts
```

Register queues only. No jobs or workers.

## Queue Naming

- gm.notifications
- gm.search
- gm.images
- gm.analytics

## Health Checks

Extend the health endpoint to include:

- Application
- MongoDB
- Redis
- Queues

## Graceful Shutdown

HTTP Server
→ MongoDB
→ Redis
→ BullMQ
→ Exit

## Environment Variables

Required:

- MONGODB_URI
- REDIS_HOST
- REDIS_PORT
- REDIS_PASSWORD
- QUEUE_PREFIX

## Security

- No hardcoded credentials.
- ConfigModule is the only source of secrets.
- Never log passwords.

## AI Instructions

Read before implementing:

- docs/standards/Engineering_Standards.md
- docs/architecture/System_Architecture.md
- docs/architecture/Backend_Architecture.md
- docs/database/Database_Design.md
- docs/database/Mongoose_Schema_Spec.md

Reuse Sprint 2A Part 1 infrastructure.

Do not redesign the architecture.

## Acceptance Criteria

- MongoDB connects
- Redis connects
- BullMQ registers
- Health endpoint reports infrastructure
- Repository abstraction exists
- Build passes
- Lint passes
- Tests pass

## Deliverables

1. Updated backend tree
2. Infrastructure summary
3. Environment variables
4. Validation results
5. Health endpoint output
6. Assumptions

Stop after completing this sprint.

## Recommended Commit

```bash
git add .
git commit -m "feat(backend): implement infrastructure layer"
```
