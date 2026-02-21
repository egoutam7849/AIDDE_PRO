# RetailAI Frontend

React (Vite) + Tailwind + React Router. Calls the backend API; in dev, Vite proxies `/api` to the backend.

## Run

```bash
npm install
npm run dev
```

Opens at **http://localhost:5173**. Start the backend first so API calls work.

## Build

```bash
npm run build
```

Output in `dist/`. For production with a different API origin, set `VITE_API_URL` when building.
