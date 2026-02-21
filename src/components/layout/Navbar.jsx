import { Search, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ onSearch, searchPlaceholder = 'Search...' }) {
  const navigate = useNavigate();
  const email = localStorage.getItem('retail_ai_email') || 'user@example.com';
  const role = localStorage.getItem('retail_ai_role') || 'Customer';

  const handleLogout = () => {
    localStorage.removeItem('retail_ai_email');
    localStorage.removeItem('retail_ai_role');
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-gray-200 shadow-sm">
      <div className="flex items-center justify-between gap-4 px-4 py-3 lg:pl-[calc(16rem+1rem)] lg:pr-6">
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="search"
              placeholder={searchPlaceholder}
              onChange={(e) => onSearch?.(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50">
            <User className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">{email}</span>
            <span className="text-xs px-2 py-0.5 rounded-lg bg-primary-100 text-primary-700 font-medium">
              {role}
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
