# Baa Stationary (قرطاسية باء) - eShop Design Guidelines

## Design Approach
**Reference-Based**: Drawing from successful eCommerce platforms (Shopify, Etsy, Notion's product pages) with emphasis on clean product presentation and intuitive shopping experience. The bilingual nature (Arabic/English) requires RTL-aware design considerations.

## Typography System
- **Primary Font**: Inter or Cairo (for better Arabic support)
- **Headings**: Bold/Semibold weights (text-2xl to text-5xl)
- **Body**: Regular weight (text-base, text-sm)
- **Product Prices**: Medium weight, slightly larger than body text
- **Hierarchy**: Clear distinction between product names, descriptions, and pricing

## Layout System
**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Component spacing: gap-6 to gap-8 for grids
- Card padding: p-6
- Container: max-w-7xl with px-4 to px-8

## Core Pages & Sections

### Homepage
1. **Hero Section** (80vh)
   - Large hero image showcasing curated stationery collection
   - Centered heading with primary CTA
   - Blurred-background buttons overlay

2. **Featured Categories** (Multi-column)
   - 3-column grid (desktop), 2-column (tablet), 1-column (mobile)
   - Category cards with images, titles, and item counts

3. **Trending Products**
   - 4-column product grid (desktop)
   - Product cards with image, name, price, quick-view option

4. **Value Propositions**
   - 3-column feature grid: Free Shipping, Quality Guarantee, Customer Support
   - Icons with titles and brief descriptions

5. **Newsletter Signup**
   - Full-width section with email capture
   - Contextual copy about exclusive deals and new arrivals

### Product Listing Page
- **Sidebar + Grid Layout**: Filters sidebar (left), product grid (right, 3-4 columns)
- **Filter Options**: Categories, price range, brands, ratings
- **Sort Controls**: Price, popularity, newest
- **Product Cards**: Image, name, price, rating, quick-add button

### Product Detail Page
- **Two-Column Layout**: Image gallery (left, 60%), product info (right, 40%)
- **Image Gallery**: Main image with thumbnails, zoom on hover
- **Product Info Panel**: Title, price, rating/reviews, quantity selector, add-to-cart CTA, description tabs
- **Related Products**: 4-column carousel at bottom

### Shopping Cart & Checkout
- **Cart**: Line items with image, quantity controls, remove option, price summary sidebar
- **Checkout**: Multi-step form (shipping, payment, review) with progress indicator

## Component Library

### Navigation
- Sticky header with logo (bilingual), search bar, category menu, cart icon, user account
- Mega menu for categories on hover (desktop)
- Mobile: Hamburger menu with slide-out drawer

### Product Cards
- Aspect ratio 3:4 image
- Hover: Subtle shadow elevation, quick-view overlay
- Rating stars below product name
- Add-to-cart button (primary style)

### Forms
- Clear labels above inputs
- Rounded input fields (rounded-lg)
- Validation states with icons and messages
- Primary CTAs (full-width on mobile)

### Data Display
- Product grids with consistent spacing
- Price formatting with currency symbols
- Rating stars (5-star system)
- Stock status badges

### Overlays
- Shopping cart slide-out (right side)
- Quick-view product modal
- Search overlay with suggestions

## Images Strategy

**Hero Image**: Full-width lifestyle shot of organized desk with premium stationery items, warm lighting, aspirational aesthetic

**Category Images**: Clean product shots on white/minimal backgrounds

**Product Images**: Multiple angles, close-ups, context shots (in-use)

**Lifestyle Images**: Throughout site showing stationery in real environments (desk setups, journaling, planning)

## Interaction Patterns
- Smooth add-to-cart animation with cart icon badge update
- Image zoom/lightbox for product galleries
- Lazy loading for product grids
- Infinite scroll or pagination for listings
- Toast notifications for cart updates

## Responsive Behavior
- Mobile-first approach
- Bottom navigation bar for mobile (Home, Categories, Cart, Account)
- Touch-friendly tap targets (min 44px)
- Swipeable product image galleries on mobile

## RTL Considerations
- Mirrored layouts for Arabic version
- Text alignment switches (right for Arabic, left for English)
- Navigation flows reverse direction
- Maintain image orientations

This eCommerce design prioritizes product discoverability, seamless shopping flow, and trust-building elements essential for online retail success.