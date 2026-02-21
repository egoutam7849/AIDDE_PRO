import { Outlet } from 'react-router-dom';
import CustomerSidebar from './CustomerSidebar';
import Navbar from './Navbar';

export default function CustomerLayout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <CustomerSidebar />
      <div className="lg:pl-64">
        <Navbar searchPlaceholder="Search products..." />
        <main className="p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
