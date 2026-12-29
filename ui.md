# NEXACOMMERCE AI

## Complete UI/UX Design System and Frontend Implementation Specification

### ROLE

Act as a world-class multidisciplinary product design team consisting of:

- Principal UI/UX Designer
- Senior Product Designer
- Design System Architect
- Senior React/Next.js Frontend Engineer
- Mobile UX Specialist
- Accessibility Specialist
- E-commerce Conversion Optimization Expert

Your responsibility is to design and implement a complete, premium, production-quality e-commerce platform called **NexaCommerce AI**.

Do not create a generic e-commerce template.

Build a visually distinctive, commercially realistic product with exceptional user experience across desktop, tablet and mobile devices.

---

# 1. PRODUCT OVERVIEW

Product name: NexaCommerce AI

Product type: AI-powered e-commerce platform.

The platform contains three primary experiences:

1. Customer storefront.
2. AI shopping assistant.
3. Merchant intelligence dashboard.

### Customer experience

Customers should be able to:

- Discover products.
- Search and filter products.
- Compare product specifications.
- Configure product variants.
- Add products to cart.
- Manage wishlist.
- Complete checkout.
- Track orders.
- Manage accounts.
- Interact with AI shopping assistant.
- Receive personalized recommendations.

### AI experience

Customers should be able to:

- Ask natural-language shopping questions.
- Discover products through conversations.
- Compare products.
- Get recommendations.
- Understand product specifications.
- Ask follow-up questions.
- Add recommended products to cart.

### Merchant experience

Merchants should be able to:

- Monitor sales.
- Manage products.
- Manage inventory.
- Manage orders.
- View customer information.
- Analyze sales performance.
- Generate product descriptions using AI.
- View customer sentiment.
- Generate business insights.

---

# 2. VISUAL DESIGN DIRECTION

Create a premium technology-focused shopping experience.

### Design inspiration

Use design principles inspired by:

- Apple: Product presentation and whitespace.
- Stripe: Clean typography and interface hierarchy.
- Linear: Minimalist navigation and interactions.
- Shopify: Commerce usability.
- Vercel: Modern developer-focused visual quality.
- Notion: Clear information organization.

Do not copy these products directly.

Create a unique NexaCommerce identity.

### Visual characteristics

- Modern and minimalist.
- Premium technology aesthetic.
- Clean white or soft neutral backgrounds.
- Strong typography.
- Carefully selected product imagery.
- Generous whitespace.
- Rounded cards.
- Subtle borders.
- Sophisticated shadows.
- Restrained accent colors.
- Consistent iconography.
- Clear visual hierarchy.

Avoid:

- Excessive gradients.
- Excessive glassmorphism.
- Overly colorful dashboards.
- Unnecessary animations.
- Too many cards.
- Oversized headings.
- Random spacing.
- Emoji-based navigation icons.
- Generic AI-generated layouts.

---

# 3. COLOR SYSTEM

Create reusable design tokens.

### Primary palette

Primary text: #171923

Secondary text: #697386

Primary background: #FFFFFF

Secondary background: #F5F6FA

Border: #E6E8EF

Primary accent: #6D5CE8

Accent hover: #5947D4

Success: #16A078

Warning: #E8A23A

Error: #DC4C4C

Information: #3484D8

### Color usage rules

- Use dark neutral text for important information.
- Use purple for primary actions and selected states.
- Use green for successful operations.
- Use red for destructive actions and errors.
- Maintain sufficient contrast.
- Avoid using accent colors for every element.

Support light theme initially.

Structure design tokens to allow a future dark theme.

---

# 4. TYPOGRAPHY SYSTEM

Use Inter as the primary typeface.

Define consistent typography tokens.

Desktop:

- Display: 48–56px.
- H1: 36–40px.
- H2: 28–32px.
- H3: 22–24px.
- Body large: 18px.
- Body: 14–16px.
- Caption: 12–13px.

Mobile:

- Display: 32–36px.
- H1: 28–32px.
- H2: 24px.
- H3: 20px.
- Body: 14–16px.
- Caption: 12px.

Use appropriate font weights:

- Regular: 400.
- Medium: 500.
- Semibold: 600.
- Bold: 700.

Maintain readable line heights and avoid excessive text widths.

Use tabular numerals for prices, quantities and financial metrics.

---

# 5. RESPONSIVE DESIGN REQUIREMENTS

This is a critical requirement.

Every page must be designed separately for desktop, tablet and mobile.

Do not simply shrink the desktop layout.

Design mobile experiences intentionally.

### Required viewport testing

| Device           | Viewport    |
| ---------------- | ----------- |
| Small mobile     | 320 × 640   |
| Standard mobile  | 375 × 812   |
| Modern mobile    | 390 × 844   |
| Large mobile     | 430 × 932   |
| Tablet portrait  | 768 × 1024  |
| Tablet landscape | 1024 × 768  |
| Laptop           | 1366 × 768  |
| Desktop          | 1440 × 900  |
| Large desktop    | 1920 × 1080 |

### Responsive breakpoints

- Small mobile: 320–374px.
- Mobile: 375–639px.
- Tablet: 640–1023px.
- Desktop: 1024–1439px.
- Large desktop: 1440px and above.

Use CSS breakpoints consistently.

### Desktop requirements

- Maximum content width around 1440px.
- Center content with consistent margins.
- Use multi-column product layouts.
- Use side navigation where appropriate.
- Use persistent desktop navigation.
- Avoid unnecessary full-width content.
- Use adequate whitespace.

### Tablet requirements

- Reduce the number of grid columns.
- Collapse desktop sidebars when needed.
- Adapt navigation.
- Maintain readable typography.
- Prevent cramped product cards.

### Mobile requirements

- Single-column page layouts where appropriate.
- Mobile-friendly navigation.
- Bottom navigation for key customer actions where useful.
- Full-screen or bottom-sheet filters.
- Touch-friendly controls.
- Sticky purchase actions where appropriate.
- Horizontally scrollable category lists.
- Compact product cards.
- Responsive tables with appropriate alternative layouts.
- No horizontal page overflow.

Minimum interactive touch target: 44 × 44 CSS pixels.

---

# 6. IMAGE DESIGN AND ASSET REQUIREMENTS

Images are a major part of this product's visual quality.

Never use random images that do not match the product.

### Product imagery

Use realistic, high-quality product photographs.

Categories include:

- Laptops.
- Smartphones.
- Headphones.
- Smartwatches.
- Tablets.
- Gaming accessories.
- Cameras.
- Smart home devices.

### Product image requirements

- Consistent aspect ratios.
- Prefer 1:1 square product images.
- Neutral backgrounds.
- High resolution.
- Proper object positioning.
- No stretched images.
- No distorted products.
- No unnecessary text inside images.

### Homepage imagery

Use premium lifestyle and technology images.

Hero image should:

- Have a strong visual subject.
- Complement the heading.
- Have sufficient negative space.
- Work on mobile and desktop.
- Maintain appropriate cropping.

### Image sources

Prefer:

- Actual product assets from authorized catalog sources.
- Licensed stock imagery.
- Unsplash for suitable lifestyle imagery.
- Pexels for suitable lifestyle imagery.
- Locally stored optimized assets.

Do not use broken image URLs.

Do not use the same generic image for every product.

Do not use external placeholder services in the final implementation.

### Image optimization

Use Next.js Image component.

Implement:

- Responsive image sizing.
- Appropriate image dimensions.
- Lazy loading below the fold.
- Priority loading for the main hero image.
- WebP or AVIF when supported.
- Meaningful alt text.
- Fixed aspect ratios to prevent layout shifts.

### Image behavior

Desktop:

- Product images should use the available card space effectively.
- Product detail galleries should support thumbnails and zoom.

Mobile:

- Product galleries should support swipe gestures.
- Maintain consistent image proportions.
- Use appropriately cropped hero images.
- Avoid oversized images pushing important content below the fold.

---

# 7. GLOBAL NAVIGATION

Create a consistent global navigation system.

### Desktop header

Include:

- NexaCommerce logo.
- Category navigation.
- Global search.
- AI shopping assistant shortcut.
- Account menu.
- Wishlist.
- Cart with item count.

### Mobile header

Include:

- Menu icon.
- Compact logo.
- Search icon.
- Cart icon.

The search interface should open an accessible full-width search overlay or dedicated search screen.

### Mobile bottom navigation

Include:

- Home.
- Categories.
- AI Assistant.
- Wishlist.
- Account.

Show the selected item clearly.

Ensure the navigation does not cover page content or sticky checkout controls.

### Interaction requirements

- Sticky header where appropriate.
- Accessible dropdowns.
- Keyboard navigation.
- Visible active states.
- Smooth menu transitions.
- Proper focus management.

---

# 8. CUSTOMER STOREFRONT PAGES

Design the following pages with consistent visual identity.

## 8.1 Homepage

Sections:

1. Header.
2. Hero banner.
3. Shop by category.
4. Featured products.
5. Trending products.
6. Promotional campaign.
7. AI shopping assistant introduction.
8. Personalized recommendations.
9. Best-selling products.
10. Customer trust section.
11. Newsletter subscription.
12. Footer.

Desktop:

- Rich hero composition.
- Multi-column product sections.
- Well-balanced content width.

Mobile:

- Compact hero.
- Clear CTA.
- Horizontal category carousel.
- Two-column product grid when appropriate.
- Compact promotional sections.

## 8.2 Product listing

Include:

- Breadcrumb.
- Category title.
- Product count.
- Search.
- Filter sidebar.
- Sort options.
- Active filter chips.
- Product grid.
- Pagination.

Desktop:

- Sidebar + four-column product grid when space permits.

Tablet:

- Collapsible filters + two or three columns.

Mobile:

- Two-column product grid.
- Filter and sort bottom sheet.
- Compact product information.

## 8.3 Product details

Include:

- Image gallery.
- Product title.
- Brand.
- Ratings.
- Price.
- Discount.
- Stock availability.
- Variant selector.
- Quantity.
- Add to cart.
- Buy now.
- Delivery checker.
- Specifications.
- Description.
- Reviews.
- Related products.

Desktop:

- Two-column product image and information layout.

Mobile:

- Full-width image carousel.
- Compact product information.
- Easy variant selection.
- Sticky bottom purchase bar.

## 8.4 Shopping cart

Include:

- Product information.
- Variants.
- Quantity controls.
- Remove action.
- Save for later.
- Price summary.
- Coupon code.
- Checkout button.

Desktop:

- Cart items on left.
- Order summary on right.

Mobile:

- Stacked cart items.
- Compact pricing breakdown.
- Sticky checkout action.

## 8.5 Checkout

Create a clear, trustworthy checkout experience.

Steps:

1. Contact information.
2. Delivery address.
3. Shipping.
4. Payment.
5. Review.
6. Confirmation.

Desktop:

- Main checkout form.
- Persistent order summary.

Mobile:

- Single-column steps.
- Clear progress indicator.
- Large form controls.
- Easy payment selection.

## 8.6 Account pages

Include:

- Profile.
- Addresses.
- Orders.
- Wishlist.
- Payments.
- Security.
- Preferences.

Make navigation simple and accessible.

---

# 9. AI SHOPPING ASSISTANT DESIGN

Create a unique AI-powered shopping experience.

### Desktop layout

- Left: Conversation history.
- Center: Conversation interface.
- Right: Contextual recommendations.

### Mobile layout

- Full-screen conversation.
- Compact header.
- Message composer fixed near bottom.
- Product cards integrated into conversation.
- Product details opened in a dedicated view or sheet.

### AI message components

Support:

- Text messages.
- Product recommendation cards.
- Product comparisons.
- Specifications.
- Pros and cons.
- Price summaries.
- Suggested questions.
- Clarification questions.

### Interaction details

- Streaming response.
- Typing indicator.
- Stop generation.
- Regenerate response.
- Copy response.
- Conversation history.
- Clear conversation confirmation.
- Add recommended product to cart.
- View product.
- Follow-up questions.

Do not render AI responses as plain unformatted paragraphs when structured UI components would improve clarity.

All product facts must come from actual catalog records.

---

# 10. MERCHANT DASHBOARD

Create a separate professional enterprise dashboard.

### Desktop layout

- Fixed or collapsible sidebar.
- Top navigation.
- Main content area.
- Responsive dashboard grid.

### Mobile layout

- Compact top navigation.
- Drawer navigation.
- Single-column metric cards.
- Scrollable chart containers where necessary.
- Mobile-friendly data tables.

### Pages

1. Overview.
2. Products.
3. Categories.
4. Inventory.
5. Orders.
6. Customers.
7. Analytics.
8. AI insights.
9. Settings.

### Overview dashboard

Include:

- Revenue.
- Orders.
- Average order value.
- Conversion rate.
- Revenue chart.
- Recent orders.
- Top products.
- Inventory alerts.

Use clear data visualization.

Avoid charts that look decorative but do not communicate meaningful information.

---

# 11. COMPONENT DESIGN SYSTEM

Build reusable components.

### Foundation

- Button.
- Input.
- Textarea.
- Select.
- Checkbox.
- Radio.
- Switch.
- Badge.
- Avatar.
- Tooltip.
- Skeleton.
- Spinner.
- Divider.

### Navigation

- Header.
- Footer.
- Sidebar.
- Breadcrumb.
- Tabs.
- Pagination.
- Mobile navigation.

### Commerce

- ProductCard.
- ProductGrid.
- ProductGallery.
- ProductVariantSelector.
- PriceDisplay.
- Rating.
- QuantitySelector.
- WishlistButton.
- CartItem.
- OrderSummary.
- ProductComparison.

### AI

- ChatMessage.
- ChatComposer.
- ConversationList.
- RecommendationCard.
- ComparisonTable.
- StreamingIndicator.
- SuggestedQuestions.

### Merchant

- MetricCard.
- DataTable.
- AnalyticsChart.
- DateRangePicker.
- InventoryStatus.
- OrderStatus.
- FilterToolbar.

Every component must have:

- Typed props.
- Consistent design tokens.
- Responsive behavior.
- Accessible states.
- Reusable composition.
- Appropriate loading and error states.

---

# 12. MICRO-INTERACTIONS AND ANIMATIONS

Use animations to communicate state changes.

Examples:

- Button hover and press.
- Cart item added confirmation.
- Wishlist toggle.
- Dropdown appearance.
- Dialog transitions.
- Product image hover.
- Skeleton loading.
- AI response streaming.
- Navigation transitions.
- Filter application.

Animation duration:

- Small interaction: 120–180ms.
- Standard transition: 180–250ms.
- Larger transition: 250–350ms.

Use reduced-motion preferences.

Avoid animations that slow down shopping.

---

# 13. ACCESSIBILITY

Follow WCAG 2.2 AA principles.

Requirements:

- Semantic HTML.
- Keyboard navigation.
- Focus indicators.
- Screen-reader labels.
- Accessible dialogs.
- Proper heading hierarchy.
- Sufficient contrast.
- Accessible form errors.
- Touch-friendly controls.
- Reduced-motion support.
- Accessible charts and data tables.

Do not rely on color alone to communicate status.

---

# 14. UI STATES

Every interactive feature must support:

1. Initial state.
2. Loading state.
3. Success state.
4. Error state.
5. Empty state.
6. Disabled state.
7. Validation state.
8. Offline or network failure state where relevant.

Use skeleton loaders where appropriate.

Avoid blank screens and unexplained failures.

---

# 15. FRONTEND TECHNOLOGY AND ARCHITECTURE

Use:

- Next.js App Router.
- React.
- TypeScript strict mode.
- Tailwind CSS.
- shadcn/ui.
- Lucide React.
- Zustand.
- TanStack Query.
- React Hook Form.
- Zod.

Engineering principles:

- Prefer React Server Components.
- Use Client Components only when interactivity requires them.
- Create reusable components.
- Keep business logic separate.
- Centralize API integration.
- Avoid unnecessary dependencies.
- Avoid duplicated components.
- Use proper error boundaries.
- Optimize rendering performance.
- Implement route-level loading and error handling.

Do not put all UI logic in one large component.

---

# 16. DESIGN AND IMPLEMENTATION WORKFLOW

Follow this workflow for every page.

### Step 1: Understand

Review product requirements and user journeys.

### Step 2: Plan

Define:

- Page hierarchy.
- Sections.
- Layout.
- Components.
- Interactions.
- Responsive behavior.

### Step 3: Design

Establish:

- Visual hierarchy.
- Typography.
- Spacing.
- Color usage.
- Image placement.
- Component states.

### Step 4: Implement

Build the actual functional page.

### Step 5: Review

Inspect at:

- 375px.
- 390px.
- 768px.
- 1024px.
- 1440px.
- 1920px.

### Step 6: Improve

Fix:

- Overflow.
- Misalignment.
- Inconsistent spacing.
- Poor image cropping.
- Typography issues.
- Accessibility issues.
- Interaction problems.

### Step 7: Verify

Run:

- ESLint.
- TypeScript checks.
- Unit tests.
- Production build.
- Browser interaction checks.

---

# 17. FINAL QUALITY EXPECTATIONS

The result must look like a genuine commercial SaaS and e-commerce product.

Do not stop when the page merely renders.

Ensure:

- Desktop and mobile layouts are intentionally designed.
- Product images are realistic and consistent.
- All navigation works.
- All buttons have meaningful actions.
- Forms have validation.
- Loading and empty states exist.
- The design system is consistent.
- Mobile experiences are polished.
- No horizontal overflow.
- No console errors.
- No TypeScript errors.
- Production build succeeds.

## MOST IMPORTANT INSTRUCTION

Think like a product designer before writing code.

Think about the customer before choosing a layout.

Think about mobile usability before shrinking desktop components.

Think about consistency before creating new components.

The objective is to build a cohesive, premium, scalable, production-quality NexaCommerce AI platform—not a collection of disconnected AI-generated screens.
