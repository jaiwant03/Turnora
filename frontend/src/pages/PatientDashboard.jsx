import { Building2, Clock, MapPin, Phone, RefreshCw, Search, Ticket, Users } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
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

export function PatientDashboard() {
  const { user } = useAuth();
  const [clinics, setClinics] = useState([]);
  const [tokens, setTokens] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [leaveTarget, setLeaveTarget] = useState(null);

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

  return (
    <AppLayout>
      <div className="container page-shell">
        <div className="page-header">
          <div>
            <span className="badge badge-teal">Patient Portal</span>
            <h1 style={{ fontSize: '1.85rem', marginTop: '0.4rem' }}>
              Welcome, {user?.name}
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              Join an active clinic queue and monitor your live digital token.
            </p>
          </div>
          <button
            type="button"
            onClick={() => loadData(search)}
            className="btn btn-secondary btn-sm"
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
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
          <div style={{ display: 'grid', gap: '2rem' }}>
            {/* Active Token Live Section */}
            <section aria-label="Active Queue Token">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Your Active Token</h2>
              {activeTokens.length === 0 ? (
                <EmptyState
                  icon={Ticket}
                  title="No active queue token"
                  description="Select a clinic with an open queue below to receive your digital token."
                />
              ) : (
                <div className="grid-2">
                  {activeTokens.map((token) => (
                    <div key={token._id} className="card-elevated">
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          gap: '1rem'
                        }}
                      >
                        <div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                            {token.clinicId?.name || 'Clinic'}
                          </div>
                          <div className="token-number-hero" style={{ marginTop: '0.25rem' }}>
                            #{token.tokenNumber}
                          </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.4rem' }}>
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
                            padding: '0.8rem 1rem',
                            borderRadius: 'var(--radius-sm)',
                            background: 'var(--amber-bg)',
                            border: '1px solid rgba(251, 191, 36, 0.35)',
                            color: 'var(--amber-400)',
                            fontWeight: 600,
                            fontSize: '0.92rem'
                          }}
                        >
                          It is your turn! Please proceed to the clinic reception desk.
                        </div>
                      )}

                      {token.status === TOKEN_STATUS.SERVING && (
                        <div
                          style={{
                            marginTop: '1rem',
                            padding: '0.8rem 1rem',
                            borderRadius: 'var(--radius-sm)',
                            background: 'var(--teal-glow)',
                            border: '1px solid var(--border-strong)',
                            color: 'var(--teal-400)',
                            fontWeight: 600,
                            fontSize: '0.92rem'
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
                          borderTop: '1px solid var(--border-subtle)',
                          gap: '0.85rem'
                        }}
                      >
                        <div>
                          <div className="stat-label">Queue Position</div>
                          <div style={{ fontWeight: 700, fontSize: '1.15rem' }}>
                            {token.queuePosition === 0 ? 'Now' : `#${token.queuePosition ?? '—'}`}
                          </div>
                        </div>
                        <div>
                          <div className="stat-label">People Ahead</div>
                          <div style={{ fontWeight: 700, fontSize: '1.15rem' }}>
                            {token.peopleAhead}
                          </div>
                        </div>
                        <div>
                          <div className="stat-label">Est. Wait Time</div>
                          <div style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--teal-400)' }}>
                            {formatMinutes(token.estimatedWaitMinutes)}
                          </div>
                        </div>
                      </div>

                      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>
                        Estimated wait = active patients ahead × {token.clinicId?.averageServiceMinutes || 10} min
                        avg service time. Actual time may vary.
                      </p>

                      {(token.status === TOKEN_STATUS.WAITING || token.status === TOKEN_STATUS.CALLED) && (
                        <div style={{ marginTop: '1.15rem', display: 'flex', justifyContent: 'flex-end' }}>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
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

            {/* Find Registered Clinics */}
            <section aria-label="Registered Clinics">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}
              >
                <h2 style={{ fontSize: '1.25rem' }}>Registered Clinics</h2>
                <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="search"
                    className="form-input"
                    placeholder="Search clinics by name or area..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label="Search clinics"
                    style={{ width: '260px' }}
                  />
                  <button type="submit" className="btn btn-secondary btn-sm">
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
                <div className="grid-2">
                  {clinics.map((clinic) => {
                    const hasActiveSession = Boolean(clinic.activeQueue);
                    const alreadyJoined = activeTokens.some(
                      (t) => t.clinicId?._id === clinic._id
                    );

                    return (
                      <div key={clinic._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                          <div>
                            <h3 style={{ fontSize: '1.15rem' }}>{clinic.name}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
                              {clinic.description}
                            </p>
                          </div>
                          <StatusBadge status={clinic.activeQueue?.status || 'CLOSED'} />
                        </div>

                        <div style={{ display: 'grid', gap: '0.4rem', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                            <MapPin size={14} color="var(--teal-400)" />
                            <span>{clinic.address}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                            <Phone size={14} color="var(--teal-400)" />
                            <span>{clinic.contactNumber}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                            <Clock size={14} color="var(--teal-400)" />
                            <span>Avg service: {clinic.averageServiceMinutes} min/patient</span>
                          </div>
                          {hasActiveSession && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)' }}>
                              <Users size={14} color="var(--teal-400)" />
                              <span>
                                {clinic.activeQueue.waitingCount} waiting • Est. wait{' '}
                                {formatMinutes(clinic.activeQueue.estimatedWaitMinutes)}
                              </span>
                            </div>
                          )}
                        </div>

                        <div style={{ marginTop: 'auto', paddingTop: '0.4rem' }}>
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
            <section aria-label="Recent Queue Activity">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Recent Queue Activity</h2>
              {recentTokens.length === 0 ? (
                <EmptyState
                  icon={Clock}
                  title="No past queue activity yet"
                  description="Completed, skipped, or cancelled tokens will appear here."
                />
              ) : (
                <div className="queue-list">
                  {recentTokens.map((token) => (
                    <div key={token._id} className="queue-row">
                      <div>
                        <div style={{ fontWeight: 700 }}>
                          Token #{token.tokenNumber} — {token.clinicId?.name || 'Clinic'}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          Joined at {formatTime(token.joinedAt)}
                          {token.completedAt ? ` • Ended at ${formatTime(token.completedAt)}` : ''}
                        </div>
                      </div>
                      <StatusBadge status={token.status} />
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>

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
