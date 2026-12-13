import {
  Activity,
  ArrowRight,
  BellRing,
  Building2,
  CheckCircle2,
  Clock,
  EyeOff,
  Lock,
  Radio,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  Ticket,
  Users
} from 'lucide-react';
import { Link } from 'react-router-dom';
import clinicDeskImg from '../assets/clinic-desk.jpg';
import heroClinicImg from '../assets/hero-clinic.jpg';
import patientQueueImg from '../assets/patient-queue.jpg';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { AppLayout } from '../layouts/AppLayout';

export function LandingPage() {
  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="badge badge-teal">SMARTER CLINIC QUEUE MANAGEMENT</span>
            <h1 className="hero-title">
              Your Time Matters.{' '}
              <span className="hero-accent">Your Turn Is Closer.</span>
            </h1>
            <p className="hero-subtitle">
              Skip crowded waiting rooms and uncertain waiting times. Join clinic queues digitally,
              track your position in real time, and arrive knowing when your turn is approaching.
            </p>
            <div className="hero-cta">
              <Link to="/signup" className="btn btn-primary btn-lg">
                Get Started <ArrowRight size={18} />
              </Link>
              <a href="#problem" className="btn btn-secondary btn-lg">
                Discover TURNORA
              </a>
            </div>
            <p
              style={{
                marginTop: '1.2rem',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <CheckCircle2 size={17} color="var(--teal-primary)" />
              Less waiting. Better experiences. More organized clinics.
            </p>

            <div className="grid-3" style={{ marginTop: '1.4rem', gap: '0.85rem' }}>
              <div className="card" style={{ padding: '0.95rem 1rem', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--teal-primary)' }}>
                  Digital Tokens
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  Sequential tokens without physical lines
                </div>
              </div>
              <div className="card" style={{ padding: '0.95rem 1rem', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--teal-primary)' }}>
                  Live Queue Updates
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  Real-time Socket.IO status sync
                </div>
              </div>
              <div className="card" style={{ padding: '0.95rem 1rem', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--teal-primary)' }}>
                  Estimated Waiting Times
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  Calculated from active queue pace
                </div>
              </div>
            </div>
          </div>

          <div className="hero-visual-stack" style={{ gap: '0.95rem' }}>
            <div className="hero-illustration-frame float-gentle" style={{ padding: '0.75rem' }}>
              <img
                src={heroClinicImg}
                alt="Modern sunlit clinic reception with a patient viewing a digital queue token on a smartphone"
                style={{ maxHeight: '310px', width: '100%', objectFit: 'cover' }}
              />
            </div>

            <div className="card-featured-teal" style={{ padding: '1.35rem 1.5rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  marginBottom: '0.85rem'
                }}
              >
                <span style={{ fontSize: '0.82rem', fontWeight: 700, opacity: 0.9 }}>
                  Illustrative Preview • Live Token Card
                </span>
                <span
                  className="badge"
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    color: '#FFFFFF',
                    borderColor: 'rgba(255,255,255,0.3)'
                  }}
                >
                  OPEN
                </span>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: '0.75rem',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>Token</div>
                  <div style={{ fontSize: '1.65rem', fontWeight: 800 }}>
                    <AnimatedNumber value={14} prefix="#" />
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>Position</div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                    <AnimatedNumber value={4} prefix="#" />
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>Ahead</div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                    <AnimatedNumber value={3} />
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>Est. Wait</div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                    <AnimatedNumber value={30} prefix="~" suffix="m" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why TURNORA Section */}
      <section id="problem" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-amber">Why TURNORA</span>
            <h2 className="section-title">
              Healthcare Shouldn&apos;t Begin With Hours of Waiting.
            </h2>
            <p className="section-desc">
              TURNORA brings clarity, convenience and organization to every clinic visit.
            </p>
          </div>

          <div className="grid-4">
            <div className="card card-interactive">
              <Clock size={26} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.08rem' }}>
                Unpredictable Clinic Waiting Times
              </h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Patients arrive without knowing how many people are ahead or roughly how long the
                wait will take.
              </p>
            </div>
            <div className="card card-interactive">
              <Users size={26} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.08rem' }}>Crowded Waiting Rooms</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Without digital queue tracking, everyone waits on-site in crowded reception areas
                at the same time.
              </p>
            </div>
            <div className="card card-interactive">
              <Activity size={26} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.08rem' }}>Manual Token Management</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Paper clipboards make skipped patients, walk-outs, and sequential calling harder to
                coordinate.
              </p>
            </div>
            <div className="card card-interactive">
              <EyeOff size={26} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.08rem' }}>
                Lack of Visibility Into Queue Progress
              </h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Patients cannot see live movement, leading to repeated questions at the reception
                desk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-teal">How It Works</span>
            <h2 className="section-title">Three Simple Steps. A Better Clinic Experience.</h2>
          </div>

          <div className="grid-3">
            <div className="card card-interactive">
              <span className="badge badge-teal">
                STEP <AnimatedNumber value={1} />
              </span>
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.15rem' }}>Discover a Clinic</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Find a participating clinic and explore its available queue.
              </p>
            </div>
            <div className="card card-interactive">
              <span className="badge badge-teal">
                STEP <AnimatedNumber value={2} />
              </span>
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.15rem' }}>Get Your Digital Token</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Join the queue and receive your digital token.
              </p>
            </div>
            <div className="card card-interactive">
              <span className="badge badge-teal">
                STEP <AnimatedNumber value={3} />
              </span>
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.15rem' }}>Follow Your Turn Live</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Track your queue position and estimated waiting time as the clinic processes
                patients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-teal">Features</span>
            <h2 className="section-title">Everything You Need for a Smarter Clinic Visit.</h2>
          </div>

          <div className="grid-3">
            <div className="card card-interactive">
              <Ticket size={24} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.85rem', fontSize: '1.08rem' }}>Digital Tokens</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Receive your queue token digitally without standing in a physical line.
              </p>
            </div>
            <div className="card card-interactive">
              <Activity size={24} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.85rem', fontSize: '1.08rem' }}>Live Queue Tracking</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Follow your queue position as the clinic processes patients.
              </p>
            </div>
            <div className="card card-interactive">
              <Clock size={24} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.85rem', fontSize: '1.08rem' }}>Estimated Waiting Time</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Understand the approximate time remaining before your turn.
              </p>
            </div>
            <div className="card card-interactive">
              <Radio size={24} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.85rem', fontSize: '1.08rem' }}>Real-Time Queue Updates</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Receive updated queue information through the existing real-time communication
                implementation.
              </p>
            </div>
            <div className="card card-interactive">
              <Stethoscope size={24} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.85rem', fontSize: '1.08rem' }}>Smart Clinic Operations</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Give clinic staff an organized interface to manage patient queues.
              </p>
            </div>
            <div className="card card-interactive">
              <Smartphone size={24} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.85rem', fontSize: '1.08rem' }}>
                Simple Patient Experience
              </h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Access essential queue information through an intuitive interface.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Patient and Clinic Benefits */}
      <section className="section">
        <div className="container" style={{ display: 'grid', gap: '2rem' }}>
          <div className="section-header" style={{ marginBottom: '0.5rem' }}>
            <span className="badge badge-teal">Built for Both Sides</span>
            <h2 className="section-title">One Platform. Two Better Experiences.</h2>
          </div>

          <div className="grid-2" style={{ alignItems: 'stretch' }}>
            <div className="card-soft" style={{ padding: '2rem', display: 'grid', gap: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.65rem' }}>
                  <BellRing size={20} color="var(--teal-primary)" />
                  <span className="badge badge-teal">FOR PATIENTS</span>
                </div>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0.85rem 0 0',
                    display: 'grid',
                    gap: '0.7rem'
                  }}
                >
                  {[
                    'Join clinic queues digitally.',
                    'View digital tokens.',
                    'Track queue progress.',
                    'Check estimated waiting time.',
                    'Reduce uncertainty around clinic visits.'
                  ].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <CheckCircle2 size={17} color="var(--teal-primary)" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <img
                src={patientQueueImg}
                alt="Patient seated in a clinic lounge checking their digital queue token"
                className="blend-illustration"
                style={{ maxHeight: '260px', width: '100%', objectFit: 'contain' }}
              />
            </div>

            <div className="card" style={{ padding: '2rem', display: 'grid', gap: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.65rem' }}>
                  <Stethoscope size={20} color="var(--teal-primary)" />
                  <span className="badge badge-emerald">FOR CLINICS</span>
                </div>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0.85rem 0 0',
                    display: 'grid',
                    gap: '0.7rem'
                  }}
                >
                  {[
                    'Organize patient queues.',
                    'Manage digital tokens.',
                    'View waiting patients.',
                    'Call the next patient.',
                    'Maintain a streamlined reception workflow.'
                  ].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <CheckCircle2 size={17} color="var(--status-success)" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <img
                src={clinicDeskImg}
                alt="Clinic staff managing digital patient tokens on a tablet"
                className="blend-illustration"
                style={{ maxHeight: '260px', width: '100%', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Experience Section */}
      <section className="section section-alt">
        <div className="container" style={{ display: 'grid', gap: '1.75rem' }}>
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="badge badge-teal">Product Experience</span>
            <h2 className="section-title">Designed Around Real Clinic Workflows.</h2>
            <p className="section-desc">
              Illustrative previews of TURNORA&apos;s actual patient and clinic reception screens.
            </p>
          </div>

          <div className="grid-4" style={{ textAlign: 'center' }}>
            {[
              { badge: 'WAITING', cls: 'badge-sky', desc: 'Patient joined and sees live people ahead.' },
              { badge: 'CALLED', cls: 'badge-amber', desc: 'Reception alerts the patient to approach desk.' },
              { badge: 'SERVING', cls: 'badge-teal', desc: 'Patient is currently in consultation.' },
              { badge: 'COMPLETED', cls: 'badge-emerald', desc: 'Visit finished; next waiting token advances.' }
            ].map((step, index) => (
              <div
                key={step.badge}
                className="card card-bubble"
                style={{
                  padding: '1.35rem 1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  animationDelay: `${index * 0.35}s`
                }}
              >
                <span className={`badge ${step.cls}`}>{step.badge}</span>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.65rem' }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="grid-4">
            <div className="card">
              <Building2 size={22} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.75rem', fontSize: '1.02rem' }}>Patient Experience</h3>
              <p style={{ marginTop: '0.35rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Browse registered clinics, check open queue sessions, and join with one tap.
              </p>
            </div>
            <div className="card">
              <Ticket size={22} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.75rem', fontSize: '1.02rem' }}>Digital Token Interface</h3>
              <p style={{ marginTop: '0.35rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                High-contrast token card showing #Number, queue position, and estimated wait time.
              </p>
            </div>
            <div className="card">
              <Radio size={22} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.75rem', fontSize: '1.02rem' }}>Live Queue Tracking</h3>
              <p style={{ marginTop: '0.35rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Socket.IO updates reflect called, serving, paused, or closed queue changes live.
              </p>
            </div>
            <div className="card">
              <Sparkles size={22} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.75rem', fontSize: '1.02rem' }}>
                Clinic Reception Interface
              </h3>
              <p style={{ marginTop: '0.35rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Operational desk for Call Next Patient, Serve, Complete, Skip, and Pause controls.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="section">
        <div className="container">
          <div className="card" style={{ padding: '2.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.5rem' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: 'var(--bg-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <ShieldCheck size={26} color="var(--teal-primary)" />
              </div>
              <div>
                <h2 style={{ fontSize: '1.55rem' }}>Your Information Deserves Care.</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  TURNORA is built strictly for clinic queue coordination — no medical records are
                  stored.
                </p>
              </div>
            </div>

            <div className="grid-3" style={{ gap: '1.25rem' }}>
              <div
                className="card-soft"
                style={{ padding: '1.25rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}
              >
                <Lock size={19} color="var(--teal-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: '0.98rem' }}>Verified Google Authentication</strong>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.3rem' }}>
                    Google ID tokens are verified on the backend and exchanged for HTTP-only JWT
                    session cookies.
                  </p>
                </div>
              </div>
              <div
                className="card-soft"
                style={{ padding: '1.25rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}
              >
                <Lock size={19} color="var(--teal-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: '0.98rem' }}>Role & Ownership Access Control</strong>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.3rem' }}>
                    API routes and Socket.IO rooms enforce clinic ownership and restrict patients to
                    their own tokens.
                  </p>
                </div>
              </div>
              <div
                className="card-soft"
                style={{ padding: '1.25rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}
              >
                <Lock size={19} color="var(--teal-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: '0.98rem' }}>Minimal Queue-Only Data</strong>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.3rem' }}>
                    Only basic profile identity and queue token timestamps are persisted, with Zod
                    validation and input sanitization.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call-To-Action Section */}
      <section className="section section-alt">
        <div className="container">
          <div
            className="card-featured-teal"
            style={{
              textAlign: 'center',
              padding: '3rem 1.75rem',
              display: 'grid',
              gap: '1rem',
              justifyItems: 'center'
            }}
          >
            <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.35rem)', color: '#FFFFFF' }}>
              Less Waiting. More Living.
            </h2>
            <p style={{ maxWidth: '52ch', opacity: 0.94 }}>
              A better clinic experience starts with a smarter queue. Discover a simpler way to
              manage your next visit with TURNORA.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '0.5rem' }}>
              <Link
                to="/signup"
                className="btn btn-lg"
                style={{ background: '#FFFFFF', color: 'var(--green-deep)' }}
              >
                Get Started Today <ArrowRight size={18} />
              </Link>
              <Link
                to="/login"
                className="btn btn-lg"
                style={{
                  background: 'rgba(255,255,255,0.16)',
                  color: '#FFFFFF',
                  borderColor: 'rgba(255,255,255,0.35)'
                }}
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
