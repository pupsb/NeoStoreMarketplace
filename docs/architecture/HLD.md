# TopNotch Marketplace

# High-Level Design (HLD)

## Project Vision

TopNotch Marketplace is a scalable marketplace platform for gaming
accounts and digital gaming products. The architecture is designed to
support future expansion without major refactoring.

------------------------------------------------------------------------

# 1. System Architecture

``` text
                    ┌────────────────────┐
                    │   React Native App │
                    └─────────┬──────────┘
                              │
                    HTTPS REST API
                              │
                    ┌─────────▼──────────┐
                    │ Express.js Backend │
                    └─────────┬──────────┘
        ┌───────────┬─────────┼──────────┬─────────────┐
        │           │         │          │             │
        ▼           ▼         ▼          ▼             ▼
   MongoDB    Cloudinary   Firebase    WhatsApp    Future Services
                          Notifications
```

**Architecture Principles** - Mobile app never communicates directly
with the database. - All business logic lives in the backend. - Keep
modules independent and reusable. - Everything configurable through the
admin panel.

------------------------------------------------------------------------

# 2. Technology Stack

## Customer Application

-   React Native (Expo)
-   TypeScript
-   React Navigation
-   React Query
-   Zustand
-   NativeWind
-   React Hook Form
-   Zod

## Admin Dashboard

-   React
-   Vite
-   TypeScript
-   Tailwind CSS
-   shadcn/ui
-   TanStack Table

## Backend

-   Node.js
-   Express.js
-   TypeScript
-   JWT Authentication
-   Multer
-   Cloudinary SDK

## Database

-   MongoDB
-   Mongoose

## Storage

-   Cloudinary
    -   Product Images
    -   Product Videos
    -   Promotional Media
    -   Review Images

## Notifications

-   Firebase Cloud Messaging (FCM)

------------------------------------------------------------------------

# 3. Core Modules

-   Authentication
-   Users
-   Products
-   Categories
-   Search
-   Wishlist
-   Notifications
-   Promotions
-   Feedback
-   Giveaways
-   Admin Dashboard

Each module should expose: - Models - Controllers - Services - Routes -
Validation - Business Logic

------------------------------------------------------------------------

# 4. Project Structure

## Backend

``` text
src/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── validators/
├── utils/
├── jobs/
├── types/
└── uploads/
```

## Mobile

``` text
src/
├── api/
├── assets/
├── components/
├── constants/
├── hooks/
├── navigation/
├── screens/
├── store/
├── types/
└── utils/
```

## Admin

``` text
src/
├── api/
├── components/
├── hooks/
├── layouts/
├── pages/
├── services/
├── store/
└── types/
```

------------------------------------------------------------------------

# 5. Product Lifecycle

``` text
Admin Adds Product
        ↓
Save Product
        ↓
Index Search
        ↓
Homepage Display
        ↓
Customer Search
        ↓
Product View
        ↓
Wishlist (Optional)
        ↓
WhatsApp Purchase
        ↓
Admin Marks Sold
```

------------------------------------------------------------------------

# 6. Authentication Flow

``` text
Register
   ↓
Login
   ↓
Generate JWT
   ↓
Protected APIs
   ↓
Refresh Token
   ↓
Logout
```

------------------------------------------------------------------------

# 7. Search Flow

``` text
Customer Query
      ↓
Backend Search
      ↓
Apply Filters
      ↓
Sort Results
      ↓
Return Matching Products
```

Design search so it can later be upgraded from MongoDB text search to
Meilisearch or Elasticsearch.

------------------------------------------------------------------------

# 8. Notification Flow

``` text
Admin Action
     ↓
Backend
     ↓
Firebase Cloud Messaging
     ↓
Customer Device
```

------------------------------------------------------------------------

# 9. Media Upload Flow

``` text
Admin Upload
      ↓
Backend
      ↓
Cloudinary
      ↓
Store URL in MongoDB
      ↓
Display in App
```

------------------------------------------------------------------------

# 10. Security

-   JWT Access Token
-   Refresh Token
-   bcrypt Password Hashing
-   Helmet
-   CORS
-   Input Validation (Zod)
-   API Rate Limiting
-   Request Logging
-   Secure Environment Variables

------------------------------------------------------------------------

# 11. Scalability

Never hardcode business data.

Store in database: - Games - Categories - Homepage Sections - Banners -
Search Tags - Filters - Promotions - Feedback - Giveaways

This enables expansion without code changes.

------------------------------------------------------------------------

# 12. Planned Integrations

-   Razorpay
-   Stripe
-   Google Login
-   Apple Login
-   Analytics
-   Coupons
-   Multi-vendor Support
-   AI Recommendations

------------------------------------------------------------------------

# 13. Recommended Development Order

1.  Project Setup
2.  Authentication
3.  Database Models
4.  Admin Dashboard
5.  Product Management
6.  Categories
7.  Home API
8.  Search & Filters
9.  Mobile UI
10. Wishlist
11. Notifications
12. Promotions
13. Feedback
14. Giveaways
15. Testing
16. Deployment

------------------------------------------------------------------------

# Design Principles

-   Mobile-first
-   API-first
-   Modular architecture
-   Data-driven configuration
-   Performance-focused
-   Easily extensible
-   Production-ready
