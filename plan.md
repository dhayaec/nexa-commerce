# Feature Implementation Plan — F09 Wishlist

Source: ac.md §4 (Wishlist)

## Business Objective

Allow signed-in customers to save products for later and move them to cart.

## User Role

Registered Customer

## Preconditions

- Customer is authenticated (JWT cookie/token)
- Product exists in catalog

## Primary User Flow

1. Customer opens a product page / product listing
2. Customer clicks "Add to wishlist" (heart icon)
3. Backend validates product exists, adds to wishlist (dedupe via unique constraint)
4. UI updates (heart fills), toast/confirmation shown
5. Customer opens Wishlist page
6. Customer sees saved products, can remove or add to cart

## Alternative Flows

- Unauthenticated customer clicks wishlist → redirect to login with callbackUrl
- Product already in wishlist → no duplicate (unique constraint), idempotent
- Product becomes unavailable → clearly indicated on wishlist page
- API failure → error state, rollback UI

## Business Rules

- Authentication required (enforced backend)
- One wishlist entry per (userId, productId) — unique constraint
- Cannot add out-of-stock product? ac.md says "Unavailable products are clearly indicated" — allow adding but mark unavailable
- Removed products update UI immediately

## UI Requirements

- Wishlist button (heart icon) on ProductCard and ProductDetail
- Wishlist page: grid of saved products with price, remove button, add-to-cart button
- Empty state when no wishlist items
- Loading/error states

## API Requirements

- POST /wishlist — add product (body: { productId })
- GET /wishlist — list customer's wishlist items (with product details)
- DELETE /wishlist/:productId — remove item
- All guarded by AuthGuard

## Data Requirements

- Prisma model WishlistItem (exists in schema.prisma): id, userId, productId, unique(userId, productId), relation to User and Product

## Error Handling

- 401 if unauthenticated
- 404 if product not found
- 409/duplicate handled gracefully (idempotent add)
- Frontend shows error messages, optimistic rollback on failure

## Security Requirements

- Backend enforces ownership: user can only manage their own wishlist
- Input validation on productId

## Acceptance Criteria (Given/When/Then)

- Given authenticated customer and available product, when they add to wishlist, then item appears on wishlist page
- Given unauthenticated customer, when they click wishlist, then redirected to login
- Given item already in wishlist, when they add again, then no duplicate created
- Given item in wishlist, when they remove it, then item disappears

## Definition of Done

- Backend endpoints implemented and guarded
- Frontend UI implemented with loading/empty/error states
- TypeScript clean, ESLint clean
- Tests pass, build succeeds
- Committed with conventional commit message
