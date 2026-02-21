import { useEffect, useState } from 'react';
import { Tag, Copy } from 'lucide-react';
import * as api from '../../services/api';

export default function CustomerOffers() {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    api.getCustomerOffers().then(setOffers);
  }, []);

  const copyCode = (code) => {
    navigator.clipboard?.writeText(code);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Offers for you</h1>
      <p className="text-gray-600">Use these coupons at checkout.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary-50">
                <Tag className="w-6 h-6 text-primary-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900">{offer.title}</h3>
                <p className="text-sm text-gray-500 mt-1">Valid until {new Date(offer.validUntil).toLocaleDateString()}</p>
                <div className="mt-3 flex items-center gap-2">
                  <code className="px-3 py-1.5 rounded-lg bg-gray-100 text-sm font-mono text-gray-800">
                    {offer.code}
                  </code>
                  <button
                    type="button"
                    onClick={() => copyCode(offer.code)}
                    className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"
                    title="Copy code"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {offers.length === 0 && (
        <p className="text-gray-500 py-8">No active offers at the moment.</p>
      )}
    </div>
  );
}
