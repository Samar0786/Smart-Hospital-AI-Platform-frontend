import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getMyAppointments } from '../../api/appointmentApi';
import AppointmentCard from '../../components/cards/AppointmentCard';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';

export default function MyAppointments() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getMyAppointments();
        setAppointments(res.data.appointments || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="fade-in">
      <h1 className="text-2xl font-bold text-text-primary mb-2">My Appointments</h1>
      <p className="text-text-secondary mb-6">
        {user.role === 'patient' ? 'Your booked appointments' : 'Appointments assigned to you'}
      </p>

      {appointments.length === 0 ? (
        <EmptyState icon="📅" title="No Appointments" message="You haven't booked any appointments yet." />
      ) : (
        <div className="space-y-3">
          {appointments.map((a) => (
            <AppointmentCard key={a._id} appointment={a} role={user.role} />
          ))}
        </div>
      )}
    </div>
  );
}
