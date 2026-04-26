import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getUsers } from '../../api/authApi';
import { getMyAppointments } from '../../api/appointmentApi';
import { getMyReports } from '../../api/predictionApi';
import StatCard from '../../components/common/StatCard';
import Loader from '../../components/common/Loader';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, doctors: 0, patients: 0, appointments: 0, reports: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, apptsRes, reportsRes] = await Promise.all([getUsers(), getMyAppointments(), getMyReports()]);
        const users = usersRes.data.users || [];
        setStats({
          users: users.length,
          doctors: users.filter((u) => u.role === 'doctor').length,
          patients: users.filter((u) => u.role === 'patient').length,
          appointments: (apptsRes.data.appointments || []).length,
          reports: (reportsRes.data.reports || []).length,
        });
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Admin Dashboard 🛡️</h1>
        <p className="text-text-secondary mt-1">System-wide overview</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <StatCard icon="👥" label="Total Users" value={stats.users} color="blue" delay={0} />
        <StatCard icon="🧑‍⚕️" label="Doctors" value={stats.doctors} color="teal" delay={100} />
        <StatCard icon="🧑" label="Patients" value={stats.patients} color="green" delay={200} />
        <StatCard icon="📅" label="Appointments" value={stats.appointments} color="purple" delay={300} />
        <StatCard icon="📊" label="Reports" value={stats.reports} color="amber" delay={400} />
      </div>
      <div className="flex flex-wrap gap-3">
        <Link to="/admin/users" className="btn-primary">👥 Manage Users</Link>
        <Link to="/admin/appointments" className="btn-secondary">📅 View Appointments</Link>
        <Link to="/admin/reports" className="btn-secondary">📊 View Reports</Link>
      </div>
    </div>
  );
}
