import { useEffect, useState } from 'react';
import * as api from '../../services/api';
import ProductCard from '../../components/ui/ProductCard';

export default function AdminRecommendations() {
  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [recommended, setRecommended] = useState([]);

  useEffect(() => {
    api.getProducts().then((list) => {
      setProducts(list);
      if (!selectedProductId && list[0]) setSelectedProductId(list[0].id);
    });
  }, []);

  useEffect(() => {
    if (selectedProductId) {
      api.getProductRecommendations(selectedProductId).then(setRecommended);
    }
  }, [selectedProductId]);

  const selectedProduct = products.find((p) => p.id === selectedProductId);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Recommendations</h1>
      <p className="text-gray-600">Customers who bought this also buy</p>
      <div className="flex flex-wrap gap-4 items-center">
        <label className="text-sm font-medium text-gray-700">Select product:</label>
        <select
          value={selectedProductId}
          onChange={(e) => setSelectedProductId(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none min-w-[200px]"
        >
          <option value="">Select product...</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>
      {selectedProduct && (
        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
          <p className="text-sm font-medium text-gray-500 mb-2">Selected: {selectedProduct.name}</p>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommended.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={() => {}} showAddButton={true} />
        ))}
      </div>
      {recommended.length === 0 && selectedProductId && (
        <p className="text-gray-500">No recommendations for this product.</p>
      )}
    </div>
  );
}
