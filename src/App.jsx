import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminLayout from './components/layout/AdminLayout';
import CustomerLayout from './components/layout/CustomerLayout';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminCustomers from './pages/admin/Customers';
import AdminProducts from './pages/admin/Products';
import AdminTransactions from './pages/admin/Transactions';
import AdminSegmentation from './pages/admin/Segmentation';
import AdminPredictions from './pages/admin/Predictions';
import AdminRecommendations from './pages/admin/Recommendations';
import AdminCampaigns from './pages/admin/Campaigns';
import CustomerHome from './pages/customer/Home';
import CustomerPurchases from './pages/customer/Purchases';
import CustomerRecommended from './pages/customer/Recommended';
import CustomerOffers from './pages/customer/Offers';
import CustomerProfile from './pages/customer/Profile';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="transactions" element={<AdminTransactions />} />
          <Route path="segmentation" element={<AdminSegmentation />} />
          <Route path="predictions" element={<AdminPredictions />} />
          <Route path="recommendations" element={<AdminRecommendations />} />
          <Route path="campaigns" element={<AdminCampaigns />} />
        </Route>
        <Route
          path="/customer"
          element={
            <ProtectedRoute requiredRole="customer">
              <CustomerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/customer/home" replace />} />
          <Route path="home" element={<CustomerHome />} />
          <Route path="purchases" element={<CustomerPurchases />} />
          <Route path="recommended" element={<CustomerRecommended />} />
          <Route path="offers" element={<CustomerOffers />} />
          <Route path="profile" element={<CustomerProfile />} />
        </Route>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
