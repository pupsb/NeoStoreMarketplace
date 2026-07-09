# Project Structure (Version 2)

> Status: Canonical Repository Layout

## Purpose

Defines the official repository structure, ownership boundaries, naming conventions, and folder responsibilities for the Marketplace Platform monorepo.

---

# Repository Layout

```text
MarketplacePlatform/
├── AGENTS.md
├── README.md
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
├── apps/
│   ├── backend/
│   ├── admin/
│   └── mobile/
├── packages/
│   ├── ui/
│   ├── shared-types/
│   ├── shared-utils/
│   ├── shared-config/
│   └── eslint-config/
├── docs/
│   ├── planning/
│   ├── architecture/
│   ├── database/
│   ├── api/
│   ├── frontend/
│   ├── security/
│   ├── standards/
│   └── adr/
├── specs/
│   ├── auth/
│   ├── users/
│   ├── games/
│   ├── categories/
│   ├── products/
│   ├── uploads/
│   ├── search/
│   ├── wishlist/
│   ├── reviews/
│   ├── promotions/
│   ├── giveaways/
│   ├── notifications/
│   └── analytics/
├── infra/
│   ├── docker/
│   ├── nginx/
│   ├── github/
│   └── scripts/
└── tools/
```

## apps/

### backend

NestJS API only.

Contains:

- src/
- test/
- prisma (future if needed)
- config/
- main.ts
- app.module.ts

### admin

React + Vite administrative application.

### mobile

Expo React Native application.

---

## packages/

### ui

Reusable UI components.

### shared-types

Shared DTOs, enums and interfaces.

### shared-utils

Framework-agnostic helpers.

### shared-config

Shared constants and configuration.

### eslint-config

Centralized lint rules.

---

## docs/

Human-readable architecture and planning.

No implementation code.

---

## specs/

AI implementation specifications.

Each module contains:

```text
SPEC.md
API.md
VALIDATION.md
DATABASE.md
TEST_PLAN.md
CHECKLIST.md
```

---

## Backend Module Layout

```text
modules/
auth/
users/
games/
categories/
products/
uploads/
search/
wishlist/
reviews/
promotions/
giveaways/
notifications/
analytics/
```

Each module owns:

- controller
- service
- repository
- dto
- validators
- schemas
- tests

---

## Naming Standards

Folders:

- kebab-case

Files:

- kebab-case

React Components:

- PascalCase

Interfaces:

- PascalCase

Variables:

- camelCase

Constants:

- UPPER_SNAKE_CASE

---

## Dependency Rules

Allowed:

Controller → Service

Service → Repository

Repository → MongoDB

Forbidden:

Controller → Database

Controller → Repository

Module → Another Module Database

---

## Documentation Rules

Architecture changes require:

- ADR update
- Relevant documentation update
- Module spec update

---

## Git Strategy

Branches:

feature/*
fix/*
hotfix/*
release/*

Conventional commits:

feat:
fix:
docs:
refactor:
test:
chore:

---

## Definition of Done

Repository changes are complete only if:

- Folder ownership is respected.
- Architecture boundaries are maintained.
- Documentation is updated.
- No circular dependencies are introduced.
