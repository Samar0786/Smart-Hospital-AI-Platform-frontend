import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getMyAppointments } from '../../api/appointmentApi';
import { getMyReports } from '../../api/predictionApi';
import StatCard from '../../components/common/StatCard';
import AppointmentCard from '../../components/cards/AppointmentCard';
import ReportCard from '../../components/cards/ReportCard';
import Loader from '../../components/common/Loader';

export default function PatientDashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [apptRes, reportRes] = await Promise.all([getMyAppointments(), getMyReports()]);
        setAppointments(apptRes.data.appointments || []);
        setReports(reportRes.data.reports || []);
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader />;

  const upcomingCount = appointments.filter((a) => a.status === 'booked').length;
  const highRiskCount = reports.filter((r) => r.risk === 'HIGH RISK').length;
  const latestRisk = reports[0]?.risk || 'No reports yet';

  return (
    <div className="fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Welcome back, {user.name} 👋</h1>
        <p className="text-text-secondary mt-1">Here's your health overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon="📅" label="Upcoming Appointments" value={upcomingCount} color="blue" delay={0} />
        <StatCard icon="📊" label="Total Reports" value={reports.length} color="purple" delay={100} />
        <StatCard icon="⚠️" label="High Risk Alerts" value={highRiskCount} color="rose" delay={200} />
        <StatCard icon="💊" label="Latest Assessment" value={latestRisk} color="teal" delay={300} />
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <Link to="/appointments/book" className="btn-primary">📅 Book Appointment</Link>
        <Link to="/reports/my" className="btn-secondary">📊 View Reports</Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-lg font-bold text-text-primary mb-4">Recent Appointments</h2>
          <div className="space-y-3">
            {appointments.length === 0 ? (
              <p className="text-sm text-text-secondary">No appointments yet.</p>
            ) : (
              appointments.slice(0, 3).map((a) => (
                <AppointmentCard key={a._id} appointment={a} role="patient" />
              ))
            )}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-text-primary mb-4">Recent Reports</h2>
          <div className="space-y-3">
            {reports.length === 0 ? (
              <p className="text-sm text-text-secondary">No reports yet.</p>
            ) : (
              reports.slice(0, 3).map((r) => (
                <ReportCard key={r._id} report={r} role="patient" />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
