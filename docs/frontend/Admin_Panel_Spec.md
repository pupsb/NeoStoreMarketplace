# TopNotch Marketplace

# Admin Panel Specification

> Version: 1.0

## Purpose

Define every administrative workflow, permission, and screen. The admin panel is the single source of truth for managing marketplace content without code changes.

---

# Security

- Admin authentication required.
- RBAC enforced on every page.
- CSRF protection for web.
- MFA-ready architecture.
- All sensitive actions recorded in audit logs.
- Soft delete for business entities.
- Confirmation required for destructive actions.

---

# Navigation

```text
Dashboard
├── Products
├── Games
├── Categories
├── Banners
├── Promotions
├── Reviews
├── Giveaways
├── Notifications
├── Media Library
├── Users
├── Analytics
├── Audit Logs
└── Settings
```

---

# Dashboard

Widgets:

- Total Products
- In Stock
- Out of Stock
- Total Users
- Trending Searches
- Recent Reviews
- Active Giveaways
- Notifications Sent

Charts:

- Product Views
- Wishlist Growth
- Daily Search Volume
- Top Games

---

# Products

## List

- Pagination
- Search
- Filters
- Bulk select
- Sort

## CRUD

- Create
- Edit
- Soft Delete
- Restore
- Duplicate
- Preview

## Product Editor

General

- Title
- Slug
- SKU
- Description

Game

- Game
- Category

Pricing

- Price
- Discount
- EMI

Account Details

- Rank
- Heroes
- Skins
- Server
- Level
- Battle Points
- Diamonds

Media

- Images
- Videos

Visibility

- Featured
- Trending
- Latest
- Best Deal
- Availability

SEO

- Meta title
- Meta description
- Search keywords

---

# Games

- Create
- Edit
- Disable
- Reorder
- Upload icon/banner

---

# Categories

- CRUD
- Sort order
- Active status

---

# Banners

- Upload
- Schedule
- Priority
- Destination URL

---

# Promotions

- Image/video
- Schedule
- Status
- Priority

---

# Reviews

- Approve
- Reject
- Feature
- Hide

---

# Giveaways

- Create
- Edit
- Winners
- Countdown
- Rules

---

# Notifications

- Compose
- Audience selection
- Schedule
- Immediate send
- Delivery status

---

# Media Library

- Cloudinary browser
- Upload
- Delete
- Reuse assets
- Metadata

---

# Users

View only (Phase 1)

- Profile
- Status
- Last login
- Wishlist count

Future:

- Suspend
- Reset password
- Role management

---

# Analytics

- Revenue (future)
- Product performance
- Search analytics
- Conversion funnel
- Popular games
- Wishlist trends

---

# Audit Logs

Track:

- Login
- Product changes
- Banner updates
- Price changes
- Permission failures

Immutable records.

---

# Settings

- General
- Branding
- Social links
- WhatsApp number
- Firebase config
- Cloudinary config
- Feature flags

---

# Permissions

Roles:

- ADMIN
- MODERATOR

Examples:

ADMIN

- Full access

MODERATOR

- Products
- Reviews
- Giveaways
- No settings
- No user roles

---

# UX Requirements

- Responsive desktop-first UI
- Keyboard shortcuts
- Optimistic updates
- Loading skeletons
- Bulk actions
- Toast notifications
- Undo for safe actions where possible

---

# Definition of Done

Every page must:

- Validate input
- Handle API errors
- Respect RBAC
- Record audit logs
- Be accessible
- Be tested
