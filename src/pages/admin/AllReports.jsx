import { useState, useEffect } from 'react';
import { getMyReports } from '../../api/predictionApi';
import RiskBadge from '../../components/common/RiskBadge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';

export default function AllReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [diseaseFilter, setDiseaseFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');

  useEffect(() => {
    getMyReports().then((res) => setReports(res.data.reports || [])).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const filtered = reports
    .filter((r) => diseaseFilter === 'all' || r.disease === diseaseFilter)
    .filter((r) => riskFilter === 'all' || r.risk === riskFilter);

  return (
    <div className="fade-in">
      <h1 className="text-2xl font-bold text-text-primary mb-2">All Reports</h1>
      <p className="text-text-secondary mb-6">System-wide prediction reports</p>
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex gap-2">
          {['all', 'heart', 'liver', 'diabetes'].map((f) => (
            <button key={f} onClick={() => setDiseaseFilter(f)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer transition-all ${diseaseFilter === f ? 'bg-primary text-white' : 'bg-surface text-text-secondary hover:bg-border'}`}>{f}</button>
          ))}
        </div>
        <div className="flex gap-2">
          {['all', 'LOW RISK', 'MEDIUM RISK', 'HIGH RISK'].map((f) => (
            <button key={f} onClick={() => setRiskFilter(f)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${riskFilter === f ? 'bg-primary text-white' : 'bg-surface text-text-secondary hover:bg-border'}`}>{f === 'all' ? 'All Risk' : f}</button>
          ))}
        </div>
      </div>
      {filtered.length === 0 ? <EmptyState icon="📊" title="No Reports" message="No reports match the selected filters." /> : (
        <div className="card-static overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-surface border-b border-border">
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Patient</th>
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Doctor</th>
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Disease</th>
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Probability</th>
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Risk</th>
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Date</th>
              </tr></thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r._id} className="border-b border-border/50 hover:bg-surface/50 transition-colors">
                    <td className="px-5 py-3.5 font-medium">{r.patient_id?.name || 'N/A'}</td>
                    <td className="px-5 py-3.5">{r.doctor_id?.name || 'N/A'}</td>
                    <td className="px-5 py-3.5 capitalize">{r.disease}</td>
                    <td className="px-5 py-3.5 font-semibold">{(r.probability * 100).toFixed(1)}%</td>
                    <td className="px-5 py-3.5"><RiskBadge risk={r.risk} /></td>
                    <td className="px-5 py-3.5 text-text-secondary">{new Date(r.createdAt).toLocaleDateString()}</td>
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
