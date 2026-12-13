import {
  Activity,
  ArrowRight,
  BellRing,
  Building2,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lock,
  ShieldCheck,
  Smartphone,
  Stethoscope,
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
      {/* Hero Section (Full Initial Viewport) */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="badge badge-teal">SMARTER CLINIC QUEUE MANAGEMENT</span>
            <h1 className="hero-title">
              Your healthcare visit.{' '}
              <span className="hero-accent">Without the endless wait.</span>
            </h1>
            <p className="hero-subtitle">
              Skip the uncertainty of crowded waiting rooms. Join clinic queues digitally, track
              your place in real time, and know when your turn is approaching.
            </p>
            <div className="hero-cta">
              <Link to="/signup" className="btn btn-primary btn-lg">
                Get Started <ArrowRight size={18} />
              </Link>
              <a href="#how-it-works" className="btn btn-secondary btn-lg">
                Explore How It Works
              </a>
            </div>
            <p
              style={{
                marginTop: '1.25rem',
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

            <div className="grid-3" style={{ marginTop: '1.5rem', gap: '0.85rem' }}>
              <div className="card" style={{ padding: '0.95rem 1rem', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--teal-primary)' }}>
                  Atomic Tokens
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  Sequential numbers with zero duplicate joins
                </div>
              </div>
              <div className="card" style={{ padding: '0.95rem 1rem', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--teal-primary)' }}>
                  Live Socket.IO
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  Instant turn updates without refreshing
                </div>
              </div>
              <div className="card" style={{ padding: '0.95rem 1rem', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--teal-primary)' }}>
                  Privacy-First
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  Queue operations only, zero medical data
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

      {/* Section A – The Problem */}
      <section id="problem" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-amber">The Problem</span>
            <h2 className="section-title">
              Waiting should never be the hardest part of a clinic visit.
            </h2>
            <p className="section-desc">
              Traditional paper lists and verbal call-outs leave both patients and receptionists
              guessing throughout the day.
            </p>
          </div>

          <div className="grid-4">
            <div className="card card-interactive">
              <Clock size={26} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.08rem' }}>Uncertain Waiting Times</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Patients arrive without knowing how many people are ahead or when their turn is
                likely to arrive.
              </p>
            </div>
            <div className="card card-interactive">
              <Users size={26} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.08rem' }}>Crowded Reception Areas</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Without live remote tracking, everyone stays packed in the waiting room at once.
              </p>
            </div>
            <div className="card card-interactive">
              <Activity size={26} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.08rem' }}>Manual Token Management</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Paper clipboards make skipped turns, walk-outs, and re-ordering error-prone.
              </p>
            </div>
            <div className="card card-interactive">
              <HelpCircle size={26} color="var(--teal-primary)" />
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.08rem' }}>Repeated Status Questions</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Front-desk staff lose focus answering constant &ldquo;How much longer?&rdquo;
                inquiries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section B – The Solution */}
      <section className="section">
        <div className="container">
          <div className="hero-grid" style={{ gap: '1.75rem', alignItems: 'center' }}>
            <div className="hero-illustration-frame">
              <img
                src={patientQueueImg}
                alt="Patient comfortably seated in a modern clinic lounge checking their live TURNORA queue card"
                style={{ maxHeight: '440px', width: '100%', objectFit: 'contain' }}
              />
            </div>
            <div>
              <span className="badge badge-teal">The Solution</span>
              <h2 className="section-title">A smarter way to manage every turn.</h2>
              <p className="section-desc">
                TURNORA bridges the gap between the clinic front desk and every waiting patient.
                Staff open a daily queue session with one click, and patients receive real-time
                digital token updates from anywhere.
              </p>
              <div style={{ display: 'grid', gap: '0.85rem', marginTop: '1.35rem' }}>
                {[
                  'Atomic sequential token generation prevents duplicate numbers.',
                  'Live Socket.IO sync updates patient screens without page refreshes.',
                  'Clear estimated wait times calculated from active queue pace.'
                ].map((point) => (
                  <div key={point} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <CheckCircle2 size={18} color="var(--teal-primary)" style={{ flexShrink: 0 }} />
                    <span style={{ fontWeight: 500 }}>{point}</span>
                  </div>
                ))}
              </div>

              <div className="grid-2" style={{ marginTop: '1.5rem', gap: '1rem' }}>
                <div className="card-soft" style={{ padding: '1.1rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--green-deep)' }}>
                    Remote Queue Access
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    Patients check live position and people ahead before even walking into the lobby.
                  </p>
                </div>
                <div className="card-soft" style={{ padding: '1.1rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--green-deep)' }}>
                    Wait-Time Formula
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    Estimated Wait = Active Patients Ahead × Clinic Average Service Duration.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section C – How It Works */}
      <section id="how-it-works" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-teal">How It Works</span>
            <h2 className="section-title">Three simple steps to a calmer clinic visit.</h2>
          </div>

          <div className="grid-3">
            <div className="card card-interactive">
              <span className="badge badge-teal">
                Step <AnimatedNumber value={1} />
              </span>
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.15rem' }}>Find Your Clinic</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Browse registered clinics, check their address and average service pace, and see if
                their daily queue is open.
              </p>
            </div>
            <div className="card card-interactive">
              <span className="badge badge-teal">
                Step <AnimatedNumber value={2} />
              </span>
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.15rem' }}>Join Your Digital Queue</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Tap Join Queue to receive a unique sequential token tied to your verified account.
              </p>
            </div>
            <div className="card card-interactive">
              <span className="badge badge-teal">
                Step <AnimatedNumber value={3} />
              </span>
              <h3 style={{ marginTop: '0.9rem', fontSize: '1.15rem' }}>Track Your Turn Live</h3>
              <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Watch people ahead and estimated wait time update live as the clinic desk calls and
                serves each patient.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section D & E – Patient & Clinic Benefits */}
      <section id="features" className="section">
        <div className="container" style={{ display: 'grid', gap: '3rem' }}>
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div className="card-soft" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <BellRing size={22} color="var(--teal-primary)" />
                <span className="badge badge-teal">For Patients</span>
              </div>
              <h2 className="section-title" style={{ marginTop: 0 }}>
                Your time belongs to you.
              </h2>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '1.25rem 0 0',
                  display: 'grid',
                  gap: '0.75rem'
                }}
              >
                {[
                  'Unique digital tokens with duplicate-join protection',
                  'Live queue position and people-ahead counter',
                  'Transparent estimated waiting time',
                  'Real-time turn alerts via Socket.IO',
                  'One-tap Leave Queue anytime before your turn'
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <CheckCircle2 size={17} color="var(--teal-primary)" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <Stethoscope size={22} color="var(--teal-primary)" />
                <span className="badge badge-emerald">For Clinics</span>
              </div>
              <h2 className="section-title" style={{ marginTop: 0 }}>
                Better organized clinics. Smoother patient experiences.
              </h2>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '1.25rem 0 0',
                  display: 'grid',
                  gap: '0.75rem'
                }}
              >
                {[
                  'Focused operational desk for front-desk speed',
                  'One-click Call Next, Start Serving, Complete, and Skip',
                  'Pause and resume queue intake during breaks',
                  'Configurable average service duration per clinic',
                  'Simplified daily queue sessions with automatic close cleanup'
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <CheckCircle2 size={17} color="var(--status-success)" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid-4" style={{ textAlign: 'center' }}>
            {[
              { badge: 'WAITING', cls: 'badge-sky', desc: 'Patient joined and sees live people ahead.' },
              { badge: 'CALLED', cls: 'badge-amber', desc: 'Reception alerts the patient to approach desk.' },
              { badge: 'SERVING', cls: 'badge-teal', desc: 'Patient is currently in consultation.' },
              { badge: 'COMPLETED', cls: 'badge-emerald', desc: 'Visit finished; next waiting token advances.' }
            ].map((step) => (
              <div
                key={step.badge}
                className="card"
                style={{
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}
              >
                <span className={`badge ${step.cls}`}>{step.badge}</span>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.65rem' }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Section F – Product Preview */}
          <div>
            <div className="section-header" style={{ marginBottom: '1.75rem' }}>
              <span className="badge badge-teal">Product Preview</span>
              <h2 className="section-title">Designed for clarity on desktop and mobile.</h2>
            </div>

            <div className="grid-4">
              <div className="card">
                <Smartphone size={22} color="var(--teal-primary)" />
                <h3 style={{ marginTop: '0.75rem', fontSize: '1.02rem' }}>Patient Home</h3>
                <p style={{ marginTop: '0.35rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Personalized greeting, clinic search, and instant queue status badges.
                </p>
              </div>
              <div className="card">
                <CheckCircle2 size={22} color="var(--teal-primary)" />
                <h3 style={{ marginTop: '0.75rem', fontSize: '1.02rem' }}>Digital Token</h3>
                <p style={{ marginTop: '0.35rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  High-contrast token card showing #Number, people ahead, and wait estimate.
                </p>
              </div>
              <div className="card">
                <Activity size={22} color="var(--teal-primary)" />
                <h3 style={{ marginTop: '0.75rem', fontSize: '1.02rem' }}>Live Queue Tracking</h3>
                <p style={{ marginTop: '0.35rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Instant updates when the desk calls, serves, pauses, or closes a session.
                </p>
              </div>
              <div className="card">
                <Building2 size={22} color="var(--teal-primary)" />
                <h3 style={{ marginTop: '0.75rem', fontSize: '1.02rem' }}>Receptionist Desk</h3>
                <p style={{ marginTop: '0.35rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Spacious serving card, sequential waiting list, and one-tap controls.
                </p>
              </div>
            </div>

            <div
              style={{
                marginTop: '1.5rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem',
                alignItems: 'center',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-xl)',
                padding: '1.75rem'
              }}
            >
              <img
                src={clinicDeskImg}
                alt="Clinic coordinator managing an organized digital queue board on a tablet"
                className="blend-illustration"
                style={{ maxHeight: '320px' }}
              />
              <div>
                <span className="badge badge-teal">Operational Focus</span>
                <h3 style={{ fontSize: '1.45rem', marginTop: '0.75rem' }}>
                  Built for real clinic reception workflows
                </h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.55rem', fontSize: '0.95rem' }}>
                  No bloated analytics clutter—just the active patient, the waiting line, and fast
                  status transitions backed by MongoDB.
                </p>
                <div style={{ display: 'grid', gap: '0.65rem', marginTop: '1.15rem' }}>
                  {[
                    'Prominent Active Patient card with Call Next, Serve, Complete, and Skip',
                    'Sequential Waiting Queue list with real-time join updates',
                    'One-click Pause, Resume, and Close Daily Session controls'
                  ].map((item) => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <CheckCircle2 size={17} color="var(--teal-primary)" style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: '0.92rem', fontWeight: 500 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section G – Privacy and Security */}
      <section id="security" className="section section-alt">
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
                  justifyContent: 'center'
                }}
              >
                <ShieldCheck size={26} color="var(--teal-primary)" />
              </div>
              <div>
                <h2 style={{ fontSize: '1.5rem' }}>Your information deserves care.</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  TURNORA is strictly a queue management tool — zero medical records are stored.
                </p>
              </div>
            </div>

            <div className="grid-3" style={{ gap: '1.25rem' }}>
              <div className="card-soft" style={{ padding: '1.25rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <Lock size={19} color="var(--teal-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: '0.98rem' }}>Server-Verified Google Sign-In</strong>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.3rem' }}>
                    Google ID tokens are verified on the backend and exchanged for HTTP-only JWT
                    session cookies.
                  </p>
                </div>
              </div>
              <div className="card-soft" style={{ padding: '1.25rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <Lock size={19} color="var(--teal-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: '0.98rem' }}>Minimal Data Scope</strong>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.3rem' }}>
                    Only account identity and queue token timestamps are persisted in MongoDB.
                  </p>
                </div>
              </div>
              <div className="card-soft" style={{ padding: '1.25rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <Lock size={19} color="var(--teal-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: '0.98rem' }}>Role & Room Authorization</strong>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.3rem' }}>
                    Socket.IO rooms and API routes enforce clinic ownership and patient token
                    boundaries.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section H – Final CTA */}
      <section className="section">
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
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', color: '#FFFFFF' }}>
              Make your next clinic visit a little easier.
            </h2>
            <p style={{ maxWidth: '50ch', opacity: 0.92 }}>
              Join as a patient to track your turn live, or register your clinic to streamline
              daily check-ins.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '0.5rem' }}>
              <Link
                to="/signup"
                className="btn btn-lg"
                style={{ background: '#FFFFFF', color: 'var(--green-deep)' }}
              >
                Get Started <ArrowRight size={18} />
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
