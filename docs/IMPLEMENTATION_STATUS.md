# Implementation Status — NexaCommerce AI (ac.md)

Status key: NOT_STARTED | IN_PROGRESS | BLOCKED | IMPLEMENTED | TESTED | VERIFIED

## Customer Storefront

| ID   | Feature                     | Status      | Notes                                                                                                                         |
| ---- | --------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------- |
| F01  | Homepage                    | IMPLEMENTED | Skeleton loading, EmptyState, featured products                                                                               |
| F02  | Product Search              | TESTED      | Debounced search, URL state for filters, results, EmptyState; keyboard suggestions noted as partial                           |
| F03  | Product Listing & Filtering | IMPLEMENTED | Category pills, search, grid, EmptyState                                                                                      |
| F04  | Product Details & Variants  | IMPLEMENTED | ProductDetail with variants, add to cart                                                                                      |
| F05  | Shopping Cart               | IMPLEMENTED | Add/update/remove, totals, empty state                                                                                        |
| F05b | Coupons                     | IMPLEMENTED | Coupon model + validate endpoint; percentage/fixed, expiry, usage limits, min order amount                                    |
| F06  | Authentication & Account    | IMPLEMENTED | Register/login/logout/change-password                                                                                         |
| F06b | Address Management          | IMPLEMENTED | Address CRUD API (ownership-checked, default handling); storefront types/API helpers                                          |
| F06c | Password Reset              | IMPLEMENTED | Forgot/reset endpoints with 30-min single-use tokens; storefront API helpers                                                  |
| F07  | Checkout & Orders           | IMPLEMENTED | Server-recalculated totals, stock decrement, transaction                                                                      |
| F08  | Order Tracking              | IMPLEMENTED | Order history, details, own-orders only                                                                                       |
| F08b | Order Cancellation          | TESTED      | PATCH /orders/:id/cancel; PENDING/CONFIRMED only, ownership-checked, stock restocked in a transaction; service spec (5 tests) |
| F09  | Wishlist                    | TESTED      | Heart toggle on product cards/detail, /wishlist page, dedupe via unique constraint, unavailable products marked               |

## AI Shopping Assistant

| ID  | Feature                          | Status              | Notes                                                     |
| --- | -------------------------------- | ------------------- | --------------------------------------------------------- |
| F10 | Conversational Product Discovery | IMPLEMENTED (basic) | Assistant page exists; streaming not implemented          |
| F11 | Product Comparison               | IMPLEMENTED         | /compare page with up to 4 products side-by-side          |
| F12 | AI Shopping Actions              | IMPLEMENTED (basic) | Assistant page with product-grounded Q&A; actions partial |

## Merchant Dashboard

| ID  | Feature                  | Status      | Notes                          |
| --- | ------------------------ | ----------- | ------------------------------ |
| F13 | Merchant Overview        | NOT_STARTED | No analytics dashboard         |
| F14 | Product Management       | IMPLEMENTED | Admin products CRUD            |
| F15 | Inventory Management     | NOT_STARTED | No low-stock alerts/history    |
| F16 | Order Management         | NOT_STARTED | Merchant-scoped orders missing |
| F17 | AI Merchant Intelligence | NOT_STARTED | No AI merchant features        |

## Non-Functional

| Area                                            | Status  | Notes                                    |
| ----------------------------------------------- | ------- | ---------------------------------------- |
| Performance (images, pagination, debounce)      | PARTIAL | Images optimized; search not debounced   |
| Security (backend authz, sessions, rate limits) | PARTIAL | Backend guards exist; no rate limits     |
| Accessibility (WCAG 2.2 AA)                     | PARTIAL | Semantic HTML, focus states; needs audit |
| Reliability (error handling, retry, rollback)   | PARTIAL | Checkout rolls back on failure           |

## Documentation (ac.md §12)

| Doc                           | Status      |
| ----------------------------- | ----------- |
| docs/PRD.md                   | NOT_STARTED |
| docs/FEATURES.md              | NOT_STARTED |
| docs/USER_FLOWS.md            | NOT_STARTED |
| docs/ACCEPTANCE_CRITERIA.md   | NOT_STARTED |
| docs/API.md                   | NOT_STARTED |
| docs/DATABASE.md              | NOT_STARTED |
| docs/ARCHITECTURE.md          | NOT_STARTED |
| docs/SECURITY.md              | NOT_STARTED |
| docs/TEST_PLAN.md             | NOT_STARTED |
| docs/IMPLEMENTATION_STATUS.md | NOT_STARTED |
