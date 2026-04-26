import api from './axios';

export const predict = (data) => api.post('/predict', data);
export const getMyReports = () => api.get('/predict/my');
export const getPatientReports = (patientId) => api.get(`/predict/patient/${patientId}`);
