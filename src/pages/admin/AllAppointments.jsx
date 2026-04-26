import { useState, useEffect } from 'react';
import { getMyAppointments } from '../../api/appointmentApi';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';

export default function AllAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateFilter, setDateFilter] = useState('');

  useEffect(() => {
    getMyAppointments().then((res) => setAppointments(res.data.appointments || [])).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const filtered = dateFilter ? appointments.filter((a) => a.date === dateFilter) : appointments;
  const statusBadge = (status) => {
    const map = { booked: 'bg-blue-50 text-blue-700', completed: 'bg-emerald-50 text-emerald-700', cancelled: 'bg-red-50 text-red-700' };
    return <span className={`badge ${map[status] || ''}`}>{status}</span>;
  };

  return (
    <div className="fade-in">
      <h1 className="text-2xl font-bold text-text-primary mb-2">All Appointments</h1>
      <p className="text-text-secondary mb-6">System-wide appointment records</p>
      <div className="mb-6">
        <input type="date" className="input max-w-xs" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
        {dateFilter && <button onClick={() => setDateFilter('')} className="ml-2 text-sm text-primary cursor-pointer font-semibold">Clear</button>}
      </div>
      {filtered.length === 0 ? <EmptyState icon="📅" title="No Appointments" message="No appointments found." /> : (
        <div className="card-static overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-surface border-b border-border">
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Patient</th>
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Doctor</th>
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Date</th>
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Time</th>
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Status</th>
              </tr></thead>
              <tbody>
                {filtered.map((a) => (
                  <tr key={a._id} className="border-b border-border/50 hover:bg-surface/50 transition-colors">
                    <td className="px-5 py-3.5 font-medium">{a.patient_id?.name || 'N/A'}</td>
                    <td className="px-5 py-3.5">{a.doctor_id?.name || 'N/A'}</td>
                    <td className="px-5 py-3.5 text-text-secondary">{a.date}</td>
                    <td className="px-5 py-3.5 text-text-secondary">{a.time}</td>
                    <td className="px-5 py-3.5">{statusBadge(a.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
