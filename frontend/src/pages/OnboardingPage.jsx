import { GoogleLogin } from '@react-oauth/google';
import { Building2, UserCheck } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import heroClinicImg from '../assets/hero-clinic.jpg';
import { ErrorBanner } from '../components/ErrorBanner';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { TurnoraLogo } from '../components/TurnoraLogo';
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
      <div className="auth-shell">
        <div className="container" style={{ maxWidth: '1020px' }}>
          <div className="auth-split">
            <div className="auth-visual-pane">
              <TurnoraLogo size={36} variant="light" />
              <span className="badge badge-teal" style={{ width: 'fit-content' }}>
                {onboardingState ? 'Step 2 of 2 • Confirm Profile' : 'Quick Setup'}
              </span>
              <h2 style={{ fontSize: '1.65rem' }}>
                Set up your TURNORA account in seconds.
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Choose whether you are visiting a clinic or managing patient queues. Returning users
                sign in automatically.
              </p>
              <img
                src={heroClinicImg}
                alt="Modern clinic reception with digital queue check-in"
                style={{
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-subtle)',
                  marginTop: '0.35rem'
                }}
              />
            </div>

            <div className="auth-form-pane">
              <div style={{ marginBottom: '1.25rem' }}>
                <h1 style={{ fontSize: '1.75rem' }}>
                  {onboardingState ? 'Complete Your Profile' : 'Get Started with TURNORA'}
                </h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.35rem', fontSize: '0.93rem' }}>
                  Select your role below to continue.
                </p>
              </div>

              {error && (
                <div style={{ marginBottom: '1.25rem' }}>
                  <ErrorBanner message={error} onDismiss={() => setError('')} />
                </div>
              )}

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
                      boxShadow: 'none',
                      borderColor:
                        role === USER_ROLES.PATIENT
                          ? 'var(--teal-primary)'
                          : 'var(--border-subtle)',
                      background:
                        role === USER_ROLES.PATIENT ? 'var(--bg-soft)' : '#FFFFFF'
                    }}
                  >
                    <UserCheck size={22} color="var(--teal-primary)" />
                    <div style={{ fontWeight: 700, marginTop: '0.5rem' }}>Patient</div>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        color: 'var(--text-secondary)',
                        marginTop: '0.2rem'
                      }}
                    >
                      Join clinics and follow your queue without waiting blindly.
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
                      boxShadow: 'none',
                      borderColor:
                        role === USER_ROLES.CLINIC_OWNER
                          ? 'var(--teal-primary)'
                          : 'var(--border-subtle)',
                      background:
                        role === USER_ROLES.CLINIC_OWNER ? 'var(--bg-soft)' : '#FFFFFF'
                    }}
                  >
                    <Building2 size={22} color="var(--teal-primary)" />
                    <div style={{ fontWeight: 700, marginTop: '0.5rem' }}>Clinic Owner</div>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        color: 'var(--text-secondary)',
                        marginTop: '0.2rem'
                      }}
                    >
                      Manage patient queues with a simpler digital workflow.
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
                        theme="outline"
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
                <Link to="/login" style={{ color: 'var(--teal-primary)', fontWeight: 700 }}>
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
