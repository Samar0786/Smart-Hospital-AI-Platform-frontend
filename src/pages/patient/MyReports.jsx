import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getMyReports } from '../../api/predictionApi';
import ReportCard from '../../components/cards/ReportCard';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';

export default function MyReports() {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getMyReports();
        setReports(res.data.reports || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader />;

  const filtered = filter === 'all' ? reports : reports.filter((r) => r.disease === filter);

  return (
    <div className="fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary mb-1">My Reports</h1>
          <p className="text-text-secondary">
            {user.role === 'patient' ? 'Your health prediction reports' : 'Reports you have created'}
          </p>
        </div>
        <div className="flex gap-2 mt-3 sm:mt-0">
          {['all', 'heart', 'liver', 'diabetes'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all capitalize cursor-pointer ${
                filter === f ? 'bg-primary text-white' : 'bg-surface text-text-secondary hover:bg-border'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="📊" title="No Reports" message="No prediction reports found." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((r) => (
            <ReportCard key={r._id} report={r} role={user.role} />
          ))}
        </div>
      )}
    </div>
  );
}
