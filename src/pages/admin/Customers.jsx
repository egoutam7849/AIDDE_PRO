import { useEffect, useState } from 'react';
import * as api from '../../services/api';
import Table from '../../components/ui/Table';

const columns = [
  { key: 'id', label: 'Customer ID' },
  { key: 'country', label: 'Country' },
  { key: 'totalPurchases', label: 'Total Purchases' },
  { key: 'lastPurchaseDate', label: 'Last Purchase Date' },
  {
    key: 'status',
    label: 'Status',
    render: (val) => (
      <span
        className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
          val === 'Active' ? 'bg-green-100 text-green-800' :
          val === 'At Risk' ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-800'
        }`}
      >
        {val}
      </span>
    ),
  },
];

export default function AdminCustomers() {
  const [data, setData] = useState({ data: [], total: 0, page: 1, limit: 10 });
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const load = () => {
    api.getCustomers(page, 10, search).then(setData);
  };

  useEffect(() => {
    load();
  }, [page]);

  useEffect(() => {
    const t = setTimeout(() => {
      setPage(1);
      api.getCustomers(1, 10, search).then(setData);
    }, 300);
    return () => clearTimeout(t);
  }, [search]);

  const totalPages = Math.ceil(data.total / data.limit) || 1;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="search"
          placeholder="Search by ID, name, country, status..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 max-w-md px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none"
        />
      </div>
      <Table columns={columns} data={data.data} keyField="id" emptyMessage="No customers found." />
      {data.total > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing {(data.page - 1) * data.limit + 1}–{Math.min(data.page * data.limit, data.total)} of {data.total}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
