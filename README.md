
# LUSHÉ — Makeup Store (MERN)

A starter full-stack makeup storefront with a warm brown luxury theme, React/Vite frontend, Express API, MongoDB Atlas persistence, and exactly 30 seeded products.

## Requirements
- Node.js 20+ (LTS recommended)
- MongoDB Atlas account (or local MongoDB)
- VS Code

## Project structure
```
lushe-mern/
  frontend/   React + Vite + CSS
  backend/    Express + Mongoose API + seed script
```

## 1. Configure MongoDB Atlas
1. Create a free cluster at https://www.mongodb.com/atlas
2. Create a database user (username/password).
3. In Network Access, add your current IP address (for local development).
4. Click Connect → Drivers and copy the connection string.
5. In `backend/.env`, replace `YOUR_PASSWORD` and `YOUR_CLUSTER` in `MONGODB_URI`.
   Do not commit `.env` or share your credentials.

## 2. Run backend
Open a VS Code terminal:
```bash
cd backend
npm install
```
Create `.env` by copying `.env.example`, then edit it:
```bash
# Windows PowerShell
Copy-Item .env.example .env
# macOS/Linux
cp .env.example .env
```
Seed exactly 30 products:
```bash
npm run seed
```
Start API:
```bash
npm run dev
```
API runs at http://localhost:5000
Health endpoint: http://localhost:5000/api/health
Products endpoint: http://localhost:5000/api/products

## 3. Run frontend
Open a **second** VS Code terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown (normally http://localhost:5173).

## Notes
- Frontend requests API at `http://localhost:5000/api` by default. Set `VITE_API_URL` in `frontend/.env` if needed.
- The site displays a fallback product catalogue if API/Atlas is unavailable, so you can still explore the UI. Cart is stored in localStorage.
- This is a learning starter, not production-ready checkout/auth. It includes cart UI and a demo checkout confirmation; payment processing, authentication, order persistence, admin security, and production deployment should be added before real customer use.
- Product images use Unsplash source URLs. Replace with licensed/owned images for a real store.
