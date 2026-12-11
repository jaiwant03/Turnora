import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import { ClinicDeskPage } from './pages/ClinicDeskPage';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { PatientDashboard } from './pages/PatientDashboard';
import { SplashPage } from './pages/SplashPage';
import { USER_ROLES } from './utils/constants';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashPage />} />
      <Route path="/home" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<OnboardingPage />} />
      <Route path="/onboarding" element={<OnboardingPage />} />
      <Route
        path="/patient"
        element={
          <ProtectedRoute allowedRoles={[USER_ROLES.PATIENT]}>
            <PatientDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/clinic-desk"
        element={
          <ProtectedRoute allowedRoles={[USER_ROLES.CLINIC_OWNER]}>
            <ClinicDeskPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}

export default App;
