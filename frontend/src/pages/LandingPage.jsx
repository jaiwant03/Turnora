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

      {/* Why TURNORA Section */}
      <section id="problem" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-amber">Why TURNORA</span>
            <h2 className="section-title">A Better Way to Experience Every Clinic Visit.</h2>
            <p className="section-desc">
              Healthcare visits should be about getting the care you need, not wondering how long
              you will have to wait.
            </p>
          </div>

          {/* Section A – The Real-World Problem */}
          <div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>
              The Waiting Room Experience Needs to Change.
            </h3>
            <div className="grid-4">
              <div className="card card-interactive">
                <Clock size={26} color="var(--teal-primary)" />
                <h4 style={{ marginTop: '0.85rem', fontSize: '1.06rem' }}>
                  Unpredictable Waiting Times
                </h4>
                <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Patients often arrive without knowing how many people are ahead or how long the
                  wait might take.
                </p>
              </div>
              <div className="card card-interactive">
                <Users size={26} color="var(--teal-primary)" />
                <h4 style={{ marginTop: '0.85rem', fontSize: '1.06rem' }}>
                  Crowded Waiting Rooms
                </h4>
                <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Patients spend unnecessary time inside crowded clinic reception areas.
                </p>
              </div>
              <div className="card card-interactive">
                <Activity size={26} color="var(--teal-primary)" />
                <h4 style={{ marginTop: '0.85rem', fontSize: '1.06rem' }}>
                  Manual Queue Management
                </h4>
                <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Paper tokens and manual calling make it harder for receptionists to coordinate
                  patient flow.
                </p>
              </div>
              <div className="card card-interactive">
                <EyeOff size={26} color="var(--teal-primary)" />
                <h4 style={{ marginTop: '0.85rem', fontSize: '1.06rem' }}>No Queue Visibility</h4>
                <p style={{ marginTop: '0.45rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Without live queue information, patients repeatedly need to ask receptionists
                  about their turn.
                </p>
              </div>
            </div>
          </div>

          {/* Section B – The Impact of Traditional Queues */}
          <div className="subsection-block">
            <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>
              When Queues Become a Daily Frustration.
            </h3>
            <div className="grid-3">
              <div className="card">
                <span className="badge badge-amber">Impact on Patients</span>
                <p style={{ marginTop: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                  Waiting blindly creates stress, disrupts work or family schedules, and forces
                  patients to remain near the reception desk so they do not miss their name.
                </p>
              </div>
              <div className="card">
                <span className="badge badge-amber">Impact on Receptionists</span>
                <p style={{ marginTop: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                  Front-desk staff juggle check-ins, repeated wait-time inquiries, and manual
                  adjustments whenever a patient steps out or cancels.
                </p>
              </div>
              <div className="card">
                <span className="badge badge-amber">Impact on Clinic Operations</span>
                <p style={{ marginTop: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                  Lobby congestion and uncoordinated handoffs slow down daily consultations and make
                  clinic flow harder to organize.
                </p>
              </div>
            </div>
          </div>

          {/* Section C – Introducing TURNORA */}
          <div className="subsection-block">
            <div className="hero-grid" style={{ gap: '2rem', alignItems: 'center' }}>
              <div>
                <span className="badge badge-teal">Introducing TURNORA</span>
                <h3 style={{ fontSize: '1.55rem', marginTop: '0.7rem' }}>
                  Meet a Smarter Way to Manage Your Clinic Queue.
                </h3>
                <p style={{ marginTop: '0.65rem', color: 'var(--text-secondary)', fontSize: '0.98rem' }}>
                  TURNORA connects patients and clinics through a digital queue management
                  experience. Patients can join queues, receive digital tokens and follow their
                  progress, while clinic staff can manage patient flow through an organized
                  operational interface.
                </p>
              </div>
              <div className="grid-2" style={{ gap: '1rem', alignItems: 'center' }}>
                <img
                  src={patientQueueImg}
                  alt="Patient viewing live TURNORA digital queue token"
                  className="blend-illustration"
                  style={{ maxHeight: '240px', width: '100%', objectFit: 'contain' }}
                />
                <img
                  src={clinicDeskImg}
                  alt="Clinic receptionist managing patient queue on a tablet"
                  className="blend-illustration"
                  style={{ maxHeight: '240px', width: '100%', objectFit: 'contain' }}
                />
              </div>
            </div>
          </div>

          {/* Section D – Traditional Queues vs TURNORA */}
          <div className="subsection-block">
            <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>
              From Manual Waiting to Digital Queue Management.
            </h3>
            <div className="grid-2">
              <div className="card" style={{ padding: '1.75rem' }}>
                <span className="badge badge-muted">Traditional Approach</span>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '1rem 0 0',
                    display: 'grid',
                    gap: '0.65rem',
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
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <Clock size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-soft" style={{ padding: '1.75rem', borderColor: 'var(--border-strong)' }}>
                <span className="badge badge-teal">TURNORA Approach</span>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '1rem 0 0',
                    display: 'grid',
                    gap: '0.65rem'
                  }}
                >
                  {[
                    'Digital tokens.',
                    "Queue information on the patient's device.",
                    'Live queue progress.',
                    'Organized receptionist controls.',
                    'Estimated waiting-time visibility.'
                  ].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <CheckCircle2 size={17} color="var(--teal-primary)" style={{ flexShrink: 0 }} />
                      <span style={{ fontWeight: 500 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Section E – Why People Choose TURNORA */}
          <div className="subsection-block">
            <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>
              Designed Around Real Clinic Needs.
            </h3>
            <div className="grid-5">
              {[
                {
                  title: 'Convenience for Patients',
                  desc: 'Join open clinic queues digitally and check your turn from anywhere.'
                },
                {
                  title: 'Queue Visibility',
                  desc: 'See people ahead and estimated waiting time update as the queue moves.'
                },
                {
                  title: 'Organized Operations',
                  desc: 'Open, pause, resume, and close daily sessions in one clean desk.'
                },
                {
                  title: 'Simpler Token Flow',
                  desc: 'Sequential digital tokens prevent duplicates and reduce desk confusion.'
                },
                {
                  title: 'Connected Workflows',
                  desc: 'Patient screens and receptionist actions stay synchronized in real time.'
                }
              ].map((val) => (
                <div key={val.title} className="card" style={{ padding: '1.15rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--green-deep)' }}>
                    {val.title}
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section F – Closing Message */}
          <div
            className="card"
            style={{
              marginTop: '2.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem',
              padding: '1.75rem 2rem'
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.35rem' }}>Less Time Wondering. More Time Living.</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.35rem', maxWidth: '58ch' }}>
                TURNORA makes clinic queue management more transparent, convenient and organized for
                everyone involved.
              </p>
            </div>
            <Link to="/signup" className="btn btn-primary btn-lg">
              Get Started <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-teal">How It Works</span>
            <h2 className="section-title">From Clinic Discovery to Your Turn. Made Simple.</h2>
            <p className="section-desc">
              TURNORA connects patients and clinic staff through one streamlined digital queue
              experience.
            </p>
          </div>

          {/* Section A – Patient Journey (5-Step Connected Timeline) */}
          <div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Patient Journey</h3>
            <div className="timeline-grid">
              {[
                {
                  num: 1,
                  title: 'Create Your Account',
                  desc: 'Patients access TURNORA through the existing registration and authentication flow.'
                },
                {
                  num: 2,
                  title: 'Discover a Clinic',
                  desc: 'Patients browse participating clinics using the existing clinic discovery functionality.'
                },
                {
                  num: 3,
                  title: 'Join the Digital Queue',
                  desc: 'Patients select an available clinic queue and use the existing queue joining workflow.'
                },
                {
                  num: 4,
                  title: 'Receive Your Digital Token',
                  desc: 'The application displays the generated token and relevant queue information.'
                },
                {
                  num: 5,
                  title: 'Track Your Turn',
                  desc: 'Patients monitor their queue position, estimated waiting time and status in real time.'
                }
              ].map((step, idx) => (
                <div key={step.num} className="timeline-step">
                  <div className="timeline-connector">
                    <span className="timeline-dot">
                      <AnimatedNumber value={step.num} />
                    </span>
                    {idx < 4 && <span className="timeline-line" aria-hidden="true" />}
                  </div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--teal-primary)' }}>
                    STEP {step.num}
                  </div>
                  <h4 style={{ fontSize: '1.02rem' }}>{step.title}</h4>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section B – A Better Experience for Clinics */}
          <div className="subsection-block">
            <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>
              Clinic Queue Management, Made More Organized.
            </h3>
            <div className="grid-4">
              {[
                {
                  step: 1,
                  title: 'Access the Clinic Interface',
                  desc: 'Authorized clinic staff access their existing account.'
                },
                {
                  step: 2,
                  title: 'Manage the Queue',
                  desc: 'View the available patient queue through the existing interface.'
                },
                {
                  step: 3,
                  title: 'Call the Next Patient',
                  desc: 'Use the existing Call Next functionality to progress the queue.'
                },
                {
                  step: 4,
                  title: 'Keep the Queue Updated',
                  desc: 'The system updates relevant queue information automatically in real time.'
                }
              ].map((item) => (
                <div key={item.step} className="card card-interactive">
                  <span className="badge badge-emerald">
                    STEP <AnimatedNumber value={item.step} />
                  </span>
                  <h4 style={{ marginTop: '0.8rem', fontSize: '1.05rem' }}>{item.title}</h4>
                  <p style={{ marginTop: '0.4rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section C – Understanding Your Digital Token */}
          <div className="subsection-block">
            <div className="hero-grid" style={{ gap: '2rem', alignItems: 'center' }}>
              <div>
                <span className="badge badge-teal">Token Breakdown</span>
                <h3 style={{ fontSize: '1.45rem', marginTop: '0.65rem' }}>
                  Your Queue. Clearly Presented.
                </h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                  Every active patient token presents five essential pieces of live queue
                  information at a glance (sample values shown below are illustrative):
                </p>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '1rem 0 0',
                    display: 'grid',
                    gap: '0.55rem'
                  }}
                >
                  {[
                    'Digital token number assigned sequentially on join',
                    'Current queue position among waiting patients',
                    'People ahead currently in the active queue',
                    'Estimated waiting time (active ahead × average service duration)',
                    'Live queue status (WAITING, CALLED, SERVING)'
                  ].map((line) => (
                    <li key={line} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                      <CheckCircle2 size={16} color="var(--teal-primary)" style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: '0.92rem' }}>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-featured-teal">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1rem'
                  }}
                >
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, opacity: 0.9 }}>
                    Illustrative Token Interface
                  </span>
                  <span
                    className="badge"
                    style={{
                      background: 'rgba(255,255,255,0.2)',
                      color: '#FFFFFF',
                      borderColor: 'rgba(255,255,255,0.35)'
                    }}
                  >
                    WAITING
                  </span>
                </div>
                <div style={{ fontSize: '0.84rem', opacity: 0.9 }}>Sample Clinic Queue</div>
                <div style={{ fontSize: '2.75rem', fontWeight: 800, lineHeight: 1.1, marginTop: '0.2rem' }}>
                  <AnimatedNumber value={14} prefix="#" />
                </div>
                <div
                  className="grid-3"
                  style={{
                    marginTop: '1.15rem',
                    paddingTop: '0.9rem',
                    borderTop: '1px solid rgba(255,255,255,0.22)'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.76rem', opacity: 0.85 }}>Queue Position</div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                      <AnimatedNumber value={4} prefix="#" />
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.76rem', opacity: 0.85 }}>People Ahead</div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                      <AnimatedNumber value={3} />
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.76rem', opacity: 0.85 }}>Estimated Wait</div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                      <AnimatedNumber value={30} prefix="~" suffix="m" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section D – How Live Queue Updates Work */}
          <div className="subsection-block">
            <h3 style={{ fontSize: '1.3rem', marginBottom: '0.45rem' }}>
              Stay Connected as the Queue Moves.
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              When a clinic receptionist updates the queue, TURNORA updates connected patient
              screens automatically.
            </p>
            <div className="grid-4">
              {[
                {
                  badge: '1 • Reception Action',
                  text: 'Clinic receptionist calls the next patient.'
                },
                {
                  badge: '2 • Queue Update',
                  text: 'The queue progresses and records the updated token state.'
                },
                {
                  badge: '3 • Live Sync',
                  text: 'Relevant patient queue information updates automatically.'
                },
                {
                  badge: '4 • Patient Screen',
                  text: 'The patient can view the latest available queue information.'
                }
              ].map((item, i) => (
                <div
                  key={item.badge}
                  className="card card-bubble"
                  style={{ padding: '1.25rem', animationDelay: `${i * 0.3}s` }}
                >
                  <span className="badge badge-teal">{item.badge}</span>
                  <p style={{ marginTop: '0.65rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section E – Final Message */}
          <div
            className="card-soft"
            style={{
              marginTop: '2.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem',
              padding: '1.75rem 2rem'
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.35rem' }}>Every Turn, More Organized.</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.35rem', maxWidth: '58ch' }}>
                Whether you are joining a queue or managing one, TURNORA helps make the clinic
                experience clearer and easier to follow.
              </p>
            </div>
            <Link to="/signup" className="btn btn-primary btn-lg">
              Get Started <ArrowRight size={18} />
            </Link>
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

      {/* Security Section */}
      <section id="security" className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-teal">Security &amp; Privacy</span>
            <h2 className="section-title">Your Information Deserves Care.</h2>
            <p className="section-desc">
              We believe a convenient digital clinic experience should also be designed with
              responsible access and information handling.
            </p>
          </div>

          <div className="grid-2" style={{ gap: '1.5rem' }}>
            {/* Section A – Account Authentication */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
                <Lock size={20} color="var(--teal-primary)" />
                <span className="badge badge-teal">Account Authentication</span>
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Secure Access Starts With Your Account.</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.55rem', fontSize: '0.93rem' }}>
                Users sign in through Google, and TURNORA verifies your account identity before
                starting a protected session.
              </p>
            </div>

            {/* Section B – Role-Based Access */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
                <Users size={20} color="var(--teal-primary)" />
                <span className="badge badge-emerald">Role-Based Access</span>
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Relevant Access for Every Role.</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.55rem', fontSize: '0.93rem' }}>
                TURNORA distinguishes between Patient accounts and Clinic Owner accounts. Account
                permissions keep clinic queue desk actions restricted to clinic owners and personal
                token actions restricted to patients.
              </p>
            </div>

            {/* Section C – Application Protection */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
                <ShieldCheck size={20} color="var(--teal-primary)" />
                <span className="badge badge-teal">Application Protection</span>
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Built With Responsible Access in Mind.</h3>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0.75rem 0 0',
                  display: 'grid',
                  gap: '0.5rem',
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)'
                }}
              >
                {[
                  'Protected screens and verified sessions for every signed-in user',
                  'Clinic and token ownership checks before any updates are saved',
                  'Strict input checks before queue or clinic changes are accepted',
                  'Request rate limits and protected session handling across the platform'
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <CheckCircle2 size={16} color="var(--teal-primary)" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section D – Data Handling */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
                <EyeOff size={20} color="var(--teal-primary)" />
                <span className="badge badge-teal">Data Handling</span>
              </div>
              <h3 style={{ fontSize: '1.2rem' }}>Thoughtful Handling of Your Information.</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.55rem', fontSize: '0.93rem' }}>
                TURNORA stores only the basic profile fields needed for sign-in (name, email,
                profile image, and account role), clinic directory details, and queue token
                timestamps. No medical records, diagnoses, or clinical notes are collected.
              </p>
            </div>
          </div>

          {/* Section E – User Trust */}
          <div className="card-soft" style={{ marginTop: '1.5rem', padding: '1.75rem 2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.55rem' }}>
              <ShieldCheck size={22} color="var(--teal-primary)" />
              <h3 style={{ fontSize: '1.25rem' }}>
                Technology Should Make Healthcare Simpler, Not Less Trustworthy.
              </h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', maxWidth: '78ch' }}>
              Clear account access, role boundaries, and focused queue-only data handling keep
              TURNORA transparent for both patients and clinic teams. Live queue updates are also
              scoped to signed-in sessions so clinic staff views remain restricted to the clinic
              owner.
            </p>
          </div>

          {/* Section F – Closing Message */}
          <div
            className="card"
            style={{
              marginTop: '1.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem',
              padding: '1.75rem 2rem'
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.35rem' }}>Experience TURNORA With Confidence.</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.35rem', maxWidth: '58ch' }}>
                Explore a more organized clinic queue experience through a platform designed around
                convenience, clarity and responsible access.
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
