/**
 * Mock API service - returns promises with data from /data.
 * Replace with axios calls to Spring Boot when backend is ready.
 */

import {
  customers,
  products,
  transactions,
  segmentation,
  segmentLabels,
  monthlySales,
  customerActivity,
  productRecommendations,
  campaigns,
  customerOffers,
} from '../data';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Simulate network delay
const simulate = async (data) => {
  await delay(300);
  return data;
};

// Auth
export const login = async (email, password, role) => {
  await delay(400);
  return { success: true, role, email };
};

export const getCurrentUser = () => {
  const role = localStorage.getItem('retail_ai_role');
  const email = localStorage.getItem('retail_ai_email');
  return role && email ? { email, role } : null;
};

// Dashboard stats
export const getDashboardStats = async () => {
  const activeCustomers = customers.filter((c) => c.status === 'Active').length;
  const atRisk = customers.filter((c) => c.status === 'At Risk').length;
  const totalRevenue = transactions.reduce((sum, t) => sum + t.amount, 0);
  return simulate({
    totalCustomers: customers.length,
    activeCustomers,
    totalRevenue: Math.round(totalRevenue * 100) / 100,
    atRiskCustomers: atRisk,
  });
};

export const getMonthlySales = async () => simulate(monthlySales);
export const getCustomerActivity = async () => simulate(customerActivity);

// Customers
export const getCustomers = async (page = 1, limit = 10, search = '') => {
  let list = [...customers];
  if (search) {
    const s = search.toLowerCase();
    list = list.filter(
      (c) =>
        c.id.toLowerCase().includes(s) ||
        c.name.toLowerCase().includes(s) ||
        c.country.toLowerCase().includes(s) ||
        c.status.toLowerCase().includes(s)
    );
  }
  const total = list.length;
  const start = (page - 1) * limit;
  const data = list.slice(start, start + limit);
  return simulate({ data, total, page, limit });
};

// Products
let productsState = [...products];
export const getProducts = async () => simulate(productsState);
export const addProduct = async (product) => {
  const newProduct = {
    id: `P${String(productsState.length + 1).padStart(3, '0')}`,
    ...product,
    stock: product.stock ?? 0,
  };
  productsState.push(newProduct);
  return simulate(newProduct);
};
export const updateProduct = async (id, updates) => {
  const idx = productsState.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error('Product not found');
  productsState[idx] = { ...productsState[idx], ...updates };
  return simulate(productsState[idx]);
};
export const deleteProduct = async (id) => {
  productsState = productsState.filter((p) => p.id !== id);
  return simulate({ success: true });
};

// Transactions
export const getTransactions = async (dateFrom, dateTo) => {
  let list = [...transactions];
  if (dateFrom) {
    list = list.filter((t) => new Date(t.purchaseDate) >= new Date(dateFrom));
  }
  if (dateTo) {
    list = list.filter((t) => new Date(t.purchaseDate) <= new Date(dateTo));
  }
  return simulate(list);
};

// Segmentation
export const getSegmentation = async () =>
  simulate({ segments: segmentation, labels: segmentLabels });

// Predictions - mock ML result by customer id
export const getPurchasePrediction = async (customerId) => {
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
  return simulate({ customerId, probability, status, customerName: customer?.name });
};

// Recommendations (admin: "customers who bought this also buy")
export const getProductRecommendations = async (productId) => {
  const recommendedIds = productRecommendations[productId] || [];
  const recommended = recommendedIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);
  return simulate(recommended);
};

// Campaigns
let campaignsState = [...campaigns];
export const getCampaigns = async () => simulate(campaignsState);
export const createCampaign = async (campaign) => {
  const newCampaign = {
    id: campaignsState.length + 1,
    ...campaign,
    sentAt: new Date().toISOString(),
  };
  campaignsState.push(newCampaign);
  return simulate(newCampaign);
};

// Customer panel
export const getCustomerOffers = async () => simulate(customerOffers);
export const getCustomerRecommendedProducts = async () => {
  // For logged-in customer, return first 6 products as "personalized"
  return simulate(products.slice(0, 6));
};
export const getCustomerPurchases = async () => simulate(transactions.slice(0, 8));
export const getCustomerProfile = async () => {
  const email = localStorage.getItem('retail_ai_email');
  const customer = customers.find((c) => c.email === email) || customers[0];
  return simulate({
    name: customer.name,
    email: customer.email,
    country: customer.country,
    totalPurchases: customer.totalPurchases,
    loyaltyStatus: customer.segment,
  });
};

export default {
  login,
  getCurrentUser,
  getDashboardStats,
  getMonthlySales,
  getCustomerActivity,
  getCustomers,
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  getTransactions,
  getSegmentation,
  getPurchasePrediction,
  getProductRecommendations,
  getCampaigns,
  createCampaign,
  getCustomerOffers,
  getCustomerRecommendedProducts,
  getCustomerPurchases,
  getCustomerProfile,
};
