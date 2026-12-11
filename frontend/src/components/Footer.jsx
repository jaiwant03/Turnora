import { ShieldCheck } from 'lucide-react';
import { TurnoraLogo } from './TurnoraLogo';

export function Footer() {
  return (
    <footer className="footer">
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <TurnoraLogo size={28} />
          <p>Live Queue Management Platform for Modern Clinics.</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <ShieldCheck size={16} color="var(--teal-400)" />
          <span>Queue operations only — zero medical records stored.</span>
        </div>

        <p>© {new Date().getFullYear()} TURNORA. Built for reliable clinic flow.</p>
      </div>
    </footer>
  );
}
