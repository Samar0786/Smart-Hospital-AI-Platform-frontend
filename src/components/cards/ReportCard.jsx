import RiskBadge from '../common/RiskBadge';

export default function ReportCard({ report, role }) {
  const diseaseIcons = { heart: '❤️', liver: '🫁', diabetes: '🩸' };
  const otherUser = role === 'patient' ? report.doctor_id : report.patient_id;

  return (
    <div className="card-static p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{diseaseIcons[report.disease] || '🏥'}</span>
          <div>
            <h4 className="font-semibold text-text-primary capitalize">{report.disease} Disease Prediction</h4>
            <p className="text-xs text-text-secondary">
              {role === 'patient' ? `Dr. ${otherUser?.name || 'Unknown'}` : `Patient: ${otherUser?.name || 'Unknown'}`}
            </p>
          </div>
        </div>
        <RiskBadge risk={report.risk} />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="bg-surface rounded-lg p-3">
          <p className="text-xs text-text-secondary">Prediction</p>
          <p className="text-lg font-bold text-text-primary">{report.prediction === 1 ? 'Positive' : 'Negative'}</p>
        </div>
        <div className="bg-surface rounded-lg p-3">
          <p className="text-xs text-text-secondary">Probability</p>
          <p className="text-lg font-bold text-text-primary">{(report.probability * 100).toFixed(1)}%</p>
        </div>
      </div>

      {report.doctor_notes && (
        <div className="mb-2">
          <p className="text-xs font-semibold text-text-secondary mb-1">Doctor Notes</p>
          <p className="text-sm text-text-primary bg-surface rounded-lg p-3">{report.doctor_notes}</p>
        </div>
      )}

      {report.prescription && (
        <div>
          <p className="text-xs font-semibold text-text-secondary mb-1">Prescription</p>
          <p className="text-sm text-text-primary bg-surface rounded-lg p-3">{report.prescription}</p>
        </div>
      )}

      <p className="text-xs text-text-muted mt-3">
        {new Date(report.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
      </p>
    </div>
  );
}
