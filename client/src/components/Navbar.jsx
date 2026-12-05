import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Wallet, LogOut, LayoutDashboard, ListOrdered } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = (path) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
      location.pathname === path
        ? 'bg-indigo-600 text-white'
        : 'text-slate-600 hover:bg-slate-100'
    }`;

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center gap-2 font-bold text-lg text-slate-900">
          <span className="p-2 rounded-lg bg-indigo-600 text-white">
            <Wallet className="w-4 h-4" />
          </span>
          <span>FinTrack</span>
        </Link>

        {user && (
          <nav className="flex items-center gap-2">
            <Link to="/dashboard" className={navLinkClass('/dashboard')}>
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
            <Link to="/expenses" className={navLinkClass('/expenses')}>
              <ListOrdered className="w-4 h-4" />
              <span className="hidden sm:inline">Transactions</span>
            </Link>
            <div className="h-5 w-px bg-slate-200 mx-1" />
            <span className="text-sm text-slate-600 hidden md:inline">
              {user.name}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50 transition cursor-pointer"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}