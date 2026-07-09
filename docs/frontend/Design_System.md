# TopNotch Marketplace

# Product Design Language (Design System)

> Version: 1.0

## Purpose

This document defines the product-specific design language for TopNotch Marketplace.

**Primary UI authority:** Impeccable Style (https://impeccable.style/docs/)

This document complements Impeccable by defining branding, marketplace-specific UX, and implementation constraints.

---

# Design Priorities

1. Speed
2. Trust
3. Clarity
4. Consistency
5. Accessibility

---

# AI Design Rules

- Follow this document for product decisions.
- Follow Impeccable for spacing, typography, layout, accessibility, and component implementation.
- Never invent new spacing values.
- Reuse components before creating new ones.
- Keep interactions consistent across mobile and admin.

---

# Brand Personality

- Premium
- Minimal
- Modern
- Trustworthy
- Gaming-focused
- Fast

---

# Color Strategy

- One primary brand color
- One accent color
- Semantic colors:
  - Success
  - Warning
  - Error
  - Info

Avoid excessive gradients and visual noise.

---

# Typography

Use the typography scale from Impeccable.

Rules:

- Maximum 3 font weights per screen.
- Consistent heading hierarchy.
- Body text optimized for readability.

---

# Marketplace Components

Core reusable components:

- Product Card
- Game Card
- Banner Carousel
- Price Badge
- Discount Chip
- Availability Badge
- Wishlist Button
- Search Suggestion Item
- Filter Chip
- Review Card
- Giveaway Card
- Promotion Card
- Empty State
- Loading Skeleton

---

# UX Rules

- Skeleton after 300ms loading.
- Every async action provides feedback.
- Empty states include a next action.
- Confirm destructive actions.
- Debounce search input.
- Product images support zoom.
- Infinite scrolling where appropriate.

---

# Motion

- Subtle animations only.
- Fast transitions.
- No decorative animations.
- Respect reduced-motion settings.

---

# Accessibility

- WCAG AA target.
- Touch targets >=44dp.
- Keyboard navigation (admin).
- Screen reader labels.
- High color contrast.

---

# Responsive Design

Mobile-first.

Support:

- Phones
- Tablets
- Desktop (admin)

---

# Security UX

- Mask sensitive information.
- Don't expose internal IDs.
- Clear session expiry messaging.
- Require confirmation for irreversible actions.

---

# Definition of Done

Every UI:

- Matches Product Design Language.
- Follows Impeccable guidance.
- Uses shared components.
- Accessible.
- Responsive.
- Consistent with existing screens.
