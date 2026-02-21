import { NavLink } from 'react-router-dom';
import { X, Menu } from 'lucide-react';
import { useState } from 'react';

/**
 * Base sidebar - fixed vertical, responsive (collapsible on mobile).
 * items: [{ to, label, icon: IconComponent }]
 */
export default function Sidebar({ items, title = 'RetailAI', logoText = 'RetailAI' }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 p-2 rounded-xl bg-white shadow-md text-gray-600 hover:bg-gray-100 transition-all"
        aria-label="Open menu"
      >
        <Menu className="w-6 h-6" />
      </button>

      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 shadow-lg transform transition-transform duration-200 ease-out lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <span className="text-xl font-bold text-primary-600">{logoText}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-500"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {items.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`
                }
              >
                {Icon && <Icon className="w-5 h-5 shrink-0" />}
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {open && (
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-black/20"
          aria-label="Close overlay"
        />
      )}
    </>
  );
}
