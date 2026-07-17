import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { extractErrorMessage } from '../../utils';

interface NavbarProps {
  taskStats?: { total: number; completed: number };
}

export const Navbar: React.FC<NavbarProps> = ({ taskStats }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      navigate('/', { replace: true });
    } catch (err) {
      toast.error(extractErrorMessage(err));
    } finally {
      setIsLoggingOut(false);
    }
  };

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  return (
    <header className="sticky top-0 z-40 glass border-b border-slate-700/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <Link to="/dashboard" className="flex items-center gap-2 group" id="navbar-logo">
            <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <span className="font-semibold text-slate-100 text-sm group-hover:text-indigo-300 transition-colors">
              TaskFlow
            </span>
          </Link>

          {taskStats && (
            <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 glass-light rounded-full text-xs">
              <span className="text-slate-400">
                <span className="text-slate-200 font-medium">{taskStats.completed}</span>/{taskStats.total} done
              </span>
              <div className="w-16 h-1 rounded-full bg-slate-700">
                <div
                  className="h-full rounded-full gradient-primary transition-all duration-500"
                  style={{ width: taskStats.total ? `${(taskStats.completed / taskStats.total) * 100}%` : '0%' }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full gradient-primary flex items-center justify-center text-xs font-semibold text-white">
                {initials}
              </div>
              <span className="hidden sm:block text-xs text-slate-400 font-medium">{user?.name}</span>
            </div>

            <button
              id="logout-btn"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="btn-secondary !px-3 !py-1.5 !text-xs"
            >
              {isLoggingOut ? (
                <span className="spinner !w-3.5 !h-3.5 !border" />
              ) : (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              )}
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
