import {
  Activity,
  ArrowRight,
  BellRing,
  CheckCircle2,
  Clock,
  Lock,
  ShieldCheck,
  Stethoscope,
  Users
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../layouts/AppLayout';

export function LandingPage() {
  return (
    <AppLayout>
      {/* Hero */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="badge badge-teal">Live Clinic Queue Platform</span>
            <h1 className="hero-title">
              Replace crowded waiting rooms with{' '}
              <span className="hero-accent">live digital queues</span>.
            </h1>
            <p className="hero-subtitle">
              TURNORA connects patients and small clinics in real time. Patients receive instant
              digital tokens and live wait estimates, while clinic staff run fast, orderly queues
              from a focused operational desk.
            </p>
            <div className="hero-cta">
              <Link to="/signup" className="btn btn-primary btn-lg">
                Get Started <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn btn-secondary btn-lg">
                Sign In with Google
              </Link>
            </div>
          </div>

          <div className="card-elevated">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1rem'
              }}
            >
              <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Live Token Preview</span>
              <span className="badge badge-emerald">OPEN</span>
            </div>
            <div
              style={{
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem',
                border: '1px solid var(--border-subtle)',
                marginBottom: '1rem'
              }}
            >
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Your Digital Token</div>
              <div className="token-number-hero" style={{ marginTop: '0.35rem' }}>
                #14
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0.75rem',
                  marginTop: '1rem'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>People Ahead</div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>3 patients</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Estimated Wait</div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--teal-400)' }}>
                    ~30 min
                  </div>
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Real-time updates via Socket.IO whenever the clinic desk calls the next patient.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section id="problem" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-amber">The Problem</span>
            <h2 className="section-title">Manual clinic queues waste time and create stress.</h2>
            <p className="section-desc">
              Small clinics often rely on paper clipboards or verbal call-outs. Patients arrive
              blindly, wait without knowing their turn, and receptionists field constant status
              questions.
            </p>
          </div>

          <div className="grid-3">
            <div className="card">
              <Clock size={24} color="var(--teal-400)" />
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.1rem' }}>Uncertain Wait Times</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                Patients have no visibility into how many people are ahead or when they will be
                called.
              </p>
            </div>
            <div className="card">
              <Users size={24} color="var(--teal-400)" />
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.1rem' }}>Crowded Waiting Rooms</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                Without remote queue tracking, everyone waits on-site simultaneously.
              </p>
            </div>
            <div className="card">
              <Activity size={24} color="var(--teal-400)" />
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.1rem' }}>Desk Bottlenecks</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                Staff juggle check-ins, skipped turns, and walk-outs manually without structured
                state.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-teal">How TURNORA Works</span>
            <h2 className="section-title">Three simple steps from check-in to consultation.</h2>
          </div>

          <div className="grid-3">
            <div className="card">
              <span className="badge badge-teal">Step 1</span>
              <h3 style={{ marginTop: '0.85rem', fontSize: '1.12rem' }}>Open a Daily Queue</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                Clinic owners register their clinic, configure average service duration, and open
                their daily queue session in one click.
              </p>
            </div>
            <div className="card">
              <span className="badge badge-teal">Step 2</span>
              <h3 style={{ marginTop: '0.85rem', fontSize: '1.12rem' }}>Join & Get a Token</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                Patients browse active clinics, join the queue, and receive an atomic, sequential
                digital token with live wait estimates.
              </p>
            </div>
            <div className="card">
              <span className="badge badge-teal">Step 3</span>
              <h3 style={{ marginTop: '0.85rem', fontSize: '1.12rem' }}>Live Turn Updates</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                As reception calls, serves, completes, or skips tokens, every connected patient
                screen updates immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Patient & Clinic Benefits + Features */}
      <section id="features" className="section section-alt">
        <div className="container">
          <div className="grid-2">
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <BellRing size={22} color="var(--teal-400)" />
                <h3 style={{ fontSize: '1.25rem' }}>For Patients</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
                {[
                  'Find registered clinics with active queue status',
                  'Receive a unique digital token with zero duplicate joins',
                  'Track exact queue position and people ahead in real time',
                  'See clear estimated wait times based on clinic service pace',
                  'Leave an active queue anytime if plans change'
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={17} color="var(--teal-400)" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <Stethoscope size={22} color="var(--teal-400)" />
                <h3 style={{ fontSize: '1.25rem' }}>For Clinics</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
                {[
                  'Fast operational desk built for receptionists, not bloated charts',
                  'One-click Call Next, Start Serving, Complete, and Skip actions',
                  'Pause and resume queue intake during breaks',
                  'Configurable average service duration per clinic',
                  'Strict state transitions prevent double-calling tokens'
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={17} color="var(--teal-400)" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy & Security */}
      <section id="security" className="section">
        <div className="container">
          <div className="card-elevated" style={{ display: 'grid', gap: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <ShieldCheck size={28} color="var(--teal-400)" />
              <div>
                <h2 style={{ fontSize: '1.45rem' }}>Privacy & Security by Design</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  TURNORA is strictly a queue management platform — not an electronic health record.
                </p>
              </div>
            </div>
            <div className="grid-3">
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <Lock size={18} color="var(--teal-400)" style={{ marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: '0.95rem' }}>Verified Google Sign-In</strong>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    ID tokens are verified server-side and exchanged for HTTP-only JWT session cookies.
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <Lock size={18} color="var(--teal-400)" style={{ marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: '0.95rem' }}>Zero Medical Data</strong>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    Only basic identity and queue token timestamps are stored. No diagnoses or clinical notes.
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <Lock size={18} color="var(--teal-400)" style={{ marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: '0.95rem' }}>Authorized Real-Time Rooms</strong>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    Socket.IO rooms are authenticated and never broadcast sensitive patient details.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
