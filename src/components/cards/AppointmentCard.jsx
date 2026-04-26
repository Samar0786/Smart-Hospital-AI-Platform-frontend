export default function AppointmentCard({ appointment, role }) {
  const otherUser = role === 'patient' ? appointment.doctor_id : appointment.patient_id;

  const statusStyles = {
    booked: 'bg-blue-50 text-blue-700 border-blue-200',
    completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    cancelled: 'bg-red-50 text-red-700 border-red-200',
  };

  return (
    <div className="card-static p-5 flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
        {otherUser?.name?.[0] || '?'}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-text-primary truncate">
          {role === 'patient' ? 'Dr. ' : ''}{otherUser?.name || 'Unknown'}
        </h4>
        <p className="text-sm text-text-secondary">{otherUser?.email}</p>
      </div>
      <div className="flex items-center gap-3 text-sm">
        <span className="text-text-secondary flex items-center gap-1">
          📅 {appointment.date}
        </span>
        <span className="text-text-secondary flex items-center gap-1">
          🕐 {appointment.time}
        </span>
      </div>
      <span className={`badge border ${statusStyles[appointment.status] || statusStyles.booked}`}>
        {appointment.status}
      </span>
    </div>
  );
}
