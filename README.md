# GlowNest — Full Stack E-Commerce Demo

GlowNest is an original beauty-store demo inspired by common modern ecommerce layouts. It is not affiliated with Havelyn and does not copy its branding or proprietary assets.

## Requirements
- Node.js 18+
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- VS Code (recommended)

## Run
1. Open this folder in VS Code.
2. Open the terminal in the project root.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and adjust `MONGO_URI` / `JWT_SECRET`.
5. Start MongoDB.
6. Run `npm run seed` to insert demo products and an admin account.
7. Run `npm run dev`.
8. Open http://localhost:3000

Demo admin credentials (change after first login):
- Email: `admin@glownest.local`
- Password: `ChangeMe123!`

## Included features
- Responsive home, shop, category, product, cart, checkout, login, register, contact and admin pages
- Product search and category filtering
- Cart stored in browser localStorage
- User registration and login with bcrypt password hashing and JWT
- MongoDB product, user, order and review models
- Checkout creates an order in MongoDB (demo payment status only; no real payment gateway)
- Admin product listing and create-product API
- Basic admin dashboard

## Notes
- Tailwind CSS is loaded using its CDN for quick local preview. An internet connection is needed for Tailwind CDN.
- Product images use remote Unsplash image URLs. Replace them with your own licensed assets if desired.
- This is a learning/demo project. Before production, add CSRF/rate limiting, stronger validation, secure cookie-based auth, payment-provider integration, image upload storage, email verification and more robust admin authorization.
