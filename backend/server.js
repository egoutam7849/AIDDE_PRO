import express from 'express';
import cors from 'cors';
import { customers } from './data/customers.js';
import { products as productsInitial } from './data/products.js';
import { transactions } from './data/transactions.js';
import { segmentation, segmentLabels } from './data/segmentation.js';
import { monthlySales } from './data/monthlySales.js';
import { customerActivity } from './data/customerActivity.js';
import { productRecommendations } from './data/recommendations.js';
import { campaigns as campaignsInitial } from './data/campaigns.js';
import { customerOffers } from './data/offers.js';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Mutable state for products and campaigns (in-memory mock)
let productsState = [...productsInitial];
let campaignsState = [...campaignsInitial];

// Auth
app.post('/api/auth/login', (req, res) => {
  const { email, password, role } = req.body;
  res.json({ success: true, role: role || 'Customer', email: email || '' });
});

// Dashboard
app.get('/api/dashboard/stats', (req, res) => {
  const activeCustomers = customers.filter((c) => c.status === 'Active').length;
  const atRisk = customers.filter((c) => c.status === 'At Risk').length;
  const totalRevenue = transactions.reduce((sum, t) => sum + t.amount, 0);
  res.json({
    totalCustomers: customers.length,
    activeCustomers,
    totalRevenue: Math.round(totalRevenue * 100) / 100,
    atRiskCustomers: atRisk,
  });
});

app.get('/api/dashboard/monthly-sales', (req, res) => res.json(monthlySales));
app.get('/api/dashboard/customer-activity', (req, res) => res.json(customerActivity));

// Customers
app.get('/api/customers', (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const search = (req.query.search || '').toLowerCase();
  let list = [...customers];
  if (search) {
    list = list.filter(
      (c) =>
        c.id.toLowerCase().includes(search) ||
        c.name.toLowerCase().includes(search) ||
        c.country.toLowerCase().includes(search) ||
        c.status.toLowerCase().includes(search)
    );
  }
  const total = list.length;
  const start = (page - 1) * limit;
  res.json({ data: list.slice(start, start + limit), total, page, limit });
});

app.get('/api/customers/list', (req, res) => res.json(customers));

// Products
app.get('/api/products', (req, res) => res.json(productsState));

app.post('/api/products', (req, res) => {
  const product = req.body;
  const newProduct = {
    id: `P${String(productsState.length + 1).padStart(3, '0')}`,
    ...product,
    stock: product.stock ?? 0,
  };
  productsState.push(newProduct);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const idx = productsState.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Product not found' });
  productsState[idx] = { ...productsState[idx], ...req.body };
  res.json(productsState[idx]);
});

app.delete('/api/products/:id', (req, res) => {
  productsState = productsState.filter((p) => p.id !== req.params.id);
  res.json({ success: true });
});

// Transactions
app.get('/api/transactions', (req, res) => {
  let list = [...transactions];
  const dateFrom = req.query.dateFrom;
  const dateTo = req.query.dateTo;
  if (dateFrom) list = list.filter((t) => new Date(t.purchaseDate) >= new Date(dateFrom));
  if (dateTo) list = list.filter((t) => new Date(t.purchaseDate) <= new Date(dateTo));
  res.json(list);
});

// Segmentation
app.get('/api/segmentation', (req, res) => {
  res.json({ segments: segmentation, labels: segmentLabels });
});

// Predictions
app.get('/api/predictions/:customerId', (req, res) => {
  const customerId = req.params.customerId;
  const customer = customers.find((c) => c.id === customerId);
  let probability = 50;
  if (customer) {
    if (customer.segment === 'VIP') probability = 85 + Math.floor(Math.random() * 10);
    else if (customer.segment === 'Loyal') probability = 70 + Math.floor(Math.random() * 15);
    else if (customer.segment === 'At Risk') probability = 40 + Math.floor(Math.random() * 25);
    else probability = 15 + Math.floor(Math.random() * 20);
  } else {
    probability = 30 + Math.floor(Math.random() * 40);
  }
  const status = probability >= 70 ? 'High' : probability >= 40 ? 'Medium' : 'Low';
  res.json({ customerId, probability, status, customerName: customer?.name });
});

// Recommendations
app.get('/api/recommendations/:productId', (req, res) => {
  const recommendedIds = productRecommendations[req.params.productId] || [];
  const recommended = recommendedIds
    .map((id) => productsState.find((p) => p.id === id))
    .filter(Boolean);
  res.json(recommended);
});

// Campaigns
app.get('/api/campaigns', (req, res) => res.json(campaignsState));

app.post('/api/campaigns', (req, res) => {
  const campaign = {
    id: campaignsState.length + 1,
    ...req.body,
    sentAt: new Date().toISOString(),
  };
  campaignsState.push(campaign);
  res.status(201).json(campaign);
});

// Customer panel
app.get('/api/customer/offers', (req, res) => res.json(customerOffers));

app.get('/api/customer/recommended', (req, res) => {
  res.json(productsState.slice(0, 6));
});

app.get('/api/customer/purchases', (req, res) => {
  res.json(transactions.slice(0, 8));
});

app.get('/api/customer/profile', (req, res) => {
  const email = req.query.email || req.headers['x-user-email'] || '';
  const customer = customers.find((c) => c.email === email) || customers[0];
  res.json({
    name: customer.name,
    email: customer.email,
    country: customer.country,
    totalPurchases: customer.totalPurchases,
    loyaltyStatus: customer.segment,
  });
});

app.listen(PORT, () => {
  console.log(`RetailAI API running at http://localhost:${PORT}`);
});
