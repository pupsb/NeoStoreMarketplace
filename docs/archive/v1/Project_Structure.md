# TopNotch Marketplace

# Project Structure Specification

> Version: 1.0

## Objective

Define a scalable monorepo structure for the backend, admin panel, mobile app, and shared code. The layout is optimized for AI-assisted development and long-term maintainability.

---

# Repository Layout

```text
topnotch-marketplace/
│
├── apps/
│   ├── backend/
│   ├── admin/
│   └── mobile/
│
├── packages/
│   ├── shared-types/
│   ├── ui/
│   ├── utils/
│   ├── config/
│   └── eslint-config/
│
├── docs/
├── scripts/
├── .github/
└── package.json
```

---

# Backend Structure

```text
apps/backend/src/
├── modules/
│   ├── auth/
│   ├── users/
│   ├── products/
│   ├── games/
│   ├── categories/
│   ├── search/
│   ├── wishlist/
│   ├── banners/
│   ├── promotions/
│   ├── reviews/
│   ├── giveaways/
│   ├── notifications/
│   ├── uploads/
│   └── analytics/
│
├── shared/
├── config/
├── app.ts
└── server.ts
```

Each module contains:

```text
module/
├── controller.ts
├── service.ts
├── repository.ts
├── routes.ts
├── model.ts
├── validator.ts
├── dto.ts
├── types.ts
└── tests/
```

---

# Admin Structure

```text
apps/admin/src/
├── api/
├── assets/
├── components/
├── features/
├── hooks/
├── layouts/
├── pages/
├── routes/
├── store/
├── types/
└── utils/
```

---

# Mobile Structure

```text
apps/mobile/src/
├── api/
├── assets/
├── components/
├── features/
├── hooks/
├── navigation/
├── screens/
├── services/
├── store/
├── theme/
├── types/
└── utils/
```

---

# Shared Packages

## shared-types

- API DTOs
- enums
- interfaces

## ui

- reusable UI components

## utils

- helper functions
- validation helpers
- formatters

## config

- constants
- environment configuration

---

# Naming Conventions

- folders: kebab-case
- files: kebab-case
- React components: PascalCase
- interfaces: PascalCase
- enums: PascalCase
- variables/functions: camelCase
- constants: UPPER_SNAKE_CASE

---

# Git Branch Strategy

```text
main
develop

feature/auth
feature/products
feature/search
feature/admin-dashboard

hotfix/*
release/*
```

---

# Environment Files

```text
.env
.env.local
.env.development
.env.production
.env.test
```

Never commit secrets.

---

# Coding Standards

- TypeScript strict mode
- ESLint
- Prettier
- Husky
- Conventional Commits
- Feature-first organization
- No circular dependencies

---

# Dependency Rules

Controllers -> Services

Services -> Repositories

Repositories -> Database

Never bypass layers.

---

# CI/CD

GitHub Actions

Pipeline:

1. Install
2. Lint
3. Type Check
4. Unit Tests
5. Build
6. Deploy

---

# Documentation

```text
docs/
01_SRS.md
02_Feature_Prioritization.md
03_HLD.md
04_Database_Design.md
05_API_Specification.md
06_Backend_Architecture.md
07_Project_Structure.md
08_Mongoose_Schema_Spec.md
09_Admin_Panel_Spec.md
10_Mobile_App_Spec.md
```

---

# Development Principles

- API-first
- Mobile-first
- Shared business logic
- Modular design
- Production-ready from day one
- AI-friendly folder organization
