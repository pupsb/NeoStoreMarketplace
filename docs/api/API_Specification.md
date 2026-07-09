# TopNotch Marketplace

# API Specification (v1)

> API Style: REST
>
> Base URL: `/api/v1`
>
> Response Format: JSON

---

# Response Standard

## Success

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

## Error

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

---

# Authentication

| Endpoint              | Method | Auth          |
| --------------------- | ------ | ------------- |
| /auth/register        | POST   | No            |
| /auth/login           | POST   | No            |
| /auth/refresh         | POST   | Refresh Token |
| /auth/logout          | POST   | Yes           |
| /auth/profile         | GET    | Yes           |
| /auth/profile         | PATCH  | Yes           |
| /auth/change-password | PATCH  | Yes           |
| /auth/forgot-password | POST   | No            |
| /auth/reset-password  | POST   | No            |

---

# Games

| Endpoint         | Method |
| ---------------- | ------ |
| /games           | GET    |
| /games/:id       | GET    |
| /admin/games     | POST   |
| /admin/games/:id | PATCH  |
| /admin/games/:id | DELETE |

---

# Categories

| Endpoint              | Method |
| --------------------- | ------ |
| /categories           | GET    |
| /categories/:id       | GET    |
| /admin/categories     | POST   |
| /admin/categories/:id | PATCH  |
| /admin/categories/:id | DELETE |

---

# Products

## Public

| Endpoint              | Method |
| --------------------- | ------ |
| /products             | GET    |
| /products/:id         | GET    |
| /products/slug/:slug  | GET    |
| /products/search      | GET    |
| /products/trending    | GET    |
| /products/latest      | GET    |
| /products/featured    | GET    |
| /products/deals       | GET    |
| /products/recommended | GET    |

### GET /products

### Query Parameters

- page
- limit
- search
- game
- category
- hero
- skin
- rank
- minPrice
- maxPrice
- availability
- emi
- sort

### Response

```json
{
  "success": true,
  "data": {
    "items": [],
    "page": 1,
    "limit": 20,
    "totalItems": 100,
    "totalPages": 5
  }
}
```

---

## Admin Products

| Endpoint                   | Method |
| -------------------------- | ------ |
| /admin/products            | POST   |
| /admin/products/:id        | PATCH  |
| /admin/products/:id        | DELETE |
| /admin/products/:id/status | PATCH  |
| /admin/products/bulk       | POST   |

Validation

- title required
- gameId required
- categoryId required
- price > 0
- minimum one image

---

# Wishlist

| Endpoint             | Method |
| -------------------- | ------ |
| /wishlist            | GET    |
| /wishlist            | POST   |
| /wishlist/:productId | DELETE |

---

# Search

| Endpoint            | Method |
| ------------------- | ------ |
| /search             | GET    |
| /search/suggestions | GET    |
| /search/trending    | GET    |

---

# Banners

| Endpoint           | Method |
| ------------------ | ------ |
| /banners           | GET    |
| /admin/banners     | POST   |
| /admin/banners/:id | PATCH  |
| /admin/banners/:id | DELETE |

---

# Promotions

| Endpoint              | Method |
| --------------------- | ------ |
| /promotions           | GET    |
| /admin/promotions     | POST   |
| /admin/promotions/:id | PATCH  |
| /admin/promotions/:id | DELETE |

---

# Reviews

| Endpoint                    | Method |
| --------------------------- | ------ |
| /reviews/product/:productId | GET    |
| /admin/reviews              | POST   |
| /admin/reviews/:id          | PATCH  |
| /admin/reviews/:id          | DELETE |

---

# Giveaways

| Endpoint             | Method |
| -------------------- | ------ |
| /giveaways           | GET    |
| /giveaways/:id       | GET    |
| /admin/giveaways     | POST   |
| /admin/giveaways/:id | PATCH  |
| /admin/giveaways/:id | DELETE |

---

# Notifications

| Endpoint                | Method |
| ----------------------- | ------ |
| /notifications          | GET    |
| /notifications/read/:id | PATCH  |
| /admin/notifications    | POST   |

---

# Media Upload

| Endpoint            | Method |
| ------------------- | ------ |
| /admin/upload/image | POST   |
| /admin/upload/video | POST   |

---

# Analytics (Admin)

| Endpoint                   | Method |
| -------------------------- | ------ |
| /admin/analytics/dashboard | GET    |
| /admin/analytics/products  | GET    |
| /admin/analytics/search    | GET    |
| /admin/analytics/users     | GET    |

---

# HTTP Status Codes

| Code | Meaning               |
| ---- | --------------------- |
| 200  | Success               |
| 201  | Created               |
| 400  | Validation Error      |
| 401  | Unauthorized          |
| 403  | Forbidden             |
| 404  | Not Found             |
| 409  | Conflict              |
| 422  | Invalid Data          |
| 429  | Rate Limited          |
| 500  | Internal Server Error |

---

# API Design Rules

- Version all endpoints using `/api/v1`.
- Cursor-based pagination can replace page/limit in future without breaking resources.
- Soft delete only for destructive operations.
- Return consistent JSON responses.
- Validate all input using Zod.
- Protect admin endpoints with JWT and RBAC.
- Never expose internal database IDs beyond resource identifiers where unnecessary.
