# TopNotch Marketplace
# Production Database Design (MongoDB)

## Goals

- High performance
- Horizontal scalability
- Fast search
- Future multi-vendor support
- Analytics
- Soft deletes
- Audit logging
- AI recommendation readiness

---

## Design Principles

### Soft Delete
```ts
isDeleted: Boolean
deletedAt: Date | null
deletedBy: ObjectId | null
```

### Common Fields
```ts
createdAt
updatedAt
createdBy
updatedBy
version
```

---

# users

```ts
{
  _id,
  name,
  email,
  phone,
  passwordHash,
  avatar,
  role,
  status,
  fcmTokens:[String],
  preferences:{
    language,
    notifications,
    darkMode
  },
  lastLogin,
  createdAt,
  updatedAt,
  isDeleted,
  deletedAt
}
```

Indexes:
- email (unique)
- phone
- role
- status

---

# roles

```ts
{
  _id,
  name,
  permissions:[String]
}
```

---

# games

```ts
{
  _id,
  name,
  slug,
  icon,
  banner,
  sortOrder,
  active
}
```

---

# categories

```ts
{
  _id,
  gameId,
  name,
  slug,
  icon,
  sortOrder,
  active
}
```

Compound Index:
(gameId, slug)

---

# products

```ts
{
  _id,
  gameId,
  categoryId,
  sellerId,
  sku,
  title,
  slug,
  shortDescription,
  description,
  price,
  originalPrice,
  discountPercentage,
  currency,
  heroNames:[String],
  skinNames:[String],
  tags:[String],
  rank,
  server,
  accountLevel,
  battlePoints,
  diamonds,
  images:[{url,publicId,alt}],
  videos:[{url,thumbnail}],
  availability,
  featured,
  trending,
  latest,
  bestDeal,
  emiPlanId,
  viewCount,
  wishlistCount,
  purchaseCount,
  averageRating,
  ratingCount,
  searchKeywords:[String],
  seo:{title,description},
  createdAt,
  updatedAt,
  isDeleted
}
```

Indexes:
- slug (unique)
- text(title, heroNames, skinNames, tags, searchKeywords)
- gameId
- categoryId
- price
- availability
- featured
- trending
- latest
- bestDeal
- rank

---

# productInventory

```ts
{
  _id,
  productId,
  quantity,
  status,
  lastUpdated
}
```

---

# wishlists

```ts
{
  _id,
  userId,
  productId,
  createdAt
}
```

Unique Index:
(userId, productId)

---

# recentlyViewed

```ts
{
  _id,
  userId,
  productId,
  viewedAt
}
```

---

# banners

```ts
{
  _id,
  title,
  image,
  actionType,
  actionValue,
  priority,
  startDate,
  endDate,
  active
}
```

---

# promotions

```ts
{
  _id,
  title,
  description,
  media,
  mediaType,
  priority,
  startDate,
  endDate,
  active
}
```

---

# reviews

```ts
{
  _id,
  productId,
  customerId,
  rating,
  review,
  images,
  videos,
  verifiedPurchase,
  status,
  createdAt
}
```

---

# giveaways

```ts
{
  _id,
  title,
  description,
  banner,
  rules:[String],
  startDate,
  endDate,
  winnerIds:[ObjectId],
  active
}
```

---

# notifications

```ts
{
  _id,
  title,
  body,
  image,
  audience,
  filters,
  scheduledAt,
  sentAt,
  status
}
```

---

# emiPlans

```ts
{
  _id,
  enabled,
  downPayment,
  installment,
  durationMonths,
  interestRate,
  terms
}
```

---

# auditLogs

```ts
{
  _id,
  userId,
  action,
  entity,
  entityId,
  previousData,
  newData,
  ipAddress,
  userAgent,
  createdAt
}
```

---

# searchHistory

```ts
{
  _id,
  userId,
  keyword,
  createdAt
}
```

---

# analyticsDaily

```ts
{
  date,
  totalViews,
  totalWishlist,
  totalProducts,
  totalSearches,
  popularGames,
  popularKeywords
}
```

---

# Relationships

```text
User
 ├── Wishlist
 ├── Recently Viewed
 ├── Search History
 └── Audit Logs

Game
 └── Categories
      └── Products
            ├── Inventory
            ├── Reviews
            └── EMI Plan
```

---

# Future Collections

- orders
- payments
- coupons
- sellerProfiles
- supportTickets
- recommendationCache
- aiEmbeddings
- featureFlags
