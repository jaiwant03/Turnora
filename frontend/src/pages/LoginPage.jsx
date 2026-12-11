import { GoogleLogin } from '@react-oauth/google';
import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ErrorBanner } from '../components/ErrorBanner';
import { LoadingSpinner } from '../components/LoadingSpinner';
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
      <div className="container" style={{ maxWidth: '480px', padding: '4rem 1.25rem' }}>
        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <span className="badge badge-teal">Welcome Back</span>
            <h1 style={{ fontSize: '1.75rem', marginTop: '0.75rem' }}>Sign in to TURNORA</h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.45rem', fontSize: '0.94rem' }}>
              Use your verified Google account to access your patient queue or clinic desk.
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
            <div style={{ display: 'flex', justifyContent: 'center', padding: '0.75rem 0' }}>
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError('Google authentication popup was closed or failed.')}
                theme="filled_black"
                size="large"
                shape="pill"
                text="signin_with"
              />
            </div>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.45rem',
              marginTop: '1.25rem',
              color: 'var(--text-muted)',
              fontSize: '0.83rem'
            }}
          >
            <ShieldCheck size={15} color="var(--teal-400)" />
            <span>Protected by HTTP-only session cookies</span>
          </div>

          <p
            style={{
              textAlign: 'center',
              marginTop: '1.35rem',
              fontSize: '0.9rem',
              color: 'var(--text-secondary)'
            }}
          >
            New to TURNORA?{' '}
            <Link to="/signup" style={{ color: 'var(--teal-400)', fontWeight: 600 }}>
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
