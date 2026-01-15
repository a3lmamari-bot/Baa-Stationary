# Baa Stationary | قرطاسية باء

**Slogan:** Not just stationery. A lifestyle that inspires | ليست مجرد قرطاسية، بل أسلوب حياة مُلهم

## Project Overview
A bilingual (Arabic/English) premium stationery eShop built with React, Express, and PostgreSQL. Features include multi-currency support, weight-based international shipping, product variants, and a 5-star review system.

## Tech Stack
- **Frontend:** React 19, Wouter (routing), TanStack Query, Tailwind CSS, Shadcn UI
- **Backend:** Express.js, Drizzle ORM
- **Database:** PostgreSQL (Neon-backed)
- **Payment:** Stripe integration ready

## Project Structure
```
├── client/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── Header.tsx          # Navigation with language/currency/theme switchers
│   │   │   ├── Hero.tsx            # Homepage hero section
│   │   │   ├── ProductCard.tsx     # Product display card
│   │   │   ├── CategoryCard.tsx    # Category display card
│   │   │   ├── CartDrawer.tsx      # Shopping cart drawer
│   │   │   ├── Footer.tsx          # Site footer
│   │   │   ├── StarRating.tsx      # Rating component
│   │   │   ├── ReviewCard.tsx      # Review display
│   │   │   ├── ReviewForm.tsx      # Review submission form
│   │   │   ├── FeaturedBanner.tsx  # Featured products carousel
│   │   │   ├── ValueProps.tsx      # Value propositions section
│   │   │   └── EmailRegistration.tsx # Customer registration dialog
│   │   ├── lib/
│   │   │   ├── i18n.tsx      # Internationalization (Arabic/English)
│   │   │   ├── currency.tsx  # Multi-currency support (12 currencies)
│   │   │   ├── cart.tsx      # Cart state management
│   │   │   └── theme.tsx     # Dark/light theme toggle
│   │   ├── pages/
│   │   │   ├── Home.tsx      # Homepage
│   │   │   ├── Shop.tsx      # Product listing with filters
│   │   │   ├── ProductDetail.tsx   # Product details
│   │   │   ├── Categories.tsx      # Category listing
│   │   │   ├── Checkout.tsx        # Checkout flow
│   │   │   ├── Admin.tsx           # Admin dashboard
│   │   │   └── ProductEdit.tsx     # Product CRUD (add/edit/delete)
│   │   └── App.tsx           # Main app component with routing
├── server/
│   ├── routes.ts     # API endpoints
│   ├── storage.ts    # Database operations (DatabaseStorage class)
│   ├── seed.ts       # Sample data seeder
│   └── db.ts         # Database connection
└── shared/
    └── schema.ts     # Drizzle schema with all tables
```

## Key Features
1. **Bilingual Support (Arabic/English)** - Full RTL support with document dir switching
2. **Multi-Currency** - 12 currencies including SAR, AED, KWD, USD, EUR, etc.
3. **Product Variants** - Color options for products
4. **Weight-Based Shipping** - International shipping rates by country
5. **Review System** - 5-star ratings with featured reviews on homepage
6. **Email Registration** - Required before checkout
7. **Dark/Light Theme** - Persistent theme preference
8. **Responsive Design** - Mobile-first approach
9. **Replit Auth** - User authentication via Google, GitHub, X, Apple, or email
10. **Admin Dashboard** - Sales analytics, user management, order tracking

## Database Schema
- `customers` - Email registration, preferences
- `products` - Bilingual names/descriptions, variants, pricing
- `categories` - Product categories
- `reviews` - 5-star ratings with approval workflow
- `orders` - Order management
- `shippingRates` - Country-based shipping costs
- `currencies` - Exchange rates
- `users` - Replit Auth users with isAdmin flag
- `sessions` - Auth session storage

## Brand Colors
- **Primary (Teal):** #20A89C - HSL: 174 70% 40%
- **Accent (Orange):** #FF6B35 - HSL: 20 85% 55%
- **Cream:** #F5E6D3 - Used in background tones

## API Endpoints
- `GET /api/products` - All products
- `GET /api/products/featured` - Featured products
- `GET /api/products/best-sellers` - Top 8 best-selling products based on order data
- `GET /api/products/:id` - Single product
- `GET /api/categories` - All categories
- `GET /api/reviews/featured` - Random approved reviews
- `GET /api/reviews/:productId` - Reviews for a product
- `POST /api/reviews` - Submit review
- `POST /api/customers/register` - Customer registration
- `POST /api/checkout` - Create order
- `GET /api/shipping-rates` - All shipping rates

### Auth Endpoints
- `GET /api/login` - Initiate Replit Auth login
- `GET /api/logout` - Logout user
- `GET /api/auth/user` - Get current user

### Admin Endpoints (protected)
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/product-sales` - Product sales analytics
- `GET /api/admin/orders` - All orders
- `GET /api/admin/orders-detailed` - Orders with customer details
- `GET /api/admin/revenue-detailed` - Detailed revenue breakdown
- `PATCH /api/admin/orders/:id/status` - Update order status
- `DELETE /api/admin/orders/:id` - Delete order
- `DELETE /api/admin/orders` - Reset all sales/orders
- `GET /api/admin/users` - All users
- `DELETE /api/admin/customers/:id` - Delete customer
- `PATCH /api/admin/users/:id/toggle-admin` - Toggle admin status
- `GET /api/admin/customers` - All customers
- `POST /api/admin/products` - Create product
- `PATCH /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `POST /api/admin/categories` - Create category
- `PATCH /api/admin/categories/:id` - Update category
- `DELETE /api/admin/categories/:id` - Delete category
- `POST /api/admin/categories/reorder` - Reorder categories
- `GET /api/admin/reviews` - All reviews
- `PATCH /api/admin/reviews/:id` - Update review (approve, edit comment)
- `DELETE /api/admin/reviews/:id` - Delete review

## Development
- Run `npm run dev` to start the development server
- Database: `npm run db:push` to sync schema
- Seed data: `npx tsx server/seed.ts`

## Recent Changes
- January 15, 2026: Added Reviews Management in Admin Dashboard
  - New "Reviews" tab for full review CRUD operations
  - View total reviews count and all review details
  - See customer name, rating (1-5 stars), comment, and product
  - Approve pending reviews with one click
  - Edit review comments inline
  - Delete reviews with confirmation dialog
  - Search reviews by customer name, comment, or product
  - Full RTL support for Arabic language
  - Added GET/PATCH/DELETE /api/admin/reviews endpoints

- January 15, 2026: Updated Contact Information and Value Props
  - Instagram: @baa.stationery
  - Email: b3sho1111@gmail.com
  - Phone: +968 77277934
  - Replaced "Free Shipping" with "Worldwide Shipping" (70+ countries)
  - Replaced "24/7 Support" with "Secure Payments" (Visa, Mastercard, PayPal)

- January 15, 2026: Added PayPal Payment and Sales Reset Controls
  - Dual payment methods: PayPal and Credit/Debit Card (Visa/Mastercard via Stripe)
  - Payment method selection UI with radio buttons and brand logos
  - PayPal integration optional - app works without PayPal credentials
  - Added "Reset All Sales" button in Orders tab to zero out all orders
  - Individual order and customer delete buttons with confirmation
  - Added GET /api/payment-methods and DELETE /api/admin/orders endpoints
  - PayPal routes: /api/paypal/setup, /api/paypal/order, /api/paypal/order/:id/capture

- January 15, 2026: Added Best Sellers Section and Admin Search
  - New best sellers section on homepage based on actual purchase data
  - Analyzes order items to calculate top-selling products
  - Falls back to display regular products if no sales data
  - Added search bars for users and customers in admin dashboard
  - Real-time filtering for faster admin management
  - Added GET /api/products/best-sellers endpoint

- January 15, 2026: Added Delete Buttons and Enhanced Revenue Timestamps
  - Delete button for orders in Orders tab with confirmation dialog
  - Delete button for customers in Customers tab with confirmation dialog
  - Revenue tab now shows full timestamps (weekday, date, and time)
  - Added DELETE /api/admin/orders/:id and DELETE /api/admin/customers/:id endpoints

- January 15, 2026: Added Categories Management in Admin Dashboard
  - New "Categories" tab for full category CRUD operations
  - Add, edit, and delete categories with bilingual names
  - Up/down arrow buttons to reorder categories (affects display order everywhere)
  - sortOrder field added to categories table
  - Product count badge shows how many products use each category
  - ProductEdit form now uses dynamic categories dropdown from database
  - Warning when deleting categories with assigned products

- January 15, 2026: Added Featured Products Management in Admin Dashboard
  - New "Featured" tab in admin dashboard to control homepage featured section
  - Shows "Currently Featured" products with easy removal (X button)
  - Shows "Available Products to Feature" list with "Feature" button
  - Product thumbnails displayed for easy identification
  - Quick edit access from featured management view
  - Instant cache invalidation for immediate UI updates
  - Full RTL support for Arabic language

- January 15, 2026: Enhanced Admin Dashboard with Full Product CRUD
  - Added Product Edit page at /admin/products/:id with:
    - Full product creation with all fields
    - Edit existing products (names, descriptions, price, weight, category, images)
    - Delete products with confirmation
    - Toggle stock and featured status
    - Form validation using react-hook-form with zodResolver
  - Enhanced Revenue tab with detailed breakdown:
    - Shows each order with items purchased
    - Revenue source (which products generated revenue)
    - Customer information (name, email)
  - Enhanced Orders tab with customer contact:
    - Customer details (name, email, phone, country)
    - Order items breakdown
    - Multiple status options (Pending, Shipped, Completed)
  - Added new API endpoints:
    - GET /api/admin/orders-detailed - Orders with customer info
    - GET /api/admin/revenue-detailed - Detailed revenue breakdown

- January 15, 2026: Added Replit Auth and Admin Dashboard
  - Integrated Replit Auth (Google, GitHub, X, Apple, email/password)
  - Added isAdmin field to users table for role-based access
  - Created admin dashboard at /admin with:
    - Revenue and order statistics
    - Product sales analytics
    - Order management with status updates
    - User management with admin toggle
    - Customer list view
  - Added login/logout buttons in header with user avatar
  - Admin link visible only to admin users

- January 15, 2026: Initial implementation of Baa Stationary eShop
  - Complete bilingual support with RTL
  - Multi-currency support (12 currencies)
  - Product catalog with 8 sample products
  - Cart and checkout flow
  - Review system with sample reviews
  - Dark/light theme support
