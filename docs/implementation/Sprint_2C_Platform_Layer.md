# Sprint 2C — Platform Layer

**Version:** 1.0  
**Status:** Approved  
**Priority:** Critical

## Objective

Complete the reusable backend platform that every future business module will consume.

Implement only shared platform components:

- Validation
- Exception handling
- API responses
- Decorators
- Guards
- Base DTOs
- Shared utilities
- Shared interfaces
- Shared types

Do **not** implement business functionality.

---

## Included

- Global Zod validation pipe
- Exception hierarchy
- Response models
- Metadata decorators
- Base guards
- Base DTOs
- Shared utilities
- Shared interfaces
- Shared types
- Reusable validators

## Excluded

- Authentication
- JWT / Passport
- Users
- Products
- Business modules
- Business controllers
- Business services

---

## Directory Layout

```text
common/
├── constants/
├── decorators/
├── dto/
├── enums/
├── exceptions/
├── guards/
├── interfaces/
├── logger/
├── middleware/
├── pipes/
├── repositories/
├── responses/
├── types/
├── utils/
└── validators/
```

---

## Validation

Create:

```text
common/pipes/
└── zod-validation.pipe.ts
```

Requirements:

- Global validation pipe
- Zod only
- Typed output
- Consistent validation errors
- No class-validator

---

## Exceptions

Create:

```text
common/exceptions/
├── app.exception.ts
├── bad-request.exception.ts
├── conflict.exception.ts
├── forbidden.exception.ts
├── not-found.exception.ts
├── unauthorized.exception.ts
├── validation.exception.ts
└── index.ts
```

All exceptions extend AppException.

---

## Responses

Create:

```text
common/responses/
├── api-response.ts
├── error-response.ts
├── pagination-response.ts
├── meta-response.ts
└── index.ts
```

Refactor the existing response interceptor to use these classes.

---

## Decorators

```text
common/decorators/
├── public.decorator.ts
├── roles.decorator.ts
├── current-user.decorator.ts
└── index.ts
```

Metadata only.

---

## Guards

```text
common/guards/
├── auth.guard.ts
├── roles.guard.ts
└── index.ts
```

Read metadata only.

No JWT implementation.

---

## DTO Infrastructure

```text
common/dto/
├── base-pagination.dto.ts
├── cursor-pagination.dto.ts
├── sort.dto.ts
├── filter.dto.ts
└── index.ts
```

---

## Shared Types

```text
common/types/
├── api-meta.type.ts
├── pagination.type.ts
├── request-context.type.ts
├── sort.type.ts
└── index.ts
```

---

## Shared Interfaces

```text
common/interfaces/
├── base-entity.interface.ts
├── soft-delete.interface.ts
├── current-user.interface.ts
├── request-context.interface.ts
└── index.ts
```

---

## Utilities

```text
common/utils/
├── date.util.ts
├── object-id.util.ts
├── pagination.util.ts
├── string.util.ts
└── index.ts
```

Utilities must be pure and stateless.

---

## Validators

```text
common/validators/
├── object-id.validator.ts
├── pagination.validator.ts
└── index.ts
```

Reusable only.

---

## Security

- Standardized error responses
- No sensitive information
- Validate input before controllers
- Prefer immutable DTOs

---

## Testing

Add unit tests for:

- Validation pipe
- Utilities
- Exceptions
- Response models

No integration tests.

---

## Coding Standards

- Strict TypeScript
- No any
- Prefer readonly
- Barrel exports
- Path aliases
- No deep relative imports

---

## Validation Checklist

- Build passes
- Lint passes
- TypeScript passes
- Unit tests pass
- Swagger loads
- Health endpoint works

---

## Definition of Done

- Reusable platform layer complete
- No business modules implemented
- Authentication can begin without platform changes

---

## AI Instructions

Read:

1. AGENTS.md
2. Engineering Standards
3. HLD
4. System Architecture
5. Backend Architecture
6. Security Architecture
7. Database Design
8. Sprint_2C_Platform_Layer.md

Implement only this sprint.

Stop if architecture conflicts are found.

---

## Deliverables

1. Updated backend tree
2. Platform summary
3. Test summary
4. Build/Lint results
5. Architecture notes

Stop after Sprint 2C.
