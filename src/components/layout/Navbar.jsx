import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const dashboardPath = user ? `/dashboard/${user.role}` : '/';

  return (
    <nav className="h-16 bg-white border-b border-border flex items-center px-6 sticky top-0 z-40">
      <Link to={dashboardPath} className="flex items-center gap-2 no-underline">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
          H+
        </div>
        <span className="text-lg font-bold text-text-primary hidden sm:block">SmartHospital</span>
      </Link>

      <div className="flex-1" />

      {user && (
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-text-primary">{user.name}</p>
            <p className="text-xs text-text-secondary capitalize">{user.role}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
            {user.name?.[0]?.toUpperCase()}
          </div>
          <button onClick={handleLogout} className="btn-secondary text-sm py-2 px-3" id="logout-btn">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
