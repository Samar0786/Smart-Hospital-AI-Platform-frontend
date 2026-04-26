import { useState, useEffect } from 'react';
import { getUsers } from '../../api/authApi';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';

export default function AllUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    getUsers().then((res) => setUsers(res.data.users || [])).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const filtered = users
    .filter((u) => filter === 'all' || u.role === filter)
    .filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  const roleBadge = (role) => {
    const map = { patient: 'bg-blue-50 text-blue-700', doctor: 'bg-emerald-50 text-emerald-700', admin: 'bg-purple-50 text-purple-700' };
    return <span className={`badge ${map[role] || ''}`}>{role}</span>;
  };

  return (
    <div className="fade-in">
      <h1 className="text-2xl font-bold text-text-primary mb-2">All Users</h1>
      <p className="text-text-secondary mb-6">Manage all registered users</p>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input type="text" placeholder="Search by name or email..." className="input max-w-sm" value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="flex gap-2">
          {['all', 'patient', 'doctor', 'admin'].map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer transition-all ${filter === f ? 'bg-primary text-white' : 'bg-surface text-text-secondary hover:bg-border'}`}>{f}</button>
          ))}
        </div>
      </div>
      {filtered.length === 0 ? <EmptyState icon="👥" title="No Users Found" message="No users match your filter criteria." /> : (
        <div className="card-static overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-surface border-b border-border">
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Name</th>
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Email</th>
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Role</th>
                <th className="text-left px-5 py-3 font-semibold text-text-secondary">Joined</th>
              </tr></thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u._id} className="border-b border-border/50 hover:bg-surface/50 transition-colors">
                    <td className="px-5 py-3.5 font-medium text-text-primary">{u.name}</td>
                    <td className="px-5 py-3.5 text-text-secondary">{u.email}</td>
                    <td className="px-5 py-3.5">{roleBadge(u.role)}</td>
                    <td className="px-5 py-3.5 text-text-secondary">{new Date(u.createdAt).toLocaleDateString()}</td>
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
