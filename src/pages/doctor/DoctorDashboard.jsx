import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getMyAppointments } from '../../api/appointmentApi';
import { getMyReports } from '../../api/predictionApi';
import StatCard from '../../components/common/StatCard';
import AppointmentCard from '../../components/cards/AppointmentCard';
import Loader from '../../components/common/Loader';

export default function DoctorDashboard() {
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
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader />;

  const todayStr = new Date().toISOString().split('T')[0];
  const todayAppts = appointments.filter((a) => a.date === todayStr);
  const uniquePatients = new Set(appointments.map((a) => a.patient_id?._id || a.patient_id)).size;

  return (
    <div className="fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Welcome, Dr. {user.name} 🩺</h1>
        <p className="text-text-secondary mt-1">Your practice overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon="📅" label="Today's Appointments" value={todayAppts.length} color="blue" delay={0} />
        <StatCard icon="👥" label="Total Patients" value={uniquePatients} color="green" delay={100} />
        <StatCard icon="📊" label="Reports Created" value={reports.length} color="purple" delay={200} />
        <StatCard icon="📋" label="Total Appointments" value={appointments.length} color="amber" delay={300} />
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <Link to="/appointments/create" className="btn-primary">🕐 Create Slots</Link>
        <Link to="/predict" className="btn-primary">🧬 Predict Disease</Link>
        <Link to="/appointments/my" className="btn-secondary">📋 View Appointments</Link>
        <Link to="/reports/my" className="btn-secondary">📊 View Reports</Link>
      </div>

      <div>
        <h2 className="text-lg font-bold text-text-primary mb-4">Today's Appointments</h2>
        {todayAppts.length === 0 ? (
          <p className="text-sm text-text-secondary bg-surface rounded-xl p-4">No appointments scheduled for today.</p>
        ) : (
          <div className="space-y-3">
            {todayAppts.map((a) => (
              <AppointmentCard key={a._id} appointment={a} role="doctor" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
