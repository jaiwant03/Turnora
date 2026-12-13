import {
  Building2,
  Clock,
  History,
  MapPin,
  Phone,
  Radio,
  RefreshCw,
  Search,
  Ticket,
  Users
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import patientQueueImg from '../assets/patient-queue.jpg';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { ConfirmModal } from '../components/ConfirmModal';
import { EmptyState } from '../components/EmptyState';
import { ErrorBanner } from '../components/ErrorBanner';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { StatusBadge } from '../components/StatusBadge';
import { SuccessBanner } from '../components/SuccessBanner';
import { useAuth } from '../context/AuthContext';
import { useQueueSocket } from '../hooks/useQueueSocket';
import { AppLayout } from '../layouts/AppLayout';
import { fetchClinics } from '../services/clinicService';
import { joinQueue } from '../services/queueService';
import { fetchMyTokens, leaveQueue } from '../services/tokenService';
import { QUEUE_STATUS, TOKEN_STATUS } from '../utils/constants';
import { extractErrorMessage, formatMinutes, formatTime } from '../utils/formatters';

const ACTIVE_STATUSES = [TOKEN_STATUS.WAITING, TOKEN_STATUS.CALLED, TOKEN_STATUS.SERVING];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function PatientDashboard() {
  const { user } = useAuth();
  const [clinics, setClinics] = useState([]);
  const [tokens, setTokens] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [leaveTarget, setLeaveTarget] = useState(null);
  const [activeTab, setActiveTab] = useState('queue');

  const loadData = useCallback(async (searchQuery = '') => {
    try {
      const [clinicList, myTokens] = await Promise.all([
        fetchClinics(searchQuery ? { search: searchQuery } : {}),
        fetchMyTokens()
      ]);
      setClinics(clinicList);
      setTokens(myTokens);
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to load clinic and queue data.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const activeTokens = useMemo(
    () => tokens.filter((t) => ACTIVE_STATUSES.includes(t.status)),
    [tokens]
  );

  const recentTokens = useMemo(
    () => tokens.filter((t) => !ACTIVE_STATUSES.includes(t.status)),
    [tokens]
  );

  const primaryActiveToken = activeTokens[0] || null;
  const activeSessionId = primaryActiveToken?.sessionId?._id || null;

  useQueueSocket({
    sessionId: activeSessionId,
    onEvent: () => {
      loadData(search);
    }
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadData(search);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    setError('');
    setSuccessMessage('');
    try {
      await loadData(search);
      setSuccessMessage('Queue and clinic status refreshed.');
    } finally {
      setRefreshing(false);
    }
  };

  const handleJoinQueue = async (clinic) => {
    if (!clinic.activeQueue?._id) return;
    setActionLoading(true);
    setError('');
    setSuccessMessage('');
    try {
      const joined = await joinQueue({
        clinicId: clinic._id,
        sessionId: clinic.activeQueue._id
      });
      setSuccessMessage(`Joined ${clinic.name} queue with Token #${joined.token.tokenNumber}.`);
      await loadData(search);
    } catch (err) {
      setError(extractErrorMessage(err, 'Unable to join this queue.'));
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmLeave = async () => {
    if (!leaveTarget) return;
    setActionLoading(true);
    setError('');
    setSuccessMessage('');
    try {
      await leaveQueue(leaveTarget._id);
      setSuccessMessage(`Cancelled Token #${leaveTarget.tokenNumber} and left the queue.`);
      setLeaveTarget(null);
      await loadData(search);
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to leave the queue.'));
    } finally {
      setActionLoading(false);
    }
  };

  const jumpToSection = (tab, id) => {
    setActiveTab(tab);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const initials = (user?.name || 'P')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <AppLayout>
      <div className="page-shell">
        <div className="container">
          {/* Personalized Healthcare Header */}
          <div className="page-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, var(--teal-primary), var(--green-secondary))',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '1.05rem',
                  flexShrink: 0
                }}
                aria-hidden="true"
              >
                {initials}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="badge badge-teal">Patient</span>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                    {getGreeting()}
                  </span>
                </div>
                <h1 style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.85rem)', marginTop: '0.2rem' }}>
                  {user?.name}
                </h1>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => jumpToSection('clinics', 'find-clinics')}
              >
                <Search size={14} />
                Find Clinics
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => jumpToSection('history', 'queue-history')}
              >
                <History size={14} />
                History
              </button>
              <button
                type="button"
                onClick={handleRefresh}
                className="btn btn-ghost btn-sm"
                disabled={loading || refreshing}
              >
                <RefreshCw size={15} className={refreshing ? 'spin-icon' : undefined} />
                {refreshing ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
          </div>

          {error && (
            <div style={{ marginBottom: '1.5rem' }}>
              <ErrorBanner message={error} onDismiss={() => setError('')} />
            </div>
          )}

          {successMessage && (
            <div style={{ marginBottom: '1.5rem' }}>
              <SuccessBanner message={successMessage} onDismiss={() => setSuccessMessage('')} />
            </div>
          )}

          {loading ? (
            <LoadingSpinner message="Loading your queue status and clinics..." />
          ) : (
            <div style={{ display: 'grid', gap: '2.25rem' }}>
              {/* Active Token Hero Section */}
              <section id="my-queue" aria-label="Active Queue Token">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1rem'
                  }}
                >
                  <h2 style={{ fontSize: '1.25rem' }}>Your Active Token</h2>
                  {activeTokens.length > 0 && (
                    <span
                      className="badge badge-emerald"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                    >
                      <Radio size={13} />
                      Live Updates
                    </span>
                  )}
                </div>

                {activeTokens.length === 0 ? (
                  <div
                    className="card"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                      gap: '1.5rem',
                      alignItems: 'center'
                    }}
                  >
                    <img
                      src={patientQueueImg}
                      alt="Patient checking digital queue token"
                      className="blend-illustration"
                      style={{
                        maxHeight: '200px',
                        width: '100%',
                        objectFit: 'contain'
                      }}
                    />
                    <EmptyState
                      icon={Ticket}
                      title="No active queue token"
                      description="Select a clinic with an open queue below to receive your digital token and live wait estimate."
                    />
                  </div>
                ) : (
                  <div
                    className={activeTokens.length === 1 ? undefined : 'grid-2'}
                    style={
                      activeTokens.length === 1
                        ? { maxWidth: '680px', margin: '0 auto' }
                        : undefined
                    }
                  >
                    {activeTokens.map((token) => (
                      <div key={token._id} className="card-featured-teal">
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            justifyContent: 'space-between',
                            gap: '1rem'
                          }}
                        >
                          <div>
                            <div style={{ fontSize: '0.84rem', opacity: 0.9, fontWeight: 600 }}>
                              {token.clinicId?.name || 'Clinic'}
                            </div>
                            <div className="token-number-hero" style={{ marginTop: '0.3rem', color: '#FFFFFF' }}>
                              <AnimatedNumber value={token.tokenNumber} prefix="#" />
                            </div>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'flex-end',
                              gap: '0.4rem'
                            }}
                          >
                            <StatusBadge status={token.status} />
                            {token.sessionId?.status === QUEUE_STATUS.PAUSED && (
                              <span className="badge badge-amber">Queue Paused</span>
                            )}
                          </div>
                        </div>

                        {token.status === TOKEN_STATUS.CALLED && (
                          <div
                            style={{
                              marginTop: '1rem',
                              padding: '0.85rem 1rem',
                              borderRadius: 'var(--radius-md)',
                              background: 'rgba(255,255,255,0.2)',
                              color: '#FFFFFF',
                              fontWeight: 700,
                              fontSize: '0.94rem'
                            }}
                          >
                            It is your turn! Please proceed to the clinic reception desk.
                          </div>
                        )}

                        {token.status === TOKEN_STATUS.SERVING && (
                          <div
                            style={{
                              marginTop: '1rem',
                              padding: '0.85rem 1rem',
                              borderRadius: 'var(--radius-md)',
                              background: 'rgba(255,255,255,0.2)',
                              color: '#FFFFFF',
                              fontWeight: 700,
                              fontSize: '0.94rem'
                            }}
                          >
                            You are currently being served.
                          </div>
                        )}

                        <div
                          className="grid-3"
                          style={{
                            marginTop: '1.25rem',
                            paddingTop: '1rem',
                            borderTop: '1px solid rgba(255,255,255,0.22)',
                            gap: '0.85rem'
                          }}
                        >
                          <div>
                            <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>Queue Position</div>
                            <div style={{ fontWeight: 800, fontSize: '1.2rem' }}>
                              {token.queuePosition === 0 ? (
                                'Now'
                              ) : token.queuePosition != null ? (
                                <AnimatedNumber value={token.queuePosition} prefix="#" />
                              ) : (
                                '—'
                              )}
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>People Ahead</div>
                            <div style={{ fontWeight: 800, fontSize: '1.2rem' }}>
                              <AnimatedNumber value={token.peopleAhead} />
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>Est. Wait Time</div>
                            <div style={{ fontWeight: 800, fontSize: '1.2rem' }}>
                              {formatMinutes(token.estimatedWaitMinutes)}
                            </div>
                          </div>
                        </div>

                        <p style={{ fontSize: '0.78rem', opacity: 0.85, marginTop: '0.85rem' }}>
                          Estimated wait = active patients ahead ×{' '}
                          {token.clinicId?.averageServiceMinutes || 10} min avg service time. Actual
                          time may vary.
                        </p>

                        {(token.status === TOKEN_STATUS.WAITING ||
                          token.status === TOKEN_STATUS.CALLED) && (
                          <div style={{ marginTop: '1.15rem', display: 'flex', justifyContent: 'flex-end' }}>
                            <button
                              type="button"
                              className="btn btn-sm"
                              style={{
                                background: '#FFFFFF',
                                color: 'var(--status-error)',
                                fontWeight: 700
                              }}
                              onClick={() => setLeaveTarget(token)}
                              disabled={actionLoading}
                            >
                              Leave Queue
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Clinic Discovery Section */}
              <section id="find-clinics" aria-label="Registered Clinics">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    marginBottom: '1.1rem'
                  }}
                >
                  <div>
                    <h2 style={{ fontSize: '1.25rem' }}>Find Registered Clinics</h2>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      Join an open queue to get your digital token immediately.
                    </p>
                  </div>
                  <form
                    onSubmit={handleSearchSubmit}
                    style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}
                  >
                    <input
                      type="search"
                      className="form-input"
                      placeholder="Search clinics by name or area..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      aria-label="Search clinics"
                      style={{ width: '260px', background: '#FFFFFF' }}
                    />
                    <button type="submit" className="btn btn-primary btn-sm">
                      <Search size={15} />
                      Search
                    </button>
                  </form>
                </div>

                {clinics.length === 0 ? (
                  <EmptyState
                    icon={Building2}
                    title="No clinics found"
                    description="No registered clinics matched your search. Try clearing the filter."
                  />
                ) : (
                  <div
                    className={clinics.length === 1 ? undefined : 'grid-2'}
                    style={
                      clinics.length === 1
                        ? { maxWidth: '680px', margin: '0 auto' }
                        : undefined
                    }
                  >
                    {clinics.map((clinic) => {
                      const hasActiveSession = Boolean(clinic.activeQueue);
                      const alreadyJoined = activeTokens.some(
                        (t) => t.clinicId?._id === clinic._id
                      );

                      return (
                        <div
                          key={clinic._id}
                          className="card card-interactive"
                          style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'flex-start',
                              gap: '0.75rem'
                            }}
                          >
                            <div>
                              <h3 style={{ fontSize: '1.15rem' }}>{clinic.name}</h3>
                              <p
                                style={{
                                  color: 'var(--text-secondary)',
                                  fontSize: '0.9rem',
                                  marginTop: '0.3rem'
                                }}
                              >
                                {clinic.description}
                              </p>
                            </div>
                            <StatusBadge status={clinic.activeQueue?.status || 'CLOSED'} />
                          </div>

                          <div
                            style={{
                              display: 'grid',
                              gap: '0.45rem',
                              fontSize: '0.86rem',
                              color: 'var(--text-secondary)',
                              background: 'var(--bg-secondary)',
                              padding: '0.85rem 1rem',
                              borderRadius: 'var(--radius-md)'
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                              <MapPin size={14} color="var(--teal-primary)" />
                              <span>{clinic.address}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                              <Phone size={14} color="var(--teal-primary)" />
                              <span>{clinic.contactNumber}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                              <Clock size={14} color="var(--teal-primary)" />
                              <span>Avg service: {clinic.averageServiceMinutes} min/patient</span>
                            </div>
                            {hasActiveSession && (
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.45rem',
                                  color: 'var(--green-deep)',
                                  fontWeight: 600
                                }}
                              >
                                <Users size={14} color="var(--teal-primary)" />
                                <span>
                                  {clinic.activeQueue.waitingCount} waiting • Est. wait{' '}
                                  {formatMinutes(clinic.activeQueue.estimatedWaitMinutes)}
                                </span>
                              </div>
                            )}
                          </div>

                          <div style={{ marginTop: 'auto', paddingTop: '0.25rem' }}>
                            <button
                              type="button"
                              className="btn btn-primary"
                              style={{ width: '100%' }}
                              disabled={!hasActiveSession || alreadyJoined || actionLoading}
                              onClick={() => handleJoinQueue(clinic)}
                            >
                              {alreadyJoined
                                ? 'Already in Queue'
                                : hasActiveSession
                                  ? 'Join Queue'
                                  : 'Queue Currently Closed'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Recent Queue Activity */}
              <section id="queue-history" aria-label="Recent Queue Activity">
                <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Recent Queue Activity</h2>
                {recentTokens.length === 0 ? (
                  <EmptyState
                    icon={Clock}
                    title="No past queue activity yet"
                    description="Completed, skipped, or cancelled tokens will appear here."
                  />
                ) : (
                  <div className="card">
                    <div className="queue-list">
                      {recentTokens.map((token) => (
                        <div key={token._id} className="queue-row">
                          <div>
                            <div style={{ fontWeight: 700 }}>
                              Token #{token.tokenNumber} — {token.clinicId?.name || 'Clinic'}
                            </div>
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                              Joined at {formatTime(token.joinedAt)}
                              {token.completedAt ? ` • Ended at ${formatTime(token.completedAt)}` : ''}
                            </div>
                          </div>
                          <StatusBadge status={token.status} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Patient quick navigation">
        <button
          type="button"
          className={`mobile-bottom-nav-item ${activeTab === 'queue' ? 'active' : ''}`}
          onClick={() => jumpToSection('queue', 'my-queue')}
        >
          <Ticket size={18} />
          <span>My Queue</span>
        </button>
        <button
          type="button"
          className={`mobile-bottom-nav-item ${activeTab === 'clinics' ? 'active' : ''}`}
          onClick={() => jumpToSection('clinics', 'find-clinics')}
        >
          <Building2 size={18} />
          <span>Find Clinics</span>
        </button>
        <button
          type="button"
          className={`mobile-bottom-nav-item ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => jumpToSection('history', 'queue-history')}
        >
          <History size={18} />
          <span>History</span>
        </button>
      </nav>

      <ConfirmModal
        open={Boolean(leaveTarget)}
        title="Leave Queue?"
        message={
          leaveTarget
            ? `Are you sure you want to cancel Token #${leaveTarget.tokenNumber} at ${leaveTarget.clinicId?.name}? You will lose your current position.`
            : ''
        }
        confirmLabel="Yes, Leave Queue"
        loading={actionLoading}
        onConfirm={handleConfirmLeave}
        onCancel={() => setLeaveTarget(null)}
      />
    </AppLayout>
  );
}
