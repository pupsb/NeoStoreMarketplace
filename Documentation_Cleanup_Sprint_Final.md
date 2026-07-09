# Documentation Cleanup Sprint (Final)

> **Sprint:** 1.5  
> **Execute only after Sprint 1 has completed successfully.**

## Objective

Finalize the repository and documentation so it becomes the **single source of truth** before beginning **Sprint 2 – Backend Foundation**.

This sprint is **repository cleanup only**.

Do **NOT** generate business logic.

---

# Scope

## Allowed

- Move documentation
- Rename documentation
- Create missing folders
- Update documentation references
- Validate repository structure
- Create placeholder configuration files

## Not Allowed

- Generate NestJS modules
- Generate React features
- Generate Expo features
- Install new dependencies
- Modify architecture
- Rewrite documentation content
- Delete files unless explicitly instructed

---

# Tasks

## 1. Replace V2 Documents

Move the following files from `v2docs/` into their permanent locations.

```
Engineering_Standards_v2.md
    →
docs/standards/Engineering_Standards.md

System_Architecture_v2.md
    →
docs/architecture/System_Architecture.md

Backend_Architecture_v2.md
    →
docs/architecture/Backend_Architecture.md

Project_Structure_v2.md
    →
docs/architecture/Project_Structure.md

HLD_v2.md
    →
docs/architecture/HLD.md
```

After verifying the move, remove the `v2docs/` folder.

---

## 2. Move Standards

Move

```
standards/
```

into

```
docs/standards/
```

Rename:

- api.md → API_Standards.md
- architecture.md → Architecture_Standards.md
- coding.md → Coding_Standards.md
- git.md → Git_Standards.md
- performance.md → Performance_Standards.md
- security.md → Security_Standards.md
- testing.md → Testing_Standards.md
- ui.md → UI_Standards.md

Do **NOT** modify document contents.

---

## 3. Update AGENTS.md

Update documentation references only.

Point AGENTS.md to:

- docs/standards/Engineering_Standards.md
- docs/architecture/
- docs/database/
- docs/api/
- docs/security/
- docs/planning/

Do **NOT** change engineering rules.

---

## 4. Documentation Archive

Create:

```
docs/archive/v1/
```

Archive **only** superseded architecture documents.

Keep active:

- SRS
- Feature Prioritization
- Database Design
- Mongoose Schema
- Security Architecture
- Design System
- Mobile App Spec
- Admin Panel Spec

---

## 5. Remove Obsolete Files

Delete:

- Repository_Reorganization_Engineering_Foundation_Task.md

Keep:

- .github/workflows/ci.yml

Remove duplicate workflow definitions from:

```
infra/github/
```

if duplicated.

---

## 6. TypeScript

If the repository still uses a root `tsconfig.json` as the shared configuration, rename it to:

```
tsconfig.base.json
```

Update all projects to extend it.

If `tsconfig.base.json` already exists and is correctly configured, **do not rename anything**.

---

## 7. Environment Files

Ensure the following exist:

- .env.example
- .editorconfig
- .nvmrc

Populate only with placeholders.

Never include secrets.

---

## 8. Docker

Keep Docker assets under:

```
infra/docker/
```

Preferred names:

- compose.dev.yml
- compose.prod.yml

Do not break existing working configurations.

---

## 9. ADR Folder

Ensure the folder exists:

```
docs/adr/
```

Do not create ADR files yet.

---

## 10. README

Update README with:

- Project Overview
- Technology Stack
- Repository Layout
- Documentation Map
- Sprint Workflow
- Development Workflow
- Getting Started

---

# Repository Validation

Before completing the sprint verify:

- Documentation links are valid
- No duplicate documentation remains
- README references correct locations
- AGENTS references the new documentation
- Turborepo detects every workspace
- pnpm workspace resolves correctly
- TypeScript configuration resolves
- ESLint works
- Prettier works
- Docker Compose configuration is valid
- GitHub Actions workflow path is valid

---

# Git History

When moving files:

- Prefer `git mv`
- Preserve history
- Avoid delete-and-recreate operations

---

# Constraints

- Do not rewrite technical content.
- Do not silently modify architecture.
- Report conflicts instead of guessing.
- Ask before deleting anything not explicitly listed.

---

# Deliverables

1. Updated repository tree
2. Summary of moved files
3. Summary of deleted files
4. Validation checklist results
5. Assumptions made
6. Confirmation repository is ready for Sprint 2

---

# Stop Condition

Stop immediately after repository cleanup.

Do **NOT**:

- Bootstrap NestJS
- Generate backend modules
- Generate frontend code
- Generate mobile code
- Generate authentication
- Continue to Sprint 2

Wait for explicit approval before proceeding.

---

# Recommended Next Step

After successful review, recommend (do not execute):

```bash
git add .
git commit -m "chore: documentation cleanup and repository finalization"
```
