import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const navItems = {
  patient: [
    { to: '/dashboard/patient', label: 'Dashboard', icon: '🏠' },
    { to: '/appointments/book', label: 'Book Appointment', icon: '📅' },
    { to: '/appointments/my', label: 'My Appointments', icon: '📋' },
    { to: '/reports/my', label: 'My Reports', icon: '📊' },
  ],
  doctor: [
    { to: '/dashboard/doctor', label: 'Dashboard', icon: '🏠' },
    { to: '/appointments/create', label: 'Create Slots', icon: '🕐' },
    { to: '/appointments/my', label: 'Appointments', icon: '📋' },
    { to: '/predict', label: 'Predict Disease', icon: '🧬' },
    { to: '/reports/my', label: 'My Reports', icon: '📊' },
  ],
  admin: [
    { to: '/dashboard/admin', label: 'Dashboard', icon: '🏠' },
    { to: '/admin/users', label: 'All Users', icon: '👥' },
    { to: '/admin/appointments', label: 'All Appointments', icon: '📋' },
    { to: '/admin/reports', label: 'All Reports', icon: '📊' },
  ],
};

export default function Sidebar() {
  const { user } = useAuth();
  const items = navItems[user?.role] || [];

  return (
    <aside className="w-64 bg-sidebar min-h-[calc(100vh-4rem)] py-6 px-3 flex flex-col slide-in-left shrink-0">
      <div className="px-3 mb-6">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Navigation</p>
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to.includes('dashboard')}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 no-underline ${
                isActive
                  ? 'bg-sidebar-active text-white shadow-lg'
                  : 'text-slate-300 hover:bg-sidebar-hover hover:text-white'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 mt-auto pt-6 border-t border-slate-700">
        <p className="text-xs text-slate-500">SmartHospital AI</p>
        <p className="text-xs text-slate-600">v1.0.0</p>
      </div>
    </aside>
  );
}
