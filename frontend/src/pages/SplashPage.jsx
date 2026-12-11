import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TurnoraLogo } from '../components/TurnoraLogo';

export const SPLASH_SEEN_KEY = 'turnora_splash_seen';

export function SplashPage() {
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem(SPLASH_SEEN_KEY) === '1') {
      navigate('/home', { replace: true });
      return undefined;
    }

    const timer = setTimeout(() => {
      sessionStorage.setItem(SPLASH_SEEN_KEY, '1');
      navigate('/home', { replace: true });
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  const handleSkip = () => {
    sessionStorage.setItem(SPLASH_SEEN_KEY, '1');
    navigate('/home', { replace: true });
  };

  return (
    <div className="splash-screen">
      <div className="splash-logo-wrap">
        <TurnoraLogo size={64} animated />
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '34ch' }}>
        Live Queue Management for Modern Clinics
      </p>
      <div className="splash-progress-track" aria-hidden="true">
        <div className="splash-progress-bar" />
      </div>
      <button
        type="button"
        onClick={handleSkip}
        className="btn btn-ghost btn-sm"
        style={{ marginTop: '0.5rem' }}
      >
        Continue to TURNORA
      </button>
    </div>
  );
}
