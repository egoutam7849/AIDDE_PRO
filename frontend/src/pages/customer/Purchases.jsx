import { useEffect, useState } from 'react';
import * as api from '../../services/api';
import Table from '../../components/ui/Table';

const columns = [
  { key: 'id', label: 'Order ID' },
  { key: 'productName', label: 'Product' },
  { key: 'quantity', label: 'Quantity' },
  { key: 'purchaseDate', label: 'Date' },
  { key: 'amount', label: 'Amount', render: (v) => `$${Number(v).toFixed(2)}` },
];

export default function CustomerPurchases() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.getCustomerPurchases().then(setData);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">My Purchases</h1>
      <Table columns={columns} data={data} keyField="id" emptyMessage="No purchases yet." />
    </div>
  );
}
