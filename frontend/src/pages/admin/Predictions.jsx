import { useState, useEffect } from 'react';
import { TrendingUp } from 'lucide-react';
import * as api from '../../services/api';

export default function AdminPredictions() {
  const [customers, setCustomers] = useState([]);
  const [customerId, setCustomerId] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.getCustomersList().then(setCustomers);
  }, []);

  const handlePredict = (e) => {
    e.preventDefault();
    if (!customerId.trim()) return;
    setLoading(true);
    setResult(null);
    api.getPurchasePrediction(customerId.trim()).then((res) => {
      setResult(res);
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  const badgeClass = {
    High: 'bg-green-100 text-green-800',
    Medium: 'bg-amber-100 text-amber-800',
    Low: 'bg-red-100 text-red-800',
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Purchase Prediction</h1>
      <p className="text-gray-600">Simulate ML-based purchase probability for a customer.</p>
      <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 max-w-lg">
        <form onSubmit={handlePredict} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Customer ID</label>
            <select
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none"
            >
              <option value="">Select customer...</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>{c.id} – {c.name}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2.5 rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-700 disabled:opacity-50 transition-all"
          >
            {loading ? 'Predicting...' : 'Get prediction'}
          </button>
        </form>
      </div>
      {result && (
        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 max-w-lg flex items-center gap-6">
          <div className="p-4 rounded-2xl bg-primary-50">
            <TrendingUp className="w-10 h-10 text-primary-600" />
          </div>
          <div>
            {result.customerName && <p className="text-sm text-gray-500">{result.customerName}</p>}
            <p className="text-3xl font-bold text-gray-900 mt-1">
              Purchase Probability: <span className="text-primary-600">{result.probability}%</span>
            </p>
            <span className={`inline-block mt-2 px-3 py-1 rounded-lg text-sm font-medium ${badgeClass[result.status] || 'bg-gray-100 text-gray-800'}`}>
              {result.status}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
