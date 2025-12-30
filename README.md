# Smart E‑Commerce Store (MERN) — Animated UI

A production‑style MERN app with secure backend, payments (Stripe + Razorpay), advanced search/filters, cart + wishlist, orders, admin panel, and a highly animated React frontend.

## Stack
- Backend: Node.js, Express, MongoDB/Mongoose, JWT, Stripe, Razorpay
- Frontend: React (Vite + TypeScript), TailwindCSS, Framer Motion, shadcn/ui, React Router
- State/Data: Redux Toolkit (cart/wishlist), React Query (server data)

## Quick Start (Windows)
1. Install Node.js LTS and MongoDB locally (or use MongoDB Atlas).
2. Clone/open this folder in VS Code.
3. Create env files:
   - backend/.env
   - frontend/.env
4. Optional: Set Stripe/Razorpay keys and webhook secret.

### Backend .env example
```
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/smart_ecommerce
JWT_SECRET=replace_with_strong_secret
JWT_REFRESH_SECRET=replace_with_strong_refresh_secret
CORS_ORIGIN=http://localhost:5173
STRIPE_SECRET_KEY=sk_test_replace
STRIPE_WEBHOOK_SECRET=whsec_replace
RAZORPAY_KEY_ID=replace
RAZORPAY_KEY_SECRET=replace
BASE_URL=http://localhost:5000
```

### Frontend .env example
```
VITE_API_URL=http://localhost:5000/api
```

## Run
Install dependencies at the root and apps:
```
npm install
cd backend && npm install
cd ../frontend && npm install
cd ..
```

Start both servers concurrently:
```
npm run dev
```
- Backend: http://localhost:5000
- Frontend: http://localhost:5173

## Scripts
- `npm run dev`: Runs backend (nodemon) + frontend (Vite) in parallel.
- `npm run seed`: Seeds demo data (run after backend deps installed and env set).

## Notes
- Webhooks require public URL (use `ngrok`), then set `BASE_URL`.
- Replace placeholder keys; never commit secrets.
- Animations leverage Framer Motion and shadcn/ui components.

## Deploy
- Backend (Render): Use `backend/render.yaml` to create a Web Service. Set environment variables in Render Dashboard.
- Frontend (Vercel): Deploy `frontend` as a Vite static site. Add `vercel.json`. Set `VITE_API_URL` to your deployed backend.

## API Overview
- Auth: `POST /api/auth/signup|login|refresh|logout`
- Products: `GET /api/products` (q, category, price filters), `GET /api/products/:id`
- Cart: `GET/POST/PATCH/DELETE /api/cart` (auth required)
- Wishlist: `GET/POST /api/wishlist` (auth required)
- Orders: `POST/GET /api/orders` (auth required) — creates payment intent/order for Stripe/Razorpay
