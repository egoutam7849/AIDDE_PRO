import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import * as api from '../../services/api';
import Table from '../../components/ui/Table';

const columns = (onEdit, onDelete) => [
  { key: 'id', label: 'Product ID' },
  { key: 'name', label: 'Product Name' },
  { key: 'price', label: 'Price', render: (v) => `$${Number(v).toFixed(2)}` },
  { key: 'category', label: 'Category' },
  { key: 'stock', label: 'Stock' },
  {
    key: 'id',
    label: 'Actions',
    render: (_, row) => (
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onEdit(row)}
          className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-primary-600 transition-all"
          aria-label="Edit"
        >
          <Pencil className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(row)}
          className="p-2 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all"
          aria-label="Delete"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    ),
  },
];

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [modal, setModal] = useState(null); // 'add' | { type: 'edit', product }

  const load = () => api.getProducts().then(setProducts);
  useEffect(() => load(), []);

  const handleDelete = (product) => {
    if (window.confirm(`Delete "${product.name}"?`)) {
      api.deleteProduct(product.id).then(load);
    }
  };

  const handleSave = (payload) => {
    if (modal?.type === 'edit') {
      api.updateProduct(modal.product.id, payload).then(() => {
        load();
        setModal(null);
      });
    } else {
      api.addProduct(payload).then(() => {
        load();
        setModal(null);
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Products</h1>
        <button
          type="button"
          onClick={() => setModal('add')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-700 transition-all shadow-md"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>
      <Table
        columns={columns(
          (row) => setModal({ type: 'edit', product: row }),
          handleDelete
        )}
        data={products}
        keyField="id"
        emptyMessage="No products yet. Add one to get started."
      />
      {(modal === 'add' || modal?.type === 'edit') && (
        <ProductModal
          product={modal?.type === 'edit' ? modal.product : null}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

function ProductModal({ product, onClose, onSave }) {
  const [name, setName] = useState(product?.name ?? '');
  const [price, setPrice] = useState(product?.price ?? '');
  const [category, setCategory] = useState(product?.category ?? '');
  const [stock, setStock] = useState(product?.stock ?? '');

  const submit = (e) => {
    e.preventDefault();
    onSave({ name, price: parseFloat(price), category, stock: parseInt(stock, 10) || 0 });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          {product ? 'Edit Product' : 'Add Product'}
        </h2>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
            <input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
            <input
              type="number"
              min="0"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-700"
            >
              {product ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
