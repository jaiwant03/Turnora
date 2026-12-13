import { GoogleLogin } from '@react-oauth/google';
import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import patientQueueImg from '../assets/patient-queue.jpg';
import { ErrorBanner } from '../components/ErrorBanner';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { TurnoraLogo } from '../components/TurnoraLogo';
import { useAuth } from '../context/AuthContext';
import { AppLayout } from '../layouts/AppLayout';
import { loginWithGoogle } from '../services/authService';
import { GOOGLE_CLIENT_ID, USER_ROLES } from '../utils/constants';
import { extractErrorMessage } from '../utils/formatters';

export function LoginPage() {
  const { user, setUser, setOnboardingState } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (user) {
    return (
      <Navigate
        to={user.role === USER_ROLES.CLINIC_OWNER ? '/clinic-desk' : '/patient'}
        replace
      />
    );
  }

  const handleGoogleSuccess = async (credentialResponse) => {
    if (!credentialResponse?.credential) {
      setError('Google did not return a valid credential. Please try again.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const result = await loginWithGoogle({ credential: credentialResponse.credential });
      if (result.needsOnboarding) {
        setOnboardingState({
          onboardingToken: result.onboardingToken,
          profile: result.profile
        });
        navigate('/onboarding');
        return;
      }

      setUser(result.user);
      navigate(
        result.user.role === USER_ROLES.CLINIC_OWNER ? '/clinic-desk' : '/patient',
        { replace: true }
      );
    } catch (err) {
      setError(extractErrorMessage(err, 'Google sign-in failed. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppLayout>
      <div className="auth-shell">
        <div className="container" style={{ maxWidth: '960px' }}>
          <div className="auth-split">
            <div className="auth-visual-pane">
              <TurnoraLogo size={36} variant="light" />
              <h2 style={{ fontSize: '1.65rem', marginTop: '0.25rem' }}>
                Welcome back to calmer clinic visits.
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Access your live patient queue token or manage your clinic&apos;s daily queue desk
                in real time.
              </p>
              <img
                src={patientQueueImg}
                alt="Patient comfortably tracking their digital queue token on a smartphone"
                style={{
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-subtle)',
                  marginTop: '0.5rem'
                }}
              />
            </div>

            <div className="auth-form-pane">
              <div style={{ marginBottom: '1.5rem' }}>
                <span className="badge badge-teal">Sign In</span>
                <h1 style={{ fontSize: '1.85rem', marginTop: '0.7rem' }}>Sign in to TURNORA</h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.45rem', fontSize: '0.94rem' }}>
                  Use your verified Google account to continue securely.
                </p>
              </div>

              {error && (
                <div style={{ marginBottom: '1.25rem' }}>
                  <ErrorBanner message={error} onDismiss={() => setError('')} />
                </div>
              )}

              {!GOOGLE_CLIENT_ID ? (
                <ErrorBanner message="Google Sign-In is not configured. Set VITE_GOOGLE_CLIENT_ID in frontend/.env." />
              ) : submitting ? (
                <LoadingSpinner message="Verifying Google credentials..." />
              ) : (
                <div
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.85rem'
                  }}
                >
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={() => setError('Google authentication popup was closed or failed.')}
                    theme="outline"
                    size="large"
                    shape="pill"
                    text="signin_with"
                  />
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      color: 'var(--text-secondary)',
                      fontSize: '0.82rem'
                    }}
                  >
                    <ShieldCheck size={15} color="var(--teal-primary)" />
                    <span>Protected by HTTP-only session cookies</span>
                  </div>
                </div>
              )}

              <p
                style={{
                  textAlign: 'center',
                  marginTop: '1.5rem',
                  fontSize: '0.92rem',
                  color: 'var(--text-secondary)'
                }}
              >
                New to TURNORA?{' '}
                <Link to="/signup" style={{ color: 'var(--teal-primary)', fontWeight: 700 }}>
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
