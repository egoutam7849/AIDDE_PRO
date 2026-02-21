import { useEffect, useState } from 'react';
import * as api from '../../services/api';
import ProductCard from '../../components/ui/ProductCard';

export default function CustomerRecommended() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.getCustomerRecommendedProducts().then(setProducts);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Recommended for you</h1>
      <p className="text-gray-600">Personalized picks based on your browsing and purchases.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={() => {}} showAddButton={true} />
        ))}
      </div>
      {products.length === 0 && (
        <p className="text-gray-500 py-8">No recommendations yet. Keep shopping!</p>
      )}
    </div>
  );
}
