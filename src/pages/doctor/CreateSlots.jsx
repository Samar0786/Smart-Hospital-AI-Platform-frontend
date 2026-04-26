import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/common/Toast';
import { createSlots } from '../../api/appointmentApi';
import FormInput from '../../components/common/FormInput';
import SelectInput from '../../components/common/SelectInput';

export default function CreateSlots() {
  const { user } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ date: '', start: '', end: '' });
  const [loading, setLoading] = useState(false);
  const [createdSlots, setCreatedSlots] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const hourOptions = Array.from({ length: 24 }, (_, i) => ({
    value: i.toString(),
    label: `${i.toString().padStart(2, '0')}:00`,
  }));

  const previewSlots = () => {
    if (!form.start || !form.end) return [];
    const s = parseInt(form.start);
    const e = parseInt(form.end);
    if (s >= e) return [];
    return Array.from({ length: e - s }, (_, i) => `${s + i}:00`);
  };

  const preview = previewSlots();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.date || !form.start || !form.end) {
      toast.error('Please fill in all fields');
      return;
    }
    if (parseInt(form.start) >= parseInt(form.end)) {
      toast.error('Start hour must be before end hour');
      return;
    }
    setLoading(true);
    try {
      const res = await createSlots({
        doctor_id: user.id,
        date: form.date,
        start: parseInt(form.start),
        end: parseInt(form.end),
      });
      setCreatedSlots(res.data.data);
      toast.success('Slots created successfully!');
      setForm({ date: '', start: '', end: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create slots');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in max-w-2xl">
      <h1 className="text-2xl font-bold text-text-primary mb-2">Create Consultation Slots</h1>
      <p className="text-text-secondary mb-8">Define your availability for patient bookings</p>

      <form onSubmit={handleSubmit} className="card-static p-6 space-y-5">
        <FormInput
          label="Date"
          id="slot-date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          min={new Date().toISOString().split('T')[0]}
        />

        <div className="grid grid-cols-2 gap-4">
          <SelectInput
            label="Start Hour"
            id="slot-start"
            name="start"
            value={form.start}
            onChange={handleChange}
            options={hourOptions}
          />
          <SelectInput
            label="End Hour"
            id="slot-end"
            name="end"
            value={form.end}
            onChange={handleChange}
            options={hourOptions}
          />
        </div>

        {preview.length > 0 && (
          <div>
            <p className="label">Preview ({preview.length} slots, 4 patients each)</p>
            <div className="flex flex-wrap gap-2">
              {preview.map((t) => (
                <span key={t} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full py-3" id="create-slots-btn">
          {loading ? 'Creating...' : '✓ Create Slots'}
        </button>
      </form>

      {createdSlots && (
        <div className="card-static p-6 mt-6 slide-up">
          <h3 className="font-semibold text-text-primary mb-3">✅ Created Slots for {createdSlots.date}</h3>
          <div className="flex flex-wrap gap-2">
            {createdSlots.slots?.map((s) => (
              <span key={s.time || s._id} className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium">
                {s.time} (0/{s.max_capacity})
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
