# Demo-ecommerce

Full-stack demo store: React + Vite + Tailwind CSS frontend, Express REST API, MongoDB Atlas, JWT auth, cart, orders, admin product/order management, and Stripe Checkout test-mode integration.

## Requirements
- Node.js 20.19+ or 22.12+ (use Node 22 LTS)
- MongoDB Atlas cluster and database user
- Stripe account (test mode) for checkout

## 1. Configure backend
```bash
cd server
copy .env.example .env
```
Edit `server/.env`:
- `MONGODB_URI`: Atlas connection string. Replace `<password>` and URL-encode special characters.
- `JWT_SECRET`: long random secret.
- `CLIENT_URL`: local frontend URL; add deployed frontend URL after deployment.
- `STRIPE_SECRET_KEY`: Stripe test secret key (`sk_test_...`).

## 2. Configure frontend
```bash
cd ../client
copy .env.example .env
```
Set `VITE_API_URL=http://localhost:5000/api`.

## 3. Seed 50 products + demo accounts
From the project root:
```bash
cd server
npm install
npm run seed
```
Demo accounts:
- Admin: `admin@demo.com` / `Admin@12345`
- Customer: `user@demo.com` / `User@12345`

Change these passwords before any public deployment. Seed is safe to rerun for the seeded demo products and accounts.

## 4. Run locally
Terminal 1:
```bash
cd server
npm run dev
```
Terminal 2:
```bash
cd client
npm install
npm run dev
```
Open http://localhost:5173

## 5. Deploy on Render
Create two separate Render services from the same GitHub repository.

### Backend Web Service
- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`
- Add environment variables from `server/.env.example`, using real values.
- `NODE_ENV=production`
- `CLIENT_URL=https://YOUR-FRONTEND.onrender.com`
- Set `MONGODB_URI`, `JWT_SECRET`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`.

### Frontend Static Site
- Root Directory: `client`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- `VITE_API_URL=https://YOUR-BACKEND.onrender.com/api`
- Add `VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...` only if you later enable Stripe.js on the client. This project redirects to a server-created Stripe Checkout session.

After deploying, update backend `CLIENT_URL` to the exact frontend origin and redeploy the backend. In MongoDB Atlas Network Access, allow Render outbound access (for a demo, `0.0.0.0/0` is simplest; use tighter access controls for production). Ensure the Atlas database user has read/write access.

## Payment
Stripe Checkout is integrated in test mode. Configure `STRIPE_SECRET_KEY` and test with Stripe's official test card `4242 4242 4242 4242`, any future expiry, any CVC, and any postal code. A payment success redirect is not proof of fulfillment: production fulfillment should use a verified Stripe webhook. This demo creates an order as `pending_payment`; verify webhook setup before real payments.

## API overview
- `GET /api/health`
- `GET /api/products`, `GET /api/products/:id`
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/cart`, `POST /api/cart/items`, `PATCH /api/cart/items/:productId`, `DELETE /api/cart/items/:productId`
- `POST /api/orders/checkout`, `GET /api/orders/my`, `GET /api/orders` (admin), `PATCH /api/orders/:id/status` (admin)
- Admin product create/update/delete: `/api/products` (admin)

## Important
This is a well-structured demo foundation, not a guarantee of zero defects or a substitute for production security review. Before production: add Stripe webhook signature verification, rate limiting, email verification/password reset, audit logging, stronger admin provisioning, image hosting, automated tests, and secure secret rotation.
