import { GoogleLogin } from '@react-oauth/google';
import { Building2, UserCheck } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ErrorBanner } from '../components/ErrorBanner';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { AppLayout } from '../layouts/AppLayout';
import { loginWithGoogle } from '../services/authService';
import { GOOGLE_CLIENT_ID, USER_ROLES } from '../utils/constants';
import { extractErrorMessage } from '../utils/formatters';

export function OnboardingPage() {
  const { user, setUser, onboardingState, setOnboardingState } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState(USER_ROLES.PATIENT);
  const [name, setName] = useState(onboardingState?.profile?.name || '');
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

  const completeRegistration = async (payload) => {
    setSubmitting(true);
    setError('');
    try {
      const result = await loginWithGoogle(payload);
      if (result.needsOnboarding) {
        setOnboardingState({
          onboardingToken: result.onboardingToken,
          profile: result.profile
        });
        setName(result.profile?.name || '');
        return;
      }

      setOnboardingState(null);
      setUser(result.user);
      navigate(
        result.user.role === USER_ROLES.CLINIC_OWNER ? '/clinic-desk' : '/patient',
        { replace: true }
      );
    } catch (err) {
      setError(extractErrorMessage(err, 'Could not complete registration.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleOnboardingSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    await completeRegistration({
      onboardingToken: onboardingState.onboardingToken,
      role,
      name: name.trim()
    });
  };

  const handleDirectGoogleSignup = async (credentialResponse) => {
    if (!credentialResponse?.credential) {
      setError('Google did not return a valid credential.');
      return;
    }
    await completeRegistration({
      credential: credentialResponse.credential,
      role,
      name: name.trim() || undefined
    });
  };

  return (
    <AppLayout>
      <div className="container" style={{ maxWidth: '560px', padding: '3.5rem 1.25rem' }}>
        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <span className="badge badge-teal">Account Setup</span>
            <h1 style={{ fontSize: '1.75rem', marginTop: '0.75rem' }}>
              {onboardingState ? 'Complete Your Profile' : 'Get Started with TURNORA'}
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.45rem', fontSize: '0.94rem' }}>
              Choose how you will use TURNORA. Returning users are signed in automatically.
            </p>
          </div>

          {error && (
            <div style={{ marginBottom: '1.25rem' }}>
              <ErrorBanner message={error} onDismiss={() => setError('')} />
            </div>
          )}

          {/* Role Selection */}
          <div className="form-grid" style={{ marginBottom: '1.25rem' }}>
            <span className="form-label">Select Your Role</span>
            <div className="grid-2" style={{ gap: '0.85rem' }}>
              <button
                type="button"
                onClick={() => setRole(USER_ROLES.PATIENT)}
                className="card"
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: '1rem',
                  borderColor:
                    role === USER_ROLES.PATIENT ? 'var(--teal-400)' : 'var(--border-subtle)',
                  background:
                    role === USER_ROLES.PATIENT ? 'var(--teal-glow)' : 'var(--bg-secondary)'
                }}
              >
                <UserCheck size={22} color="var(--teal-400)" />
                <div style={{ fontWeight: 700, marginTop: '0.5rem' }}>Patient</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  Join clinic queues & track your digital token live.
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRole(USER_ROLES.CLINIC_OWNER)}
                className="card"
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: '1rem',
                  borderColor:
                    role === USER_ROLES.CLINIC_OWNER ? 'var(--teal-400)' : 'var(--border-subtle)',
                  background:
                    role === USER_ROLES.CLINIC_OWNER ? 'var(--teal-glow)' : 'var(--bg-secondary)'
                }}
              >
                <Building2 size={22} color="var(--teal-400)" />
                <div style={{ fontWeight: 700, marginTop: '0.5rem' }}>Clinic Owner</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  Register your clinic & operate live daily queues.
                </div>
              </button>
            </div>
          </div>

          {onboardingState ? (
            <form onSubmit={handleOnboardingSubmit} className="form-grid">
              <div className="form-field">
                <label className="form-label" htmlFor="onboarding-email">
                  Verified Google Email
                </label>
                <input
                  id="onboarding-email"
                  className="form-input"
                  value={onboardingState.profile?.email || ''}
                  disabled
                />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="onboarding-name">
                  Display Name
                </label>
                <input
                  id="onboarding-name"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                  minLength={2}
                  maxLength={100}
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={submitting}
              >
                {submitting ? 'Creating Account...' : 'Complete Registration'}
              </button>
            </form>
          ) : (
            <div className="form-grid">
              <div className="form-field">
                <label className="form-label" htmlFor="signup-name">
                  Display Name (optional, defaults to Google name)
                </label>
                <input
                  id="signup-name"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  maxLength={100}
                />
              </div>

              {!GOOGLE_CLIENT_ID ? (
                <ErrorBanner message="Google Sign-In is not configured. Set VITE_GOOGLE_CLIENT_ID in frontend/.env." />
              ) : submitting ? (
                <LoadingSpinner message="Creating your account..." />
              ) : (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '0.5rem 0' }}>
                  <GoogleLogin
                    onSuccess={handleDirectGoogleSignup}
                    onError={() => setError('Google sign-up was cancelled or failed.')}
                    theme="filled_black"
                    size="large"
                    shape="pill"
                    text="signup_with"
                  />
                </div>
              )}
            </div>
          )}

          <p
            style={{
              textAlign: 'center',
              marginTop: '1.25rem',
              fontSize: '0.9rem',
              color: 'var(--text-secondary)'
            }}
          >
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--teal-400)', fontWeight: 600 }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
