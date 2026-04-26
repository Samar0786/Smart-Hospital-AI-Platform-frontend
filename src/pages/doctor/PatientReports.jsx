import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/common/Toast';
import { getUsers } from '../../api/authApi';
import { getPatientReports } from '../../api/predictionApi';
import SelectInput from '../../components/common/SelectInput';
import ReportCard from '../../components/cards/ReportCard';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';

export default function PatientReports() {
  const { patientId: urlPatientId } = useParams();
  const { user } = useAuth();
  const toast = useToast();
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(urlPatientId || '');
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingPatients, setLoadingPatients] = useState(!urlPatientId);

  useEffect(() => {
    if (!urlPatientId) {
      getUsers('patient').then((res) => {
        setPatients(res.data.users || []);
        setLoadingPatients(false);
      }).catch(() => setLoadingPatients(false));
    }
  }, []);

  useEffect(() => {
    if (selectedPatient) {
      setLoading(true);
      getPatientReports(selectedPatient).then((res) => {
        setReports(res.data.reports || []);
      }).catch((err) => {
        toast.error('Failed to load reports');
      }).finally(() => setLoading(false));
    }
  }, [selectedPatient]);

  if (loadingPatients) return <Loader />;

  return (
    <div className="fade-in">
      <h1 className="text-2xl font-bold text-text-primary mb-2">Patient Reports</h1>
      <p className="text-text-secondary mb-6">View prediction reports for a specific patient</p>
      {!urlPatientId && (
        <div className="max-w-md mb-6">
          <SelectInput
            label="Select Patient"
            id="patient-select"
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
            options={patients.map((p) => ({ value: p._id, label: `${p.name} (${p.email})` }))}
          />
        </div>
      )}
      {loading ? <Loader /> : !selectedPatient ? (
        <EmptyState icon="🔍" title="Select a Patient" message="Choose a patient from the dropdown to view their reports." />
      ) : reports.length === 0 ? (
        <EmptyState icon="📊" title="No Reports" message="No prediction reports found for this patient." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">{reports.map((r) => <ReportCard key={r._id} report={r} role="doctor" />)}</div>
      )}
    </div>
  );
}
