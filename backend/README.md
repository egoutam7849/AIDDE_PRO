# RetailAI Backend (Mock API)

Express server that serves REST endpoints with in-memory mock data. Replace with Spring Boot + MySQL + Python ML later.

## Run

```bash
npm install
npm run dev   # with --watch
# or
npm start
```

Runs at **http://localhost:3001** (or `PORT` env).

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | /api/auth/login | Login (body: email, password, role) |
| GET | /api/dashboard/stats | Dashboard stats |
| GET | /api/dashboard/monthly-sales | Monthly sales chart data |
| GET | /api/dashboard/customer-activity | Customer activity chart data |
| GET | /api/customers | Paginated customers (?page, limit, search) |
| GET | /api/customers/list | All customers (for dropdowns) |
| GET/POST/PUT/DELETE | /api/products, /api/products/:id | Products CRUD |
| GET | /api/transactions | Transactions (?dateFrom, dateTo) |
| GET | /api/segmentation | RFM segments |
| GET | /api/predictions/:customerId | Purchase probability |
| GET | /api/recommendations/:productId | Recommended products |
| GET/POST | /api/campaigns | Campaigns list / create |
| GET | /api/customer/offers | Customer offers |
| GET | /api/customer/recommended | Recommended products for customer |
| GET | /api/customer/purchases | Customer purchases |
| GET | /api/customer/profile | Profile (?email= or X-User-Email header) |
