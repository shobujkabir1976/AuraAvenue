# ÁURA AVENUE Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Store Settings (`/storeSettings/{settingId}`):**
   - Only document ID `"main"` may be created or updated, and only by a verified administrator (`isAdmin()`).
   - `storeName`, `logoPreset`, `announcement*`, and `hero*` fields must obey blueprint type and `maxLength` bounds; `updatedAt` must equal `request.time`.
2. **Products (`/products/{productId}`):**
   - Every product document ID must match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars).
   - Only verified administrators (`isAdmin()`) may create, update, or delete products.
   - `variants` is strictly bounded (`1..10`), `specs` is strictly bounded (`0..12`), and all numeric prices/stocks are non-negative.
3. **Product Reviews (`/products/{productId}/reviews/{reviewId}`):**
   - A review cannot exist without an existing parent `/products/{productId}` document (Master Gate).
   - `authorUid` must equal `request.auth.uid`, `productId` must match the parent `{productId}`, `email_verified` must be `true`, and `createdAt` must equal `request.time`.
4. **Orders (`/orders/{orderId}` — PII Isolated):**
   - Contains customer PII (`customerName`, `phone`, `address`, `postalCode`).
   - Blanket `get` or `list` reads by non-owners are strictly forbidden. Only the order creator (`resource.data.ownerUid == request.auth.uid`) or a verified admin (`isAdmin()`) may `get` or `list`.
   - New orders must set `ownerUid == request.auth.uid`, `status == 'Confirmed'`, `createdAt == request.time`, and bounded `items` (`1..25`).
   - Once an order reaches terminal state `'Delivered'`, non-admins cannot mutate it (and non-admins cannot update orders at all).
5. **Admins (`/admins/{uid}`):**
   - Only existing verified admins or the bootstrapped owner (`shobujkabir1976@gmail.com` with `email_verified == true`) can create, update, delete, or list admin entries.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unverified Admin Email Spoof:** Authenticated user with `email == 'shobujkabir1976@gmail.com'` and `email_verified == false` tries to write `/storeSettings/main`. Expected: `PERMISSION_DENIED`.
2. **Non-Admin Storefront Hijack:** Authenticated non-admin user tries to update `storeName` in `/storeSettings/main`. Expected: `PERMISSION_DENIED`.
3. **Shadow Ghost Field on Product Create:** Admin tries to create `/products/test-1` with an extra undeclared field `isFeaturedHack: true`. Expected: `PERMISSION_DENIED`.
4. **ID Poisoning Attack:** Attacker tries to `get` or `create` `/products/invalid id with spaces and $ymbols` or `>128` chars. Expected: `PERMISSION_DENIED`.
5. **Unbounded Variants Array Exhaustion:** Admin payload on `/products/p1` with `variants` length `11`. Expected: `PERMISSION_DENIED`.
6. **PII Cross-User Read (`get`):** Authenticated User B tries `get(/orders/order-of-user-a)`. Expected: `PERMISSION_DENIED`.
7. **PII Blanket Query Scraping (`list`):** Authenticated User B runs unfiltered `collection(db, 'orders')` list query without matching `ownerUid == uid`. Expected: `PERMISSION_DENIED`.
8. **Order Identity Spoofing:** User A tries to create `/orders/ord-99` with `ownerUid: 'user-b-uid'`. Expected: `PERMISSION_DENIED`.
9. **Order Status Shortcutting:** User A tries to create `/orders/ord-99` directly with `status: 'Delivered'`. Expected: `PERMISSION_DENIED`.
10. **Client Timestamp Forgery:** User A creates `/orders/ord-99` with `createdAt: new Date('2020-01-01')` instead of `serverTimestamp()`. Expected: `PERMISSION_DENIED`.
11. **Orphaned Review Creation:** User A tries to create `/products/nonexistent-product/reviews/rev-1`. Expected: `PERMISSION_DENIED`.
12. **Privilege Escalation on `/admins`:** Non-admin User B tries to write `/admins/{userB_uid}` to grant themselves admin role. Expected: `PERMISSION_DENIED`.
