import { ShoppingCart } from 'lucide-react';

/**
 * Product card: image, name, price, optional Add button.
 */
export default function ProductCard({ product, onAdd, showAddButton = true }) {
  const { id, name, price, category, image } = product;

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all">
      <div className="aspect-square bg-gray-100 overflow-hidden">
        <img
          src={image || 'https://via.placeholder.com/200'}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <p className="text-xs font-medium text-primary-600 uppercase tracking-wide">{category}</p>
        <h3 className="mt-1 font-semibold text-gray-900 line-clamp-2">{name}</h3>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">${Number(price).toFixed(2)}</span>
          {showAddButton && (
            <button
              type="button"
              onClick={() => onAdd?.(product)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-all"
            >
              <ShoppingCart className="w-4 h-4" />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
