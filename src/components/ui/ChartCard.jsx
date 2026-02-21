/**
 * Wrapper for charts: white card with title.
 */
export default function ChartCard({ title, children, className = '' }) {
  return (
    <div className={`bg-white rounded-2xl shadow-md p-6 border border-gray-100 ${className}`}>
      {title && <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>}
      <div className="min-h-[240px]">{children}</div>
    </div>
  );
}
