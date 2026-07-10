# AGENTS.md

# TopNotch Marketplace

## Purpose

This file provides mandatory instructions for any AI coding assistant working in this repository.

---

# Mission

Build a production-ready marketplace platform that is:

- Secure by default
- Modular
- Maintainable
- Well-tested
- Scalable

Never optimize for speed at the expense of architecture.

---

# Source of Truth

    # AI Execution Workflow

Before implementing any task:

1. Read Engineering Standards.
2. Read Architecture documents.
3. Read Security Architecture.
4. Read Database Design.
5. Read the current Sprint specification.
6. Implement only the current sprint.
7. Stop when the sprint is complete.
8. Never implement future sprints.
9. Report conflicts instead of guessing.

Follow documents in this order:

1. [Engineering_Standards.md](file:///d:/GameMarket/docs/standards/Engineering_Standards.md)
2. [docs/architecture/](file:///d:/GameMarket/docs/architecture/)
3. [docs/database/](file:///d:/GameMarket/docs/database/)
4. [docs/api/](file:///d:/GameMarket/docs/api/)
5. [docs/security/](file:///d:/GameMarket/docs/security/)
6. [docs/planning/](file:///d:/GameMarket/docs/planning/)
7. [AI_Development_Context.md](file:///d:/GameMarket/docs/implementation/AI_Development_Context.md)
8. [docs/standards/](file:///d:/GameMarket/docs/standards/)

---

# Architecture Rules

Mandatory flow:

Route
→ Controller
→ Service
→ Repository
→ Database

Never bypass layers.

Business logic belongs only in Services.

Repositories only access MongoDB.

---

# Security Rules

Always:

- Validate using Zod
- Enforce RBAC
- Use soft deletes
- Audit admin actions
- Sanitize user input
- Use parameterized queries
- Hash passwords (Argon2id preferred)

Never:

- Expose password hashes
- Store secrets in code
- Trust client roles
- Log tokens or credentials
- Disable security middleware

---

# Coding Standards

- TypeScript strict mode
- Named exports
- Async/await only
- Feature-first organization
- Small focused functions
- Reusable components
- No dead code
- No circular dependencies

---

# Frontend Rules

- Follow Product Design Language
- Follow Impeccable for UI implementation
- Loading, error and empty states are mandatory
- Accessibility is required
- Do not create duplicate components

---

# Backend Rules

Every feature must include:

- Route
- Controller
- Service
- Repository
- Validation
- DTO
- Tests
- Documentation updates

---

# Performance

Prefer:

- Pagination
- Lazy loading
- Memoization where appropriate
- Efficient Mongo indexes

Avoid:

- N+1 queries
- Large payloads
- Blocking operations

---

# Testing

Every feature requires:

- Unit tests
- Integration tests where applicable
- Validation tests
- Error-path coverage

Do not merge untested features.

---

# Definition of Done

A task is complete only if:

- Builds successfully
- Passes lint
- Passes tests
- Meets architecture
- Meets security requirements
- Matches API contract
- Handles loading/error/empty states
- Has no TODO placeholders

---

# AI Behavior

When uncertain:

- Ask for clarification instead of inventing behavior.
- Preserve backward compatibility.
- Explain trade-offs before changing architecture.
- Prefer explicit code over clever code.
