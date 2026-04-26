import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AccessDenied() {
  const { user } = useAuth();
  const dashboardPath = user ? `/dashboard/${user.role}` : '/login';

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4 fade-in">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 rounded-full bg-red-50 flex items-center justify-center text-5xl mx-auto mb-6">
          🚫
        </div>
        <h1 className="text-3xl font-bold text-text-primary mb-3">Access Denied</h1>
        <p className="text-text-secondary mb-8">You don't have permission to view this page. Please contact an administrator if you believe this is an error.</p>
        <Link to={dashboardPath} className="btn-primary">Go to Dashboard</Link>
      </div>
    </div>
  );
}
