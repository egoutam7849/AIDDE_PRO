import { useEffect, useState } from 'react';
import { Users, UserCheck, DollarSign, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../components/ui/StatCard';
import ChartCard from '../../components/ui/ChartCard';
import * as api from '../../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [monthlySales, setMonthlySales] = useState([]);
  const [activity, setActivity] = useState([]);

  useEffect(() => {
    api.getDashboardStats().then(setStats);
    api.getMonthlySales().then(setMonthlySales);
    api.getCustomerActivity().then(setActivity);
  }, []);

  if (!stats) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <div className="animate-pulse text-gray-500">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Customers" value={stats.totalCustomers} icon={Users} />
        <StatCard title="Active Customers" value={stats.activeCustomers} icon={UserCheck} />
        <StatCard title="Total Revenue" value={`$${stats.totalRevenue.toLocaleString()}`} icon={DollarSign} />
        <StatCard title="At-Risk Customers" value={stats.atRiskCustomers} icon={AlertTriangle} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Monthly Sales">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlySales}>
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb' }}
                formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']}
              />
              <Bar dataKey="sales" fill="#4f46e5" radius={[6, 6, 0, 0]} name="Sales" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Customer Activity">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={activity}>
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb' }} />
              <Line type="monotone" dataKey="active" stroke="#4f46e5" strokeWidth={2} name="Active" dot={{ r: 4 }} />
              <Line type="monotone" dataKey="new" stroke="#10b981" strokeWidth={2} name="New" dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
