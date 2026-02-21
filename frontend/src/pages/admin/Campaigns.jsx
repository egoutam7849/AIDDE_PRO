import { useEffect, useState } from 'react';
import { Megaphone } from 'lucide-react';
import * as api from '../../services/api';
import Table from '../../components/ui/Table';

const SEGMENTS = ['VIP', 'Loyal', 'At Risk', 'Lost'];

const campaignColumns = [
  { key: 'name', label: 'Campaign Name' },
  { key: 'targetSegment', label: 'Target Segment' },
  { key: 'discountPercent', label: 'Discount %', render: (v) => `${v}%` },
  { key: 'message', label: 'Message' },
  { key: 'sentAt', label: 'Sent', render: (v) => new Date(v).toLocaleString() },
];

export default function AdminCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', targetSegment: 'VIP', discountPercent: 10, message: '' });

  const load = () => api.getCampaigns().then(setCampaigns);
  useEffect(() => load(), []);

  const handleSubmit = (e) => {
    e.preventDefault();
    api.createCampaign(form).then(() => {
      load();
      setShowForm(false);
      setForm({ name: '', targetSegment: 'VIP', discountPercent: 10, message: '' });
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Campaign Manager</h1>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-700 transition-all shadow-md"
        >
          <Megaphone className="w-5 h-5" />
          New Campaign
        </button>
      </div>
      {showForm && (
        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Create campaign</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Target Segment</label>
              <select
                value={form.targetSegment}
                onChange={(e) => setForm((f) => ({ ...f, targetSegment: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none"
              >
                {SEGMENTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Discount %</label>
              <input
                type="number"
                min="0"
                max="100"
                value={form.discountPercent}
                onChange={(e) => setForm((f) => ({ ...f, discountPercent: parseInt(e.target.value, 10) || 0 }))}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                rows={3}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none"
                required
              />
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2.5 rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-700">
                Send Campaign
              </button>
            </div>
          </form>
        </div>
      )}
      <h2 className="text-lg font-semibold text-gray-800">Sent campaigns</h2>
      <Table columns={campaignColumns} data={campaigns} keyField="id" emptyMessage="No campaigns sent yet." />
    </div>
  );
}
