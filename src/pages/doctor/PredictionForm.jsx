import { useState, useEffect } from 'react';
import { useToast } from '../../components/common/Toast';
import { getUsers } from '../../api/authApi';
import { predict } from '../../api/predictionApi';
import FormInput from '../../components/common/FormInput';
import SelectInput from '../../components/common/SelectInput';
import TextAreaInput from '../../components/common/TextAreaInput';
import RiskBadge from '../../components/common/RiskBadge';
import Loader from '../../components/common/Loader';

const HEART_FIELDS = [
  { name: 'age', label: 'Age', type: 'number', placeholder: '55' },
  { name: 'sex', label: 'Sex', kind: 'select', options: [{ value: '1', label: 'Male' }, { value: '0', label: 'Female' }] },
  { name: 'cp', label: 'Chest Pain Type', kind: 'select', options: [{ value: '0', label: '0 - Typical Angina' }, { value: '1', label: '1 - Atypical' }, { value: '2', label: '2 - Non-anginal' }, { value: '3', label: '3 - Asymptomatic' }] },
  { name: 'trestbps', label: 'Resting BP (mm Hg)', type: 'number', placeholder: '130' },
  { name: 'chol', label: 'Cholesterol (mg/dL)', type: 'number', placeholder: '250' },
  { name: 'fbs', label: 'Fasting BS > 120', kind: 'select', options: [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }] },
  { name: 'restecg', label: 'Resting ECG', kind: 'select', options: [{ value: '0', label: '0 - Normal' }, { value: '1', label: '1 - ST-T Abnormality' }, { value: '2', label: '2 - LV Hypertrophy' }] },
  { name: 'thalach', label: 'Max Heart Rate', type: 'number', placeholder: '150' },
  { name: 'exang', label: 'Exercise Angina', kind: 'select', options: [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }] },
  { name: 'oldpeak', label: 'ST Depression', type: 'number', placeholder: '1.5', step: '0.1' },
  { name: 'slope', label: 'Slope', kind: 'select', options: [{ value: '0', label: '0 - Up' }, { value: '1', label: '1 - Flat' }, { value: '2', label: '2 - Down' }] },
  { name: 'ca', label: 'Major Vessels (0-4)', kind: 'select', options: [{ value: '0', label: '0' }, { value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' }, { value: '4', label: '4' }] },
  { name: 'thal', label: 'Thalassemia', kind: 'select', options: [{ value: '0', label: '0 - Normal' }, { value: '1', label: '1 - Fixed' }, { value: '2', label: '2 - Reversible' }, { value: '3', label: '3 - Other' }] },
];

const LIVER_FIELDS = [
  { name: 'age_of_the_patient', label: 'Age', type: 'number', placeholder: '45' },
  { name: 'gender_of_the_patient', label: 'Gender', kind: 'select', options: [{ value: 'Male', label: 'Male' }, { value: 'Female', label: 'Female' }], isString: true },
  { name: 'total_bilirubin', label: 'Total Bilirubin', type: 'number', placeholder: '1.2', step: '0.1' },
  { name: 'direct_bilirubin', label: 'Direct Bilirubin', type: 'number', placeholder: '0.5', step: '0.1' },
  { name: 'alkphos_alkaline_phosphotase', label: 'Alkaline Phosphatase', type: 'number', placeholder: '200' },
  { name: 'sgpt_alamine_aminotransferase', label: 'SGPT (ALT)', type: 'number', placeholder: '30' },
  { name: 'sgot_aspartate_aminotransferase', label: 'SGOT (AST)', type: 'number', placeholder: '35' },
  { name: 'total_protiens', label: 'Total Proteins', type: 'number', placeholder: '6.5', step: '0.1' },
  { name: 'alb_albumin', label: 'Albumin', type: 'number', placeholder: '3.5', step: '0.1' },
  { name: 'a/g_ratio_albumin_and_globulin_ratio', label: 'A/G Ratio', type: 'number', placeholder: '1.1', step: '0.1' },
];

const DIABETES_FIELDS = [
  { name: 'gender', label: 'Gender', kind: 'select', options: [{ value: 'Male', label: 'Male' }, { value: 'Female', label: 'Female' }, { value: 'Other', label: 'Other' }], isString: true },
  { name: 'age', label: 'Age', type: 'number', placeholder: '50' },
  { name: 'hypertension', label: 'Hypertension', kind: 'select', options: [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }] },
  { name: 'heart_disease', label: 'Heart Disease', kind: 'select', options: [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }] },
  { name: 'smoking_history', label: 'Smoking History', kind: 'select', options: [{ value: 'never', label: 'Never' }, { value: 'former', label: 'Former' }, { value: 'current', label: 'Current' }, { value: 'not current', label: 'Not Current' }, { value: 'ever', label: 'Ever' }, { value: 'No Info', label: 'No Info' }], isString: true },
  { name: 'bmi', label: 'BMI', type: 'number', placeholder: '25.5', step: '0.1' },
  { name: 'HbA1c_level', label: 'HbA1c Level', type: 'number', placeholder: '6.5', step: '0.1' },
  { name: 'blood_glucose_level', label: 'Blood Glucose', type: 'number', placeholder: '140' },
];

const DISEASE_MAP = { heart: HEART_FIELDS, liver: LIVER_FIELDS, diabetes: DIABETES_FIELDS };

export default function PredictionForm() {
  const toast = useToast();
  const [disease, setDisease] = useState('');
  const [patientId, setPatientId] = useState('');
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({});
  const [doctorNotes, setDoctorNotes] = useState('');
  const [prescription, setPrescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingPatients, setLoadingPatients] = useState(true);
  const [result, setResult] = useState(null);

  useEffect(() => {
    getUsers('patient').then((res) => setPatients(res.data.users || [])).catch(() => toast.error('Failed to load patients')).finally(() => setLoadingPatients(false));
  }, []);

  const handleFieldChange = (name, value) => setFormData((p) => ({ ...p, [name]: value }));

  const handleDiseaseChange = (val) => { setDisease(val); setFormData({}); setResult(null); };

  const buildPayload = () => {
    const fields = DISEASE_MAP[disease] || [];
    const parsed = {};
    for (const f of fields) {
      const val = formData[f.name];
      if (val === undefined || val === '') return null;
      if (f.isString) { parsed[f.name] = val; }
      else { parsed[f.name] = parseFloat(val); }
    }
    return parsed;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!disease || !patientId) { toast.error('Select disease and patient'); return; }
    const data = buildPayload();
    if (!data) { toast.error('Fill in all medical fields'); return; }
    setLoading(true); setResult(null);
    try {
      const res = await predict({ disease, patient_id: patientId, data, doctor_notes: doctorNotes, prescription });
      setResult(res.data.report);
      toast.success('Prediction saved!');
    } catch (err) { toast.error(err.response?.data?.message || 'Prediction failed'); }
    finally { setLoading(false); }
  };

  const fields = DISEASE_MAP[disease] || [];
  if (loadingPatients) return <Loader />;

  return (
    <div className="fade-in max-w-3xl">
      <h1 className="text-2xl font-bold text-text-primary mb-2">Disease Prediction</h1>
      <p className="text-text-secondary mb-8">Use AI to assess disease risk</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card-static p-6 space-y-5">
          <h3 className="font-semibold flex items-center gap-2"><span className="w-7 h-7 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center text-sm font-bold">1</span>Basic Info</h3>
          <SelectInput label="Disease Type" id="predict-disease" value={disease} onChange={(e) => handleDiseaseChange(e.target.value)} options={[{ value: 'heart', label: '❤️ Heart' }, { value: 'liver', label: '🫁 Liver' }, { value: 'diabetes', label: '🩸 Diabetes' }]} />
          <SelectInput label="Patient" id="predict-patient" value={patientId} onChange={(e) => setPatientId(e.target.value)} options={patients.map((p) => ({ value: p._id, label: `${p.name} (${p.email})` }))} />
        </div>

        {disease && (
          <div className="card-static p-6 space-y-4 slide-up">
            <h3 className="font-semibold flex items-center gap-2"><span className="w-7 h-7 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center text-sm font-bold">2</span>Medical Data — <span className="capitalize">{disease}</span></h3>
            <div className="grid md:grid-cols-2 gap-4">
              {fields.map((f) => f.kind === 'select' ? (
                <SelectInput key={f.name} label={f.label} id={`p-${f.name}`} value={formData[f.name] || ''} onChange={(e) => handleFieldChange(f.name, e.target.value)} options={f.options} />
              ) : (
                <FormInput key={f.name} label={f.label} id={`p-${f.name}`} type="number" step={f.step || '1'} placeholder={f.placeholder} value={formData[f.name] || ''} onChange={(e) => handleFieldChange(f.name, e.target.value)} />
              ))}
            </div>
          </div>
        )}

        {disease && (
          <div className="card-static p-6 space-y-4 slide-up">
            <h3 className="font-semibold flex items-center gap-2"><span className="w-7 h-7 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center text-sm font-bold">3</span>Doctor Input</h3>
            <TextAreaInput label="Doctor Notes" id="predict-notes" placeholder="Clinical observations..." value={doctorNotes} onChange={(e) => setDoctorNotes(e.target.value)} />
            <TextAreaInput label="Prescription" id="predict-rx" placeholder="Medication or treatment..." value={prescription} onChange={(e) => setPrescription(e.target.value)} />
          </div>
        )}

        {disease && <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 text-base" id="predict-btn">{loading ? '🔄 Analyzing...' : '🧬 Run AI Prediction'}</button>}
      </form>

      {result && (
        <div className="card-static p-6 mt-6 slide-up">
          <h3 className="font-semibold text-lg mb-4">🎯 Prediction Result</h3>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="bg-surface rounded-xl p-4 text-center">
              <p className="text-xs text-text-secondary mb-1">Prediction</p>
              <p className="text-2xl font-bold">{result.prediction === 1 ? 'Positive' : 'Negative'}</p>
            </div>
            <div className="bg-surface rounded-xl p-4 text-center">
              <p className="text-xs text-text-secondary mb-1">Probability</p>
              <p className="text-2xl font-bold">{(result.probability * 100).toFixed(1)}%</p>
            </div>
            <div className="bg-surface rounded-xl p-4 text-center">
              <p className="text-xs text-text-secondary mb-1">Risk Level</p>
              <div className="mt-1"><RiskBadge risk={result.risk} /></div>
            </div>
          </div>
          <p className="text-xs text-text-muted">✅ Report saved to database</p>
        </div>
      )}
    </div>
  );
}
