import {
  LayoutDashboard,
  Users,
  Package,
  Receipt,
  PieChart,
  TrendingUp,
  Sparkles,
  Megaphone,
} from 'lucide-react';
import Sidebar from './Sidebar';

const adminItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/transactions', label: 'Transactions', icon: Receipt },
  { to: '/admin/segmentation', label: 'Segmentation', icon: PieChart },
  { to: '/admin/predictions', label: 'Predictions', icon: TrendingUp },
  { to: '/admin/recommendations', label: 'Recommendations', icon: Sparkles },
  { to: '/admin/campaigns', label: 'Campaign Manager', icon: Megaphone },
];

export default function AdminSidebar() {
  return <Sidebar items={adminItems} title="Admin" logoText="RetailAI Admin" />;
}
