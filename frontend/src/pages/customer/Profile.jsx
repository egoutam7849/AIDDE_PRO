import { useEffect, useState } from 'react';
import { User, Mail, MapPin, ShoppingBag, Award } from 'lucide-react';
import * as api from '../../services/api';

export default function CustomerProfile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.getCustomerProfile().then(setProfile);
  }, []);

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <div className="animate-pulse text-gray-500">Loading profile...</div>
      </div>
    );
  }

  const statusColor = {
    VIP: 'bg-amber-100 text-amber-800',
    Loyal: 'bg-green-100 text-green-800',
    'At Risk': 'bg-amber-100 text-amber-800',
    Lost: 'bg-gray-100 text-gray-800',
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
      <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 max-w-2xl">
        <div className="flex items-center gap-6 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-primary-100 flex items-center justify-center">
            <User className="w-8 h-8 text-primary-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{profile.name}</h2>
            <span className={`inline-block mt-1 px-3 py-1 rounded-lg text-sm font-medium ${statusColor[profile.loyaltyStatus] || 'bg-gray-100 text-gray-800'}`}>
              {profile.loyaltyStatus}
            </span>
          </div>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50">
            <Mail className="w-5 h-5 text-gray-500" />
            <div>
              <dt className="text-xs font-medium text-gray-500">Email</dt>
              <dd className="text-gray-900 font-medium">{profile.email}</dd>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50">
            <MapPin className="w-5 h-5 text-gray-500" />
            <div>
              <dt className="text-xs font-medium text-gray-500">Country</dt>
              <dd className="text-gray-900 font-medium">{profile.country}</dd>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50">
            <ShoppingBag className="w-5 h-5 text-gray-500" />
            <div>
              <dt className="text-xs font-medium text-gray-500">Total purchases</dt>
              <dd className="text-gray-900 font-medium">{profile.totalPurchases}</dd>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50">
            <Award className="w-5 h-5 text-gray-500" />
            <div>
              <dt className="text-xs font-medium text-gray-500">Loyalty status</dt>
              <dd className="text-gray-900 font-medium">{profile.loyaltyStatus}</dd>
            </div>
          </div>
        </dl>
      </div>
    </div>
  );
}
