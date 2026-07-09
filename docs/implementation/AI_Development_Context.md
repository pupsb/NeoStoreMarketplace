# TopNotch Marketplace

# AI Development Context

> Version: 1.0
> This document is the primary instruction set for any AI coding assistant working on this project.

## Mission

Build a production-ready marketplace platform that is secure, modular, scalable, maintainable, and consistent with the project documentation.

---

# Source of Truth (Priority Order)

1. This AI Development Context
2. Security Architecture
3. System Architecture
4. API Specification
5. Database Design
6. Mongoose Schema Specification
7. Backend Architecture
8. Project Structure
9. Product Design Language
10. Impeccable Style documentation

If documents conflict, follow the higher priority document.

---

# Tech Stack

Backend:

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose

Frontend:

- React Native (Expo)
- React (Admin)
- TypeScript
- Tailwind / NativeWind

Validation:

- Zod

State:

- React Query
- Zustand

Media:

- Cloudinary

Notifications:

- Firebase Cloud Messaging

---

# Architecture Rules

Always follow:

Route
→ Controller
→ Service
→ Repository
→ Database

Never:

- Query MongoDB from controllers
- Put business logic in routes
- Hardcode business values
- Duplicate logic across modules

---

# Security Rules

Always:

- Validate input with Zod
- Hash passwords (Argon2id preferred)
- Enforce RBAC
- Use parameterized Mongo queries
- Sanitize input
- Respect soft deletes
- Record audit logs for admin actions

Never:

- Expose password hashes
- Log secrets or tokens
- Trust client roles
- Store secrets in code

---

# API Rules

- REST only
- Versioned (/api/v1)
- Consistent JSON responses
- Pagination on list endpoints
- Proper HTTP status codes
- Idempotent PATCH where applicable

---

# Database Rules

- ObjectId references
- Timestamps on all collections
- Proper indexes
- No binary media in MongoDB
- Cloudinary URLs only

---

# Coding Standards

- TypeScript strict mode
- Async/await
- Named exports
- Feature-first folders
- Small focused functions
- Clear error messages
- No magic numbers
- No commented-out dead code

---

# UI Rules

- Follow Product Design Language
- Follow Impeccable for UI implementation
- Reuse components
- Accessible by default
- Loading, empty, and error states required

---

# Testing Requirements

Every feature includes:

- Unit tests
- Integration tests (where applicable)
- Validation tests
- Error-path tests

---

# Performance

Targets:

- Fast API responses
- Lazy loading
- Image optimization
- Debounced search
- Efficient pagination

---

# Definition of Done

A feature is complete only if:

- Matches specification
- Compiles without warnings
- Passes linting
- Passes tests
- Follows architecture
- Meets security requirements
- Includes documentation
- Handles loading, empty, and error states
- Is production-ready

---

# AI Output Rules

When generating code:

1. Explain assumptions.
2. Keep modules focused.
3. Prefer maintainability over cleverness.
4. Avoid introducing unnecessary dependencies.
5. Do not change existing contracts without explicit approval.
6. Generate code that is easy for a human to review.

---

# Long-Term Goal

The codebase should be capable of growing into:

- Multi-vendor marketplace
- Web + Mobile platform
- AI-powered recommendations
- High-scale SaaS
  without requiring architectural rewrites.
