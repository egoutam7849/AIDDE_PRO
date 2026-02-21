import { useEffect, useState } from 'react';
import * as api from '../../services/api';
import Table from '../../components/ui/Table';

const columns = [
  { key: 'id', label: 'Transaction ID' },
  { key: 'customerName', label: 'Customer' },
  { key: 'productName', label: 'Product' },
  { key: 'quantity', label: 'Quantity' },
  { key: 'purchaseDate', label: 'Purchase Date' },
  { key: 'amount', label: 'Amount', render: (v) => `$${Number(v).toFixed(2)}` },
];

export default function AdminTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const load = () => {
    api.getTransactions(dateFrom || undefined, dateTo || undefined).then(setTransactions);
  };

  useEffect(() => {
    load();
  }, [dateFrom, dateTo]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
      <div className="flex flex-wrap gap-4 items-end">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">From date</label>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">To date</label>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none"
          />
        </div>
        <button
          type="button"
          onClick={() => { setDateFrom(''); setDateTo(''); load(); }}
          className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 font-medium hover:bg-gray-50"
        >
          Clear filter
        </button>
      </div>
      <Table
        columns={columns}
        data={transactions}
        keyField="id"
        emptyMessage="No transactions found for the selected dates."
      />
    </div>
  );
}
