import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/common/Toast';
import { getUsers } from '../../api/authApi';
import { getSlots, bookAppointment } from '../../api/appointmentApi';
import SelectInput from '../../components/common/SelectInput';
import FormInput from '../../components/common/FormInput';
import Loader from '../../components/common/Loader';

export default function BookAppointment() {
  const { user } = useAuth();
  const toast = useToast();
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [date, setDate] = useState('');
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await getUsers('doctor');
        setDoctors(res.data.users || []);
      } catch (err) {
        toast.error('Failed to load doctors');
      } finally {
        setLoadingDoctors(false);
      }
    };
    fetchDoctors();
  }, []);

  const fetchSlots = async () => {
    if (!selectedDoctor || !date) return;
    setLoadingSlots(true);
    setSelectedSlot('');
    try {
      const res = await getSlots(selectedDoctor, date);
      setSlots(res.data.slots || []);
      if ((res.data.slots || []).length === 0) {
        toast.info('No slots available for this date');
      }
    } catch (err) {
      toast.error('Failed to load slots');
    } finally {
      setLoadingSlots(false);
    }
  };

  useEffect(() => {
    if (selectedDoctor && date) fetchSlots();
  }, [selectedDoctor, date]);

  const handleBook = async () => {
    if (!selectedDoctor || !date || !selectedSlot) {
      toast.error('Please select doctor, date, and time slot');
      return;
    }
    setBooking(true);
    try {
      await bookAppointment({ doctor_id: selectedDoctor, date, time: selectedSlot });
      toast.success('Appointment booked successfully!');
      setSelectedSlot('');
      fetchSlots();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  if (loadingDoctors) return <Loader />;

  return (
    <div className="fade-in max-w-3xl">
      <h1 className="text-2xl font-bold text-text-primary mb-2">Book Appointment</h1>
      <p className="text-text-secondary mb-8">Select a doctor, date, and available time slot</p>

      <div className="card-static p-6 space-y-6">
        {/* Step 1 */}
        <div>
          <h3 className="font-semibold text-text-primary mb-3 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold">1</span>
            Select Doctor
          </h3>
          <SelectInput
            id="book-doctor"
            name="doctor"
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
            options={doctors.map((d) => ({ value: d._id, label: `Dr. ${d.name} (${d.email})` }))}
          />
        </div>

        {/* Step 2 */}
        <div>
          <h3 className="font-semibold text-text-primary mb-3 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold">2</span>
            Select Date
          </h3>
          <FormInput
            id="book-date"
            name="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        {/* Step 3 */}
        {selectedDoctor && date && (
          <div>
            <h3 className="font-semibold text-text-primary mb-3 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold">3</span>
              Choose Time Slot
            </h3>
            {loadingSlots ? (
              <Loader text="Loading slots..." />
            ) : slots.length === 0 ? (
              <p className="text-sm text-text-secondary bg-surface rounded-xl p-4">No slots available for this doctor on the selected date.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {slots.map((slot) => {
                  const isFull = slot.booked >= slot.max_capacity;
                  const isSelected = selectedSlot === slot.time;
                  return (
                    <button
                      key={slot.time || slot._id}
                      disabled={isFull}
                      onClick={() => setSelectedSlot(slot.time)}
                      className={`p-3 rounded-xl border-2 text-center transition-all duration-200 cursor-pointer ${
                        isFull
                          ? 'border-red-200 bg-red-50 text-red-400 cursor-not-allowed opacity-60'
                          : isSelected
                          ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-md'
                          : 'border-border bg-white hover:border-blue-300 hover:bg-blue-50 text-text-primary'
                      }`}
                    >
                      <p className="font-bold text-lg">{slot.time}</p>
                      <p className={`text-xs mt-1 ${isFull ? 'text-red-400' : 'text-text-secondary'}`}>
                        {isFull ? 'Full' : `${slot.booked}/${slot.max_capacity} booked`}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Submit */}
        {selectedSlot && (
          <div className="pt-4 border-t border-border">
            <div className="bg-blue-50 rounded-xl p-4 mb-4">
              <p className="text-sm text-blue-800">
                <strong>Confirm:</strong> Appointment with Dr. {doctors.find((d) => d._id === selectedDoctor)?.name} on {date} at {selectedSlot}
              </p>
            </div>
            <button onClick={handleBook} disabled={booking} className="btn-primary w-full py-3" id="confirm-booking-btn">
              {booking ? 'Booking...' : '✓ Confirm Booking'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
