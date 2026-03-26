# KovaMart 🛒🇮🇩

**Belanja Mudah dengan Kartu KKS Anda**

Indonesian social commerce marketplace for the bottom 60% of earners, enabling purchases through KKS (Kartu Keluarga Sejahtera) government subsidy cards with 0% interest installments.

## Features

### Public Pages
- **Homepage** — Hero banner, featured products, statistics, how it works guide
- **Products** (`/produk`) — Full catalog with search, category/brand filters, installment previews
- **Product Detail** (`/produk/[id]`) — Product images, installment calculator, add to cart
- **How It Works** (`/cara-kerja`) — 5-step guide with FAQ
- **Cooperatives** (`/koperasi`) — Partner cooperative listings with contact info

### Auth
- **Login** (`/masuk`) — Email-based login with demo credentials
- **Register** (`/daftar`) — Multi-step registration (phone → personal info → KKS card)

### User Features
- **Dashboard** (`/dashboard`) — Credit balance, order history, repayment schedule
- **Cart** (`/keranjang`) — Items, quantity management, credit vs cash split
- **Checkout** (`/checkout`) — Cooperative selection, payment breakdown, order creation
- **Order Detail** (`/pesanan/[id]`) — Status tracker, pickup code, repayment schedule

### Admin Panel
- **Dashboard** (`/admin`) — Stats: users, orders, revenue, products
- **Products** (`/admin/produk`) — Product management table
- **Orders** (`/admin/pesanan`) — Order management with status updates
- **Users** (`/admin/pengguna`) — User management
- **Cooperatives** (`/admin/koperasi`) — Cooperative management

### Core Features
- 🌐 **Bilingual** — Full ID/EN language toggle (200+ translated strings)
- 💰 **Indonesian Currency** — Rp formatting with dot thousands separator
- 📱 **Mobile Responsive** — Tested at 375px, 768px, 1280px
- 🖼️ **Image Fallbacks** — Clean placeholder when images fail to load
- 🔐 **Auth System** — Role-based access (USER, STAFF, ADMIN, SUPER_ADMIN)
- 📊 **Real Database** — Supabase PostgreSQL with real product data

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Database:** Supabase PostgreSQL
- **Auth:** Custom auth with Supabase as data store
- **i18n:** Custom React context with cookie-persisted locale

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Fill in your Supabase credentials

# Seed additional products
curl http://localhost:3001/api/seed

# Run development server
npm run dev
# Opens at http://localhost:3001

# Build for production
npm run build
```

## Demo Credentials

- **Admin:** admin@kovamart.id / password123
- **User:** budi.santoso@example.com / password123

## Database

The app uses Supabase with the following tables:
- `users` — User profiles with NIK, KKS card number, credit balance
- `products` — 15 Indonesian electronics and appliances
- `cooperatives` — 3 partner cooperatives (Jakarta, Surabaya, Bandung)
- `manufacturers` — Samsung, Xiaomi, Miyako
- `orders` — Order tracking with pickup codes
- `order_items` — Order line items
- `credit_profiles` — KKS credit balance management
- `repayment_plans` — Installment plans
- `repayment_records` — Payment records
- `audit_logs` — Admin action logging

## License

Proprietary — PT KovaMart Indonesia
