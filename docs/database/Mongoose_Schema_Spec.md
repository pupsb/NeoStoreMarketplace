# TopNotch Marketplace

# Mongoose Schema Specification

> Version: 1.0
>
> Security-first, production-ready schema specification.

---

# Security Principles

- Never store plaintext passwords.
- Store `passwordHash` only (Argon2id preferred, bcrypt acceptable).
- Enable `timestamps: true` on all schemas.
- Disable `__v` in API responses.
- Exclude sensitive fields (`passwordHash`, refresh tokens) by default.
- Validate every input with Zod before reaching Mongoose.
- Use soft deletes for business entities.
- Never trust client-provided IDs or roles.
- Use least-privilege access with RBAC.
- Store media in Cloudinary; persist URLs only.
- Use optimistic concurrency where appropriate.

---

# Base Schema Plugin

Every business schema should include:

```ts
createdAt;
updatedAt;
createdBy: ObjectId;
updatedBy: ObjectId;

isDeleted: Boolean = false;
deletedAt: Date | null;
deletedBy: ObjectId | null;
```

Shared plugins:

- timestamps
- soft delete
- pagination
- audit logging

---

# User Schema

Collection: users

## Fields

| Field        | Type     | Required | Notes                      |
| ------------ | -------- | -------- | -------------------------- |
| name         | String   | Yes      | 2-100 chars                |
| email        | String   | Yes      | Unique, lowercase          |
| phone        | String   | No       | E.164 format               |
| passwordHash | String   | Yes      | select:false               |
| role         | Enum     | Yes      | CUSTOMER, MODERATOR, ADMIN |
| status       | Enum     | Yes      | ACTIVE, BLOCKED            |
| avatar       | String   | No       | URL                        |
| fcmTokens    | String[] | No       | Device tokens              |
| lastLogin    | Date     | No       | Audit                      |

Indexes:

- unique(email)
- role
- status

Hooks:

- normalize email
- never hash inside updateOne()

Serialization:

- remove passwordHash
- remove internal fields

---

# Product Schema

Collection: products

Validation:

- title: 5-150 chars
- price > 0
- slug unique
- at least one image

Arrays:

- heroNames
- skinNames
- tags
- searchKeywords

Computed counters:

- viewCount
- wishlistCount
- purchaseCount
- averageRating

Indexes:

- text(title,heroNames,skinNames,tags,searchKeywords)
- gameId
- categoryId
- price
- availability
- slug(unique)

Hooks:

- generate slug
- normalize tags
- update search keywords

Virtuals:

- discountAmount
- finalPrice

---

# Game Schema

Unique slug.

Prevent deletion if referenced by products.

---

# Category Schema

Compound unique:
(gameId, slug)

---

# Wishlist Schema

Unique compound index:

(userId, productId)

---

# Review Schema

Rules:

- rating 1-5
- optional images
- verifiedPurchase boolean

Indexes:

- productId
- customerId

---

# Banner Schema

Validate:

- startDate <= endDate

---

# Notification Schema

Enums:

- DRAFT
- SCHEDULED
- SENT
- FAILED

---

# Audit Log Schema

Immutable.

Fields:

- actor
- action
- entity
- entityId
- previousData
- newData
- ipAddress
- userAgent
- createdAt

Never editable.

---

# Global Validation

- Trim strings
- Reject unknown properties
- Maximum upload size enforced by API
- Validate URLs
- Validate ObjectIds
- Reject duplicate slugs

---

# Security Middleware

Every protected model should support:

- RBAC
- ownership checks
- audit logging
- rate-limited write endpoints

---

# Mongoose Configuration

```ts
mongoose.set('strictQuery', true);
mongoose.set('sanitizeFilter', true);
```

Enable:

- strict mode
- optimistic concurrency

---

# Serialization Rules

Every API response:

- hide internal Mongo fields when unnecessary
- never expose passwordHash
- never expose refresh tokens
- never expose audit metadata to customers

---

# Future Enhancements

- Field-level encryption for sensitive data
- Signed media URLs
- Document version history
- Full audit trail
- Search index sync events
