import { Home, ShoppingBag, Sparkles, Tag, User } from 'lucide-react';
import Sidebar from './Sidebar';

const customerItems = [
  { to: '/customer/home', label: 'Home', icon: Home },
  { to: '/customer/purchases', label: 'My Purchases', icon: ShoppingBag },
  { to: '/customer/recommended', label: 'Recommended Products', icon: Sparkles },
  { to: '/customer/offers', label: 'Offers For You', icon: Tag },
  { to: '/customer/profile', label: 'Profile', icon: User },
];

export default function CustomerSidebar() {
  return <Sidebar items={customerItems} title="Customer" logoText="RetailAI" />;
}
