import { useEffect, useState } from 'react';
import { Tag } from 'lucide-react';
import * as api from '../../services/api';
import ProductCard from '../../components/ui/ProductCard';

export default function CustomerHome() {
  const [recommended, setRecommended] = useState([]);
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    api.getCustomerRecommendedProducts().then(setRecommended);
    api.getCustomerOffers().then(setOffers);
  }, []);

  const email = localStorage.getItem('retail_ai_email') || 'Customer';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back!</h1>
        <p className="text-gray-600 mt-1">Here’s what we picked for you.</p>
      </div>
      {offers.length > 0 && (
        <div className="bg-primary-50 border border-primary-100 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Tag className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-primary-900">Active offers</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {offers.slice(0, 3).map((o) => (
              <span
                key={o.id}
                className="px-4 py-2 rounded-xl bg-white border border-primary-200 text-sm font-medium text-primary-800"
              >
                {o.title}
              </span>
            ))}
          </div>
        </div>
      )}
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Recently recommended for you</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommended.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={() => {}} showAddButton={true} />
          ))}
        </div>
      </div>
    </div>
  );
}
