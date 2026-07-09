# Sprint 2A — Part 1: Backend Bootstrap & Foundation

Version: 1.0
Status: Approved
Sprint: 2A
Priority: Critical
Estimated Duration: 2–4 Days

---

# Purpose

This sprint establishes the backend foundation for the GameMarket platform.

No business logic should be implemented during this sprint.

The objective is to create a robust, scalable, secure, production-ready backend infrastructure that every future module will build upon.

Future modules (Authentication, Products, Search, Wishlist, etc.) MUST depend on this infrastructure instead of creating their own implementations.

---

# Objectives

By the end of Sprint 2A Part 1 the backend should provide:

✓ NestJS Application

✓ Production Folder Structure

✓ Global Configuration

✓ Environment Validation

✓ Logger

✓ Global Exception Handling

✓ Global Response Formatting

✓ Validation Pipeline

✓ Health Endpoint

✓ Swagger

✓ Secure Bootstrap

No business modules.

No authentication.

No users.

No products.

---

# Scope

Included

- NestJS bootstrap
- AppModule
- ConfigModule
- Logger
- Validation
- Swagger
- Health module
- Environment validation
- Global filters
- Global interceptors
- Global pipes
- Request ID generation
- Security middleware
- Dependency Injection setup

Excluded

- Authentication
- Authorization
- Database models
- Controllers (except Health)
- Redis
- BullMQ
- MongoDB
- Products
- Users
- Uploads

Those belong to later sprints.

---

# Technology Stack

Framework

- NestJS

Language

- TypeScript

Configuration

- @nestjs/config

Validation

- Zod

Logging

- Pino

Documentation

- Swagger

Environment

- dotenv

Testing

- Jest

Package Manager

- pnpm

Workspace

- Turborepo

---

# Engineering Principles

The backend must follow these principles.

## Security First

Every request is considered untrusted.

Never trust client input.

Everything must be validated.

---

## Dependency Injection

Every service must be injectable.

Never instantiate services manually.

Always use NestJS Dependency Injection.

---

## Modular Architecture

Every feature owns its module.

Modules communicate through services.

Never access another module's repository directly.

---

## Feature First

Incorrect

src/
controllers/
services/
models/

Correct

modules/

auth/

products/

games/

search/

wishlist/

---

## Thin Controllers

Controllers should only:

Receive request

↓

Validate

↓

Call Service

↓

Return Response

No business logic.

---

## Fat Services

Services own:

Business rules

Validation orchestration

Transactions

Repository calls

Caching

Events

---

## Repository Pattern

Only repositories communicate with MongoDB.

Controllers

↓

Services

↓

Repositories

↓

MongoDB

Never skip layers.

---

# Backend Folder Structure

apps/backend/

src/

```
main.ts

app.module.ts

common/

config/

health/

database/

queue/

modules/
```

---

## common/

Contains reusable infrastructure.

```
common/

constants/

decorators/

dto/

enums/

exceptions/

filters/

guards/

interceptors/

interfaces/

pipes/

responses/

types/

utils/

validators/
```

Rules

Nothing inside common should depend on a business module.

Business modules may depend on common.

---

## config/

Contains all application configuration.

```
config/

app.config.ts

database.config.ts

redis.config.ts

jwt.config.ts

queue.config.ts

swagger.config.ts

cloudinary.config.ts

validation.ts

index.ts
```

Rules

No hardcoded values.

Everything configurable.

Everything typed.

---

## health/

Contains

HealthController

HealthModule

HealthService

This is the only controller created during Sprint 2A Part 1.

---

## modules/

Leave empty.

Do NOT create:

Auth

Users

Products

Games

Search

etc.

Those belong to future sprints.

---

# Application Bootstrap

Startup order MUST be exactly:

Application Starts

↓

Load Environment Variables

↓

Validate Environment

↓

Initialize Logger

↓

Register Global Filters

↓

Register Validation Pipe

↓

Register Response Interceptor

↓

Register Request Logger

↓

Configure Swagger

↓

Configure Security Middleware

↓

Initialize Health Module

↓

Start HTTP Server

Never change this order.

---

# AppModule Responsibilities

AppModule should only register:

ConfigModule

LoggerModule

HealthModule

No feature modules.

No database module.

No Redis.

No queues.

Those arrive in Part 2.

---

# Configuration Module

Configuration must be global.

Every configuration file exports a typed object.

Configuration is immutable.

Never access process.env directly outside config.

Wrong

const port = process.env.PORT

Correct

ConfigService<AppConfig>

---

# Environment Validation

All environment variables must be validated before startup.

If validation fails:

Application must terminate.

Never start with invalid configuration.

Required variables:

PORT

NODE_ENV

APP_NAME

API_PREFIX

LOG_LEVEL

SWAGGER_ENABLED

Additional variables will be introduced in later sprints.

---

# Logger

Logging library

Pino

No console.log

No console.error

No console.warn

Every log includes

timestamp

requestId

environment

service

level

Structured JSON logging only.

Pretty logging is allowed only during development.

---

# Naming Rules

Classes

PascalCase

Methods

camelCase

Files

kebab-case

Folders

kebab-case

Interfaces

PascalCase

Enums

PascalCase

Constants

UPPER_SNAKE_CASE

---

# Acceptance Criteria

Sprint 2A Part 1 is complete only if:

✓ Backend boots successfully

✓ Configuration loads

✓ Invalid environment prevents startup

✓ Swagger is available

✓ Health endpoint responds

✓ Global validation is registered

✓ Exception filter is registered

✓ Response interceptor is registered

✓ Logger works

✓ No feature modules exist

✓ No business logic exists

✓ Lint passes

✓ Tests pass

✓ Build passes

---

# Definition of Done

The backend infrastructure must be capable of supporting every future business module without architectural changes.

No future sprint should need to modify the bootstrap process established here.

Only extend it.

Never replace it.
