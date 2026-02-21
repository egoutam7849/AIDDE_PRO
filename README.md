# RetailAI – Predictive Analytics for Personalized Retail Marketing

A production-style web app that simulates an intelligent retail platform: customer analytics, segmentation, purchase prediction, product recommendations, and personalized campaigns.

## Tech Stack

- **Frontend:** React (Vite), JSX, Tailwind CSS, React Router DOM, Axios, Recharts, Lucide React
- **Backend:** Mock REST API (see `src/services/api.js` and `src/data/`) — ready to swap for Spring Boot + MySQL + Python ML

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Log in with any email/password and choose **Admin** or **Customer**.

## Routes

| Route | Description |
|-------|-------------|
| `/login` | Login (email, password, role: Admin / Customer) |
| `/admin/dashboard` | Analytics cards + monthly sales & activity charts |
| `/admin/customers` | Customer table with search & pagination |
| `/admin/products` | Products table + Add/Edit/Delete (UI) |
| `/admin/transactions` | Transactions with date filter |
| `/admin/segmentation` | RFM segments + pie chart |
| `/admin/predictions` | Purchase probability by customer ID |
| `/admin/recommendations` | “Customers who bought this also buy” |
| `/admin/campaigns` | Create campaigns by segment, list sent |
| `/customer/home` | Welcome, recommended products, offers banner |
| `/customer/purchases` | My orders table |
| `/customer/recommended` | Personalized product grid |
| `/customer/offers` | Coupons list |
| `/customer/profile` | Name, email, country, loyalty |

## Project Structure

```
src/
  data/           # Mock JSON data (customers, products, transactions, etc.)
  services/
    api.js        # Mock API — replace with axios calls to Spring Boot later
  components/
    layout/       # Sidebar, AdminSidebar, CustomerSidebar, Navbar, AdminLayout, CustomerLayout
    ui/           # StatCard, ChartCard, Table, ProductCard
    auth/         # ProtectedRoute
  pages/
    Login.jsx
    admin/        # Dashboard, Customers, Products, Transactions, Segmentation, Predictions, Recommendations, Campaigns
    customer/     # Home, Purchases, Recommended, Offers, Profile
  App.jsx
  main.jsx
  index.css
```

## Connecting a Real Backend

- Point `src/services/api.js` to your Spring Boot base URL (e.g. `axios.get('/api/customers')`).
- Keep the same function names and return shapes so existing pages keep working.
- Use the same route names for Spring Boot REST controllers.
