# RetailAI – Predictive Analytics for Personalized Retail Marketing

Frontend and backend are in separate folders. The **frontend** (React/Vite) talks to the **backend** (Express mock API) over REST.

## Project structure

```
AIDDE_PRO/
├── frontend/          # React (Vite) + Tailwind + React Router
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/api.js   # Axios calls to backend
│   └── package.json
├── backend/           # Express REST API (mock data)
│   ├── data/          # Mock JSON data
│   ├── server.js      # API routes
│   └── package.json
├── package.json       # Root scripts to run both
└── README.md
```

## Run the app

1. **Install dependencies** (once):

   ```bash
   npm run install:all
   ```

   Or manually:

   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Start backend** (terminal 1):

   ```bash
   npm run backend
   ```

   API runs at **http://localhost:3001**.

3. **Start frontend** (terminal 2):

   ```bash
   npm run frontend
   ```

   App runs at **http://localhost:5173**. Vite proxies `/api` to the backend, so the frontend uses the same origin for API calls.

## Backend API (Express)

- **Port:** 3001 (or `PORT` env)
- **Endpoints:** `/api/auth/login`, `/api/dashboard/*`, `/api/customers`, `/api/products`, `/api/transactions`, `/api/segmentation`, `/api/predictions/:id`, `/api/recommendations/:id`, `/api/campaigns`, `/api/customer/*`
- **Data:** In-memory mock in `backend/data/`. Replace with Spring Boot + MySQL + Python ML later.

## Frontend

- **Port:** 5173 (Vite dev server)
- **Build:** `npm run build:frontend` (output in `frontend/dist/`)
- **Production API URL:** Set `VITE_API_URL` (e.g. `https://api.example.com`) when building if the API is on another host.

## Connecting a real backend

- Point `frontend/src/services/api.js` to your Spring Boot base URL, or set `VITE_API_URL` when building.
- Keep the same endpoint paths and response shapes so the existing UI keeps working.
