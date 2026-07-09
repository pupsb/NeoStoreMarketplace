# TopNotch Marketplace

TopNotch Marketplace is a premium, secure, and scalable e-commerce platform for gaming accounts and digital gaming products. It provides a mobile-first experience with advanced search, category browsing, promotions, and an administration dashboard.

---

## 🛠️ Technology Stack

The platform is designed as a modern monorepo built on top of robust industry standards:

- **Monorepo Management:** `pnpm`, Turborepo
- **Backend:** NestJS, TypeScript, MongoDB (Mongoose), Redis, BullMQ, Passport, JWT, Swagger, Pino, Zod, Helmet
- **Admin Panel:** React, Vite, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query/Table, React Hook Form
- **Mobile Application:** Expo, React Native, Expo Router, TypeScript, NativeWind, Zustand, TanStack Query
- **Infrastructure:** Docker, Docker Compose, Nginx, GitHub Actions, Cloudinary, Firebase Cloud Messaging (FCM)

---

## 📂 Repository Structure

The project follows a modular, feature-first monorepo design:

```text
MarketplacePlatform/
├── AGENTS.md               # AI assistant operating rules and repository guidelines
├── README.md               # Main project overview and workspace documentation
├── package.json            # Root package configuration
├── pnpm-workspace.yaml     # Monorepo workspaces definition
├── turbo.json              # Turborepo task pipeline configuration
│
├── apps/                   # Application entry points
│   ├── backend/            # NestJS API backend
│   ├── admin/              # React Vite admin panel
│   └── mobile/             # Expo React Native app
│
├── packages/               # Shared packages & configurations
│   ├── ui/                 # Shared UI design system components
│   ├── shared-types/       # Core TypeScript interfaces & DB schemas
│   ├── shared-utils/       # Reusable helpers & validation rules
│   ├── shared-config/      # Tailwind, Tsconfig and environment settings
│   └── eslint-config/      # Linter rules and code standards
│
├── docs/                   # Architectural & planning documentation
│   ├── planning/           # SRS, roadmap, feature prioritizations
│   ├── architecture/       # System, Backend and High-Level Design (HLD)
│   ├── database/           # Production MongoDB design & Mongoose schemas
│   ├── api/                # Swagger API Specifications
│   ├── frontend/           # Mobile & Admin panel specifications
│   ├── security/           # Threat modeling & security guidelines
│   ├── implementation/     # AI context guidelines
│   ├── adr/                # Architectural Decision Records (ADRs)
│   ├── archive/            # Superseded historical documentation
│   └── standards/          # Reorganized engineering standard guides
│
├── specs/                  # Feature and module domain specifications
│   ├── auth/               # Authentication specs
│   ├── users/              # User management specs
│   ├── games/              # Games domain specs
│   ├── categories/         # Categories domain specs
│   ├── products/           # Products/Digital goods domain specs
│   ├── search/             # Discovery and search indexing specs
│   ├── uploads/            # Uploads and asset hosting specs
│   ├── wishlist/           # Customer wishlists specs
│   ├── promotions/         # Banners and promotional events specs
│   ├── giveaways/          # Contests and giveaways specs
│   ├── reviews/            # Reviews and ratings specs
│   └── notifications/      # FCM notifications specs
│
├── infra/                  # Infrastructure configurations
│   ├── docker/             # Dockerfiles & docker-compose configurations
│   ├── nginx/              # Reverse proxy rules
│   ├── github/             # CI/CD Workflows
│   └── scripts/            # Database backups and maintenance scripts
│
└── tools/                  # Custom build and developer tooling
```

---

## 📖 Documentation Index

All core project specs and architectural designs are located in the [docs/](file:///d:/GameMarket/docs/) folder:

- **Planning:**
  - [Software Requirements Specification](file:///d:/GameMarket/docs/planning/SRS.md)
  - [Feature Prioritization Matrix](file:///d:/GameMarket/docs/planning/Feature_Prioritization.md)
- **Architecture:**
  - [High Level Design (HLD)](file:///d:/GameMarket/docs/architecture/HLD.md)
  - [System Architecture](file:///d:/GameMarket/docs/architecture/System_Architecture.md)
  - [Backend Architecture](file:///d:/GameMarket/docs/architecture/Backend_Architecture.md)
  - [Project Structure](file:///d:/GameMarket/docs/architecture/Project_Structure.md)
- **Database & Schemas:**
  - [Database Design](file:///d:/GameMarket/docs/database/Database_Design.md)
  - [Mongoose Schema Specification](file:///d:/GameMarket/docs/database/Mongoose_Schema_Spec.md)
- **API Specification:**
  - [API Specification](file:///d:/GameMarket/docs/api/API_Specification.md)
- **Frontend & Specs:**
  - [Mobile App Specification](file:///d:/GameMarket/docs/frontend/Mobile_App_Spec.md)
  - [Admin Panel Specification](file:///d:/GameMarket/docs/frontend/Admin_Panel_Spec.md)
  - [Product Design Language / Design System](file:///d:/GameMarket/docs/frontend/Design_System.md)
- **Security:**
  - [Security Architecture](file:///d:/GameMarket/docs/security/Security_Architecture.md)
- **Implementation:**
  - [AI Development Context](file:///d:/GameMarket/docs/implementation/AI_Development_Context.md)
- **Standards:**
  - [Engineering Standards](file:///d:/GameMarket/docs/standards/Engineering_Standards.md)
  - [API Standards](file:///d:/GameMarket/docs/standards/API_Standards.md)
  - [Architecture Standards](file:///d:/GameMarket/docs/standards/Architecture_Standards.md)
  - [Coding Standards](file:///d:/GameMarket/docs/standards/Coding_Standards.md)
  - [Git Standards](file:///d:/GameMarket/docs/standards/Git_Standards.md)
  - [Performance Standards](file:///d:/GameMarket/docs/standards/Performance_Standards.md)
  - [Security Standards](file:///d:/GameMarket/docs/standards/Security_Standards.md)
  - [Testing Standards](file:///d:/GameMarket/docs/standards/Testing_Standards.md)
  - [UI Standards](file:///d:/GameMarket/docs/standards/UI_Standards.md)

---

## 🔄 Development Workflow

To ensure code quality and system architecture integrity, all features must follow these strict operational rules:

1. **Layer Enforcement:** Never bypass layers. The execution must flow as follows:
   `Route ➔ Controller ➔ Service (Business Logic Only) ➔ Repository (DB Access Only) ➔ Database`
2. **Security Verification:** Input must be validated via Zod schemas and sanitization middleware at the API boundary before hitting any controller logic.
3. **TypeScript:** Strict mode is enforced globally. No `any` types or disabled lint rules are allowed.
4. **Testing Compliance:** Feature branches require corresponding unit, integration, and validation tests before they can be merged.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v20.0.0` (managed via [nvm](file:///d:/GameMarket/.nvmrc))
- **pnpm**: `v8.12.1`

### Local Development Setup

1. Copy env configuration file:
   ```bash
   cp .env.example .env
   ```
2. Install workspace dependencies:
   ```bash
   npx pnpm install
   ```
3. Start the developer infrastructure stack (MongoDB and Redis):
   ```bash
   docker compose -f infra/docker/docker-compose.dev.yml up -d
   ```
4. Start workspace build pipelines in development watch mode:
   ```bash
   npx pnpm run dev
   ```

### Validation Verification

Run workspace-wide tasks using Turborepo:

- **Build**: `npx pnpm run build`
- **Lint**: `npx pnpm run lint`
- **Format**: `npx pnpm run format`
