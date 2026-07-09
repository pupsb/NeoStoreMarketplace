# TopNotch Marketplace

# Mobile App Specification

> Version: 1.0

## Purpose

Defines the complete customer-facing mobile application, navigation, UX, state management, security, and offline behavior.

---

# Principles

- Mobile-first
- Fast (<2s initial load on good network)
- Accessible
- Secure
- Offline tolerant where practical

---

# Navigation

```text
Splash
 └── Onboarding (first launch)
      └── Authentication
           └── Main Tabs
                ├── Home
                ├── Categories
                ├── Search
                ├── Wishlist
                └── Profile
```

Stack screens:

- Product Details
- Game Details
- Promotions
- Giveaways
- Feedback
- Notifications
- Settings

---

# Screens

## Splash

- App initialization
- Token refresh
- Remote config

## Home

- Banner carousel
- Search
- Featured
- Latest
- Best Deals
- Trending
- Categories

## Categories

- Game list
- Filters
- Sorting

## Search

- Instant suggestions
- Recent searches
- Trending keywords
- Empty state

## Product Details

- Image gallery
- Video
- Specifications
- EMI
- Similar products
- WhatsApp CTA

## Wishlist

- Saved products
- Remove
- Share

## Profile

- Account
- Notifications
- Theme
- Privacy
- Logout

---

# State Management

Global:

- Auth
- User
- Wishlist
- Notifications
- Theme

Server State:

- React Query

Local:

- Component state only

---

# Offline Strategy

Cache:

- Games
- Categories
- Home feed
- Product details recently viewed

Retry mutations when connectivity returns.

---

# API Rules

- HTTPS only
- Authorization header
- Automatic token refresh
- Exponential retry for transient failures
- Cancel duplicate requests

---

# Push Notifications

Handle:

- New stock
- Promotions
- Giveaways
- Flash sales

Deep-link into relevant screen.

---

# Security

- Secure token storage
- Certificate pinning (future)
- No secrets in app bundle
- Disable screenshots for sensitive screens (future)
- Validate all server responses

---

# Error Handling

- Friendly error messages
- Retry actions
- Offline indicator
- Loading skeletons
- Empty states

---

# Accessibility

- Dynamic font sizes
- Screen reader labels
- Touch targets >=44dp
- Color contrast compliant

---

# Performance

- Lazy loading
- Image caching
- Virtualized lists
- Pagination
- Optimistic UI
- Memoized expensive components

---

# Analytics Events

Track:

- App open
- Search
- Product view
- Wishlist add/remove
- WhatsApp click
- Notification open

---

# Definition of Done

Every screen:

- Uses design system
- Uses typed API client
- Handles loading/error/empty states
- Is accessible
- Is responsive
- Is tested
