import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './components/common/Toast';
import ProtectedRoute from './components/common/ProtectedRoute';
import RoleGuard from './components/common/RoleGuard';
import DashboardLayout from './components/layout/DashboardLayout';

// Public
import LandingPage from './pages/public/LandingPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';
import AccessDenied from './pages/public/AccessDenied';

// Patient
import PatientDashboard from './pages/patient/PatientDashboard';
import BookAppointment from './pages/patient/BookAppointment';
import MyAppointments from './pages/patient/MyAppointments';
import MyReports from './pages/patient/MyReports';

// Doctor
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import CreateSlots from './pages/doctor/CreateSlots';
import PredictionForm from './pages/doctor/PredictionForm';
import PatientReports from './pages/doctor/PatientReports';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AllUsers from './pages/admin/AllUsers';
import AllAppointments from './pages/admin/AllAppointments';
import AllReports from './pages/admin/AllReports';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            {/* Public */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/access-denied" element={<AccessDenied />} />

            {/* Protected Dashboard Layout */}
            <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
              {/* Patient */}
              <Route path="/dashboard/patient" element={<RoleGuard allowedRoles={['patient']}><PatientDashboard /></RoleGuard>} />
              <Route path="/appointments/book" element={<RoleGuard allowedRoles={['patient']}><BookAppointment /></RoleGuard>} />

              {/* Doctor */}
              <Route path="/dashboard/doctor" element={<RoleGuard allowedRoles={['doctor']}><DoctorDashboard /></RoleGuard>} />
              <Route path="/appointments/create" element={<RoleGuard allowedRoles={['doctor', 'admin']}><CreateSlots /></RoleGuard>} />
              <Route path="/predict" element={<RoleGuard allowedRoles={['doctor', 'admin']}><PredictionForm /></RoleGuard>} />
              <Route path="/reports/patient/:patientId" element={<RoleGuard allowedRoles={['doctor', 'admin']}><PatientReports /></RoleGuard>} />
              <Route path="/reports/patient" element={<RoleGuard allowedRoles={['doctor', 'admin']}><PatientReports /></RoleGuard>} />

              {/* Shared (patient + doctor) */}
              <Route path="/appointments/my" element={<MyAppointments />} />
              <Route path="/reports/my" element={<MyReports />} />

              {/* Admin */}
              <Route path="/dashboard/admin" element={<RoleGuard allowedRoles={['admin']}><AdminDashboard /></RoleGuard>} />
              <Route path="/admin/users" element={<RoleGuard allowedRoles={['admin']}><AllUsers /></RoleGuard>} />
              <Route path="/admin/appointments" element={<RoleGuard allowedRoles={['admin']}><AllAppointments /></RoleGuard>} />
              <Route path="/admin/reports" element={<RoleGuard allowedRoles={['admin']}><AllReports /></RoleGuard>} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
