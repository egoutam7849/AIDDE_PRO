/**
 * Analytics stat card: title, value, optional icon and subtitle.
 */
export default function StatCard({ title, value, icon: Icon, subtitle, trend }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-all border border-gray-100">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-gray-400">{subtitle}</p>}
          {trend && (
            <p className={`mt-2 text-sm font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% vs last month
            </p>
          )}
        </div>
        {Icon && (
          <div className="p-3 rounded-xl bg-primary-50 text-primary-600">
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>
    </div>
  );
}
