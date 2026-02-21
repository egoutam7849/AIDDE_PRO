/**
 * API service - calls backend REST API.
 * In dev, Vite proxies /api to backend (see vite.config.js).
 * In production, set VITE_API_URL to your backend origin if different.
 */

import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});

// Auth
export const login = async (email, password, role) => {
  const { data } = await api.post('/api/auth/login', { email, password, role });
  return data;
};

export const getCurrentUser = () => {
  const role = localStorage.getItem('retail_ai_role');
  const email = localStorage.getItem('retail_ai_email');
  return role && email ? { email, role } : null;
};

// Dashboard
export const getDashboardStats = () => api.get('/api/dashboard/stats').then((r) => r.data);
export const getMonthlySales = () => api.get('/api/dashboard/monthly-sales').then((r) => r.data);
export const getCustomerActivity = () => api.get('/api/dashboard/customer-activity').then((r) => r.data);

// Customers
export const getCustomers = (page = 1, limit = 10, search = '') =>
  api.get('/api/customers', { params: { page, limit, search } }).then((r) => r.data);

export const getCustomersList = () => api.get('/api/customers/list').then((r) => r.data);

// Products
export const getProducts = () => api.get('/api/products').then((r) => r.data);
export const addProduct = (product) => api.post('/api/products', product).then((r) => r.data);
export const updateProduct = (id, updates) => api.put(`/api/products/${id}`, updates).then((r) => r.data);
export const deleteProduct = (id) => api.delete(`/api/products/${id}`).then((r) => r.data);

// Transactions
export const getTransactions = (dateFrom, dateTo) =>
  api.get('/api/transactions', { params: { dateFrom, dateTo } }).then((r) => r.data);

// Segmentation
export const getSegmentation = () => api.get('/api/segmentation').then((r) => r.data);

// Predictions
export const getPurchasePrediction = (customerId) =>
  api.get(`/api/predictions/${customerId}`).then((r) => r.data);

// Recommendations
export const getProductRecommendations = (productId) =>
  api.get(`/api/recommendations/${productId}`).then((r) => r.data);

// Campaigns
export const getCampaigns = () => api.get('/api/campaigns').then((r) => r.data);
export const createCampaign = (campaign) => api.post('/api/campaigns', campaign).then((r) => r.data);

// Customer panel
export const getCustomerOffers = () => api.get('/api/customer/offers').then((r) => r.data);
export const getCustomerRecommendedProducts = () => api.get('/api/customer/recommended').then((r) => r.data);
export const getCustomerPurchases = () => api.get('/api/customer/purchases').then((r) => r.data);
export const getCustomerProfile = () => {
  const email = localStorage.getItem('retail_ai_email');
  return api.get('/api/customer/profile', { params: { email } }).then((r) => r.data);
};

export default {
  login,
  getCurrentUser,
  getDashboardStats,
  getMonthlySales,
  getCustomerActivity,
  getCustomers,
  getCustomersList,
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
