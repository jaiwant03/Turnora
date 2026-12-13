import {
  Activity,
  ArrowLeftRight,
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
  Users,
  XCircle
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import clinicDeskImg from '../assets/clinic-desk.jpg';
import heroClinicImg from '../assets/hero-clinic.jpg';
import patientQueueImg from '../assets/patient-queue.jpg';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { AppLayout } from '../layouts/AppLayout';

export function LandingPage() {
  const heroHeadingRef = useRef(null);
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const node = heroHeadingRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setHeroVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setHeroVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="badge badge-teal">SMARTER CLINIC QUEUE MANAGEMENT</span>
            <h1 ref={heroHeadingRef} className="hero-title">
              <span className={`hero-line ${heroVisible ? 'visible' : ''}`}>
                Your Time Matters.
              </span>
              <span
                className={`hero-line hero-line-delay hero-accent ${heroVisible ? 'visible' : ''}`}
              >
                Your Turn Is Closer.
              </span>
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
                  Real-time queue status updates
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

      {/* Why TURNORA Section — Editorial + Asymmetrical + Comparison */}
      <section id="problem" className="section section-alt">
        <div className="container">
          {/* Section A: Editorial Introduction */}
          <div className="editorial-intro">
            <div>
              <span className="badge badge-amber">Why TURNORA</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)' }}>
                A Better Way to Experience Every Clinic Visit.
              </h2>
            </div>
            <div className="editorial-quote-box">
              Healthcare visits should be about getting the care you need, not wondering how long
              you will have to wait.
            </div>
          </div>

          {/* Section B: Asymmetrical Problem Layout */}
          <div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '1.1rem' }}>
              The Waiting Room Experience Needs to Change.
            </h3>
            <div className="asym-problem-grid">
              <div className="problem-featured-panel">
                <div>
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '16px',
                      background: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: 'var(--shadow-xs)'
                    }}
                  >
                    <Clock size={26} color="var(--teal-primary)" />
                  </div>
                  <h4 style={{ fontSize: '1.5rem', marginTop: '1.25rem' }}>
                    Unpredictable Waiting Times
                  </h4>
                  <p
                    style={{
                      color: 'var(--text-secondary)',
                      marginTop: '0.65rem',
                      fontSize: '1rem',
                      maxWidth: '44ch'
                    }}
                  >
                    Patients often arrive without knowing how many people are ahead or how long the
                    wait might take—turning a routine checkup into hours of uncertainty.
                  </p>
                </div>
                <img
                  src={patientQueueImg}
                  alt="Patient checking live clinic queue status on a smartphone"
                  className="blend-illustration"
                  style={{ maxHeight: '220px', width: '100%', objectFit: 'contain' }}
                />
              </div>

              <div className="problem-stack">
                <div className="problem-stack-item">
                  <Users size={22} color="var(--teal-primary)" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <div>
                    <h4 style={{ fontSize: '1.08rem' }}>Crowded Waiting Rooms</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '0.3rem' }}>
                      Patients spend unnecessary time inside crowded clinic reception areas.
                    </p>
                  </div>
                </div>
                <div className="problem-stack-item">
                  <Activity size={22} color="var(--teal-primary)" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <div>
                    <h4 style={{ fontSize: '1.08rem' }}>Manual Queue Management</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '0.3rem' }}>
                      Paper tokens and manual calling make it harder for receptionists to coordinate
                      patient flow.
                    </p>
                  </div>
                </div>
                <div className="problem-stack-item">
                  <EyeOff size={22} color="var(--teal-primary)" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <div>
                    <h4 style={{ fontSize: '1.08rem' }}>No Queue Visibility</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '0.3rem' }}>
                      Without live queue information, patients repeatedly need to ask receptionists
                      about their turn.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section C: Split-Screen Comparison */}
          <div className="subsection-block">
            <h3 style={{ fontSize: '1.35rem', marginBottom: '1.15rem' }}>
              Traditional Clinic Experience vs. The TURNORA Experience
            </h3>
            <div className="comparison-split">
              <div className="comparison-pane-muted">
                <span className="badge badge-muted">Traditional Clinic Experience</span>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '1.25rem 0 0',
                    display: 'grid',
                    gap: '0.85rem',
                    color: 'var(--text-secondary)'
                  }}
                >
                  {[
                    'Paper-based tokens.',
                    'Physical queue inquiries.',
                    'Limited queue visibility.',
                    'Manual patient calling.',
                    'Uncertain waiting experience.'
                  ].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <XCircle size={18} color="var(--status-error)" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="comparison-pane-teal">
                <span className="badge badge-teal">The TURNORA Experience</span>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '1.25rem 0 0',
                    display: 'grid',
                    gap: '0.85rem'
                  }}
                >
                  {[
                    'Digital tokens.',
                    "Queue information on the patient's device.",
                    'Live queue progress.',
                    'Organized receptionist controls.',
                    'Estimated waiting-time visibility.'
                  ].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <CheckCircle2 size={18} color="var(--teal-primary)" style={{ flexShrink: 0 }} />
                      <span style={{ fontWeight: 600 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Section D: Horizontal Editorial Strip */}
          <div className="subsection-block">
            <h3 style={{ fontSize: '1.35rem', marginBottom: '1.25rem' }}>
              Designed Around Real Clinic Needs.
            </h3>
            <div className="editorial-strip">
              {[
                {
                  title: 'Convenience for Patients',
                  desc: 'Join open queues digitally without standing at the front desk.'
                },
                {
                  title: 'Queue Visibility',
                  desc: 'Follow people ahead and estimated wait time at a glance.'
                },
                {
                  title: 'Organized Operations',
                  desc: 'Run daily sessions with pause, resume, and close controls.'
                },
                {
                  title: 'Simpler Token Flow',
                  desc: 'Sequential digital tokens prevent duplicates and confusion.'
                },
                {
                  title: 'Connected Workflows',
                  desc: 'Patient screens reflect reception updates in real time.'
                }
              ].map((val) => (
                <div key={val.title} className="editorial-strip-item">
                  <div style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--green-deep)' }}>
                    {val.title}
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>

            <div
              className="card"
              style={{
                marginTop: '2rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.25rem',
                padding: '1.65rem 2rem'
              }}
            >
              <div>
                <h4 style={{ fontSize: '1.3rem' }}>Less Time Wondering. More Time Living.</h4>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.3rem', maxWidth: '58ch' }}>
                  TURNORA makes clinic queue management more transparent, convenient and organized
                  for everyone involved.
                </p>
              </div>
              <Link to="/signup" className="btn btn-primary btn-lg">
                Get Started <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section — Timeline + Staff Flow + Connected Sync */}
      <section id="how-it-works" className="section">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem' }}>
            <span className="badge badge-teal">How It Works</span>
            <h2 className="section-title">From Clinic Discovery to Your Turn — Made Simple.</h2>
            <p className="section-desc">
              TURNORA connects patients and clinic staff through one streamlined digital queue
              experience.
            </p>
          </div>

          {/* Section B: Patient Journey (5-Step Connected Timeline) */}
          <div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.1rem' }}>Patient Journey</h3>
            <div className="timeline-grid">
              {[
                {
                  num: 1,
                  title: 'Create Your Account',
                  desc: 'Access TURNORA through the registration and sign-in flow.'
                },
                {
                  num: 2,
                  title: 'Discover a Clinic',
                  desc: 'Browse participating clinics and check open queues.'
                },
                {
                  num: 3,
                  title: 'Join the Digital Queue',
                  desc: 'Select an available clinic queue to enter the line.',
                  featured: true
                },
                {
                  num: 4,
                  title: 'Receive Your Digital Token',
                  desc: 'View your generated token number and queue position.'
                },
                {
                  num: 5,
                  title: 'Track Your Turn',
                  desc: 'Monitor position, estimated wait time, and live status.',
                  featured: true
                }
              ].map((step, idx) => (
                <div
                  key={step.num}
                  className="timeline-step"
                  style={
                    step.featured
                      ? { background: 'var(--bg-soft)', borderColor: 'var(--border-strong)' }
                      : undefined
                  }
                >
                  <div className="timeline-connector">
                    <span className="timeline-dot">
                      <AnimatedNumber value={step.num} />
                    </span>
                    {idx < 4 && <span className="timeline-line" aria-hidden="true" />}
                  </div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--teal-primary)' }}>
                    STEP {step.num}
                  </div>
                  <h4 style={{ fontSize: '1rem' }}>{step.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section C: Clinic Staff Journey (Alternating Split + Process Flow) */}
          <div className="subsection-block">
            <div className="hero-grid" style={{ gap: '2.25rem', alignItems: 'center' }}>
              <img
                src={clinicDeskImg}
                alt="Clinic staff managing queue operations on a digital tablet"
                className="blend-illustration"
                style={{ maxHeight: '340px', width: '100%', objectFit: 'contain' }}
              />
              <div>
                <span className="badge badge-emerald">Clinic Staff Journey</span>
                <h3 style={{ fontSize: '1.45rem', marginTop: '0.6rem', marginBottom: '1.25rem' }}>
                  Clinic Queue Management, Made More Organized.
                </h3>
                <div className="security-checklist">
                  {[
                    {
                      step: '01',
                      title: 'Access the Clinic Interface',
                      desc: 'Authorized clinic staff sign in to their clinic queue desk.'
                    },
                    {
                      step: '02',
                      title: 'Manage the Queue',
                      desc: 'View waiting tokens, open daily sessions, or pause intake.'
                    },
                    {
                      step: '03',
                      title: 'Call the Next Patient',
                      desc: 'Use Call Next to advance the queue one patient at a time.'
                    },
                    {
                      step: '04',
                      title: 'Keep the Queue Updated',
                      desc: 'Mark tokens as serving, completed, or skipped in real time.'
                    }
                  ].map((row) => (
                    <div key={row.step} className="security-check-row">
                      <span className="timeline-dot" style={{ width: '30px', height: '30px', fontSize: '0.78rem' }}>
                        {row.step}
                      </span>
                      <div>
                        <strong style={{ fontSize: '0.96rem' }}>{row.title}</strong>
                        <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                          {row.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section D: Connected Patient & Clinic Experience */}
          <div className="subsection-block">
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.35rem' }}>A Connected Patient and Clinic Experience</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                Every action at the clinic desk immediately keeps patient screens aligned.
              </p>
            </div>

            <div className="sync-bridge-grid">
              <div className="card-soft" style={{ padding: '1.75rem' }}>
                <span className="badge badge-teal">Patient Side</span>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '1rem 0 0',
                    display: 'grid',
                    gap: '0.65rem'
                  }}
                >
                  {['Join queue', 'Receive token', 'Track position', 'View status'].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 600 }}>
                      <CheckCircle2 size={17} color="var(--teal-primary)" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sync-bridge-node" aria-hidden="true">
                <ArrowLeftRight size={22} />
                <span>Live Sync</span>
              </div>

              <div className="card" style={{ padding: '1.75rem' }}>
                <span className="badge badge-emerald">Clinic Side</span>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '1rem 0 0',
                    display: 'grid',
                    gap: '0.65rem'
                  }}
                >
                  {['Manage queue', 'Call next patient', 'Serve patient', 'Update queue'].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 600 }}>
                      <CheckCircle2 size={17} color="var(--status-success)" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              className="card-soft"
              style={{
                marginTop: '2rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.25rem',
                padding: '1.65rem 2rem'
              }}
            >
              <div>
                <h4 style={{ fontSize: '1.3rem' }}>Every Turn, More Organized.</h4>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.3rem', maxWidth: '58ch' }}>
                  Whether you are joining a queue or managing one, TURNORA helps make the clinic
                  experience clearer and easier to follow.
                </p>
              </div>
              <Link to="/signup" className="btn btn-primary btn-lg">
                Get Started <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section — Asymmetric Showcase + Alternating Split */}
      <section id="features" className="section section-alt">
        <div className="container" style={{ display: 'grid', gap: '2rem' }}>
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="badge badge-teal">Features</span>
            <h2 className="section-title">Everything You Need for a Smarter Clinic Visit.</h2>
          </div>

          {/* Wide Showcase: Digital Tokens + Live Queue Tracking */}
          <div className="asym-problem-grid">
            <div className="card-featured-teal" style={{ display: 'grid', gap: '1.25rem' }}>
              <div className="grid-2" style={{ gap: '1.25rem' }}>
                <div>
                  <Ticket size={24} color="#FFFFFF" />
                  <h3 style={{ fontSize: '1.2rem', marginTop: '0.65rem', color: '#FFFFFF' }}>
                    Digital Tokens
                  </h3>
                  <p style={{ opacity: 0.92, fontSize: '0.92rem', marginTop: '0.35rem' }}>
                    Receive your queue token digitally without standing in a physical line.
                  </p>
                </div>
                <div>
                  <Activity size={24} color="#FFFFFF" />
                  <h3 style={{ fontSize: '1.2rem', marginTop: '0.65rem', color: '#FFFFFF' }}>
                    Live Queue Tracking
                  </h3>
                  <p style={{ opacity: 0.92, fontSize: '0.92rem', marginTop: '0.35rem' }}>
                    Follow your queue position as the clinic processes patients.
                  </p>
                </div>
              </div>
              <div
                style={{
                  background: 'rgba(255,255,255,0.14)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem 1.25rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '1rem'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>Illustrative Token</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                    <AnimatedNumber value={14} prefix="#" />
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>Queue Position</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                    <AnimatedNumber value={4} prefix="#" />
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>People Ahead</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                    <AnimatedNumber value={3} />
                  </div>
                </div>
              </div>
            </div>

            <div className="problem-stack">
              <div className="problem-stack-item">
                <Clock size={22} color="var(--teal-primary)" style={{ marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <h3 style={{ fontSize: '1.08rem' }}>Estimated Waiting Time</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '0.3rem' }}>
                    Understand the approximate time remaining before your turn.
                  </p>
                </div>
              </div>
              <div className="problem-stack-item">
                <Radio size={22} color="var(--teal-primary)" style={{ marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <h3 style={{ fontSize: '1.08rem' }}>Real-Time Queue Updates</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '0.3rem' }}>
                    Receive updated queue information through the existing real-time communication
                    implementation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Wide Horizontal Split: Smart Clinic Operations + Simple Patient Experience */}
          <div className="comparison-split" style={{ background: '#FFFFFF' }}>
            <div style={{ padding: '1.75rem 2rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <Stethoscope size={24} color="var(--teal-primary)" style={{ marginTop: '3px', flexShrink: 0 }} />
              <div>
                <h3 style={{ fontSize: '1.12rem' }}>Smart Clinic Operations</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '0.35rem' }}>
                  Give clinic staff an organized interface to manage patient queues.
                </p>
              </div>
            </div>
            <div
              style={{
                padding: '1.75rem 2rem',
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start',
                borderLeft: '1px solid var(--border-subtle)',
                background: 'var(--bg-soft)'
              }}
            >
              <Smartphone size={24} color="var(--teal-primary)" style={{ marginTop: '3px', flexShrink: 0 }} />
              <div>
                <h3 style={{ fontSize: '1.12rem' }}>Simple Patient Experience</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '0.35rem' }}>
                  Access essential queue information through an intuitive interface.
                </p>
              </div>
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
                Live updates reflect called, serving, paused, or closed queue changes immediately.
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

      {/* Security Section — Trust Centerpiece + Checklist + Data Handling */}
      <section id="security" className="section">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem' }}>
            <div
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '18px',
                background: 'var(--bg-soft)',
                border: '1px solid var(--border-strong)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
              }}
            >
              <ShieldCheck size={30} color="var(--teal-primary)" />
            </div>
            <h2 className="section-title">
              Your Clinic Experience Deserves Responsible Protection.
            </h2>
            <p className="section-desc">
              We believe a convenient digital clinic experience should also be designed with
              responsible access and information handling.
            </p>
          </div>

          {/* Section B: Split Trust Principles + Vertical Checklist */}
          <div className="security-split">
            <div className="card-featured-teal" style={{ display: 'grid', gap: '1.5rem' }}>
              <div>
                <span
                  className="badge"
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    color: '#FFFFFF',
                    borderColor: 'rgba(255,255,255,0.3)'
                  }}
                >
                  Account Authentication
                </span>
                <h3 style={{ fontSize: '1.25rem', marginTop: '0.75rem', color: '#FFFFFF' }}>
                  Verified Sign-In
                </h3>
                <p style={{ opacity: 0.92, fontSize: '0.94rem', marginTop: '0.4rem' }}>
                  Users sign in through Google, and TURNORA verifies account identity before
                  starting a protected session.
                </p>
              </div>
              <div style={{ paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.22)' }}>
                <span
                  className="badge"
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    color: '#FFFFFF',
                    borderColor: 'rgba(255,255,255,0.3)'
                  }}
                >
                  Role-Based Access
                </span>
                <h3 style={{ fontSize: '1.25rem', marginTop: '0.75rem', color: '#FFFFFF' }}>
                  Separate Patient &amp; Clinic Permissions
                </h3>
                <p style={{ opacity: 0.92, fontSize: '0.94rem', marginTop: '0.4rem' }}>
                  TURNORA distinguishes between Patient accounts and Clinic Owner accounts.
                  Permissions restrict actions according to account roles.
                </p>
              </div>
            </div>

            <div className="security-checklist">
              <div style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.15rem' }}>
                Application Protection Checklist
              </div>
              {[
                {
                  title: 'Protected Screens & Verified Sessions',
                  desc: 'Private patient and clinic screens require a verified active session.'
                },
                {
                  title: 'Clinic & Token Ownership Checks',
                  desc: 'Clinic owners manage only their clinics; patients control only their own tokens.'
                },
                {
                  title: 'Input Validation',
                  desc: 'All clinic profiles, queue actions, and status updates are validated before saving.'
                },
                {
                  title: 'Request Rate Limits',
                  desc: 'Safeguards limit repeated automated requests on sign-in and queue endpoints.'
                }
              ].map((item) => (
                <div key={item.title} className="security-check-row">
                  <CheckCircle2
                    size={19}
                    color="var(--teal-primary)"
                    style={{ marginTop: '2px', flexShrink: 0 }}
                  />
                  <div>
                    <strong style={{ fontSize: '0.95rem' }}>{item.title}</strong>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section C: Responsible Data Handling */}
          <div className="subsection-block">
            <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Responsible Data Handling</h3>
            <div className="comparison-split">
              <div className="comparison-pane-teal">
                <span className="badge badge-emerald">Information Used</span>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '1.1rem 0 0',
                    display: 'grid',
                    gap: '0.7rem'
                  }}
                >
                  {[
                    'Basic profile information (name, email, profile image, role).',
                    'Clinic directory details (name, address, contact, service pace).',
                    'Queue token timestamps (joined, called, started, completed).'
                  ].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <CheckCircle2 size={17} color="var(--status-success)" style={{ flexShrink: 0 }} />
                      <span style={{ fontWeight: 500 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="comparison-pane-muted">
                <span className="badge badge-muted">Information Not Collected</span>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '1.1rem 0 0',
                    display: 'grid',
                    gap: '0.7rem',
                    color: 'var(--text-secondary)'
                  }}
                >
                  {['Medical records.', 'Diagnoses.', 'Clinical notes.'].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <EyeOff size={17} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Section D: Full-Width Closing Trust Banner */}
          <div
            className="card-soft"
            style={{
              marginTop: '2rem',
              padding: '2rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem'
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.35rem' }}>
                Technology Should Make Healthcare Simpler, Not Less Trustworthy.
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.35rem', maxWidth: '64ch' }}>
                TURNORA aims to make clinic queue management more transparent, convenient, and
                organized while keeping responsible information handling in mind.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link to="/login" className="btn btn-secondary btn-lg">
                Sign In
              </Link>
              <Link to="/signup" className="btn btn-primary btn-lg">
                Get Started <ArrowRight size={18} />
              </Link>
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
