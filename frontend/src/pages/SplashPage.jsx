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
      <div className="splash-glow-ring">
        <TurnoraLogo size={64} variant="inverse" showWordmark={false} />
      </div>

      <div style={{ display: 'grid', gap: '0.45rem' }}>
        <h1
          style={{
            color: '#FFFFFF',
            fontSize: 'clamp(2rem, 5vw, 2.75rem)',
            letterSpacing: '0.08em',
            fontWeight: 800
          }}
        >
          TURNORA
        </h1>
        <p style={{ color: 'rgba(255, 255, 255, 0.92)', fontSize: '1.1rem', fontWeight: 500 }}>
          Your Time. Your Turn.
        </p>
      </div>

      <svg
        className="splash-ecg"
        viewBox="0 0 180 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          className="splash-ecg-path"
          d="M4 24H46L56 12L66 36L78 6L90 38L100 24H176"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="splash-progress-track" aria-hidden="true">
        <div className="splash-progress-bar" />
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="btn btn-sm"
        style={{
          background: 'rgba(255,255,255,0.16)',
          color: '#FFFFFF',
          borderColor: 'rgba(255,255,255,0.35)'
        }}
      >
        Continue to TURNORA
      </button>
    </div>
  );
}
