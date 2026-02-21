import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Crown, Heart, AlertTriangle, UserX } from 'lucide-react';
import StatCard from '../../components/ui/StatCard';
import ChartCard from '../../components/ui/ChartCard';
import * as api from '../../services/api';

const SEGMENT_ICONS = { vip: Crown, loyal: Heart, atRisk: AlertTriangle, lost: UserX };
const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#6b7280'];

export default function AdminSegmentation() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.getSegmentation().then(setData);
  }, []);

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <div className="animate-pulse text-gray-500">Loading segmentation...</div>
      </div>
    );
  }

  const { segments, labels } = data;
  const total = Object.values(segments).reduce((a, b) => a + b, 0);
  const pieData = Object.entries(segments).map(([key, value], i) => ({
    name: labels[key] || key,
    value,
    color: COLORS[i],
  }));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Segmentation (RFM)</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(segments).map(([key, value], i) => {
          const Icon = SEGMENT_ICONS[key];
          return (
            <StatCard
              key={key}
              title={labels[key] || key}
              value={value}
              icon={Icon}
              subtitle={total ? `${Math.round((value / total) * 100)}% of customers` : null}
            />
          );
        })}
      </div>
      <ChartCard title="Customer distribution" className="max-w-2xl">
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {pieData.map((entry, index) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [value, 'Customers']} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
