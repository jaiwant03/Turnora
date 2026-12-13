import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TurnoraLogo } from './TurnoraLogo';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'grid', gap: '1.75rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '2rem'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <TurnoraLogo size={30} variant="light" />
            <p style={{ maxWidth: '38ch', lineHeight: 1.55 }}>
              Live digital queue management for modern clinics. Your Time. Your Turn.
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '2.5rem',
              alignItems: 'flex-start'
            }}
          >
            <div style={{ display: 'grid', gap: '0.45rem' }}>
              <span style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Explore
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontWeight: 500 }}>
                <a href="/home#problem" className="nav-link">
                  Why TURNORA
                </a>
                <a href="/home#how-it-works" className="nav-link">
                  How It Works
                </a>
                <a href="/home#features" className="nav-link">
                  Features
                </a>
                <a href="/home#security" className="nav-link">
                  Security
                </a>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '0.45rem' }}>
              <span style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Account
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontWeight: 500 }}>
                <Link to="/login" className="nav-link">
                  Sign In
                </Link>
                <Link to="/signup" className="nav-link">
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: '1.25rem',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}>
            <ShieldCheck size={16} color="var(--teal-primary)" />
            <span>Queue operations only — zero medical records stored.</span>
          </div>
          <p>© {new Date().getFullYear()} TURNORA. Built for reliable clinic flow.</p>
        </div>
      </div>
    </footer>
  );
}
