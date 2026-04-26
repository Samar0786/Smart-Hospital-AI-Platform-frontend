import api from './axios';

export const createSlots = (data) => api.post('/appointment/slots', data);
export const bookAppointment = (data) => api.post('/appointment/book', data);
export const getMyAppointments = () => api.get('/appointment/my');
export const getSlots = (doctorId, date) => api.get(`/appointment/slots/${doctorId}/${date}`);
export const getPatientAppointments = (patientId) => api.get(`/appointment/patient/${patientId}`);
