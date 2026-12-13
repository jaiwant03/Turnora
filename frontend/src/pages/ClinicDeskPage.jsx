import {
  Building2,
  CheckCircle2,
  ClipboardList,
  PauseCircle,
  PlayCircle,
  PlusCircle,
  PowerOff,
  Settings,
  SkipForward,
  Trash2,
  UserCheck,
  Users,
  XCircle
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import clinicDeskImg from '../assets/clinic-desk.jpg';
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
import { createClinic, deleteClinic, fetchClinics, updateClinic } from '../services/clinicService';
import {
  callNextPatient,
  closeQueue,
  createQueueSession,
  fetchClinicQueue,
  pauseQueue,
  resumeQueue
} from '../services/queueService';
import { updateTokenStatus } from '../services/tokenService';
import { QUEUE_STATUS, TOKEN_STATUS } from '../utils/constants';
import { extractErrorMessage, formatTime } from '../utils/formatters';

const EMPTY_CLINIC_FORM = {
  name: '',
  description: '',
  address: '',
  contactNumber: '',
  averageServiceMinutes: 10
};

export function ClinicDeskPage() {
  const { user } = useAuth();
  const [clinics, setClinics] = useState([]);
  const [selectedClinicId, setSelectedClinicId] = useState('');
  const [queueSnapshot, setQueueSnapshot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showClinicForm, setShowClinicForm] = useState(false);
  const [editingClinic, setEditingClinic] = useState(false);
  const [clinicForm, setClinicForm] = useState(EMPTY_CLINIC_FORM);
  const [confirmCloseOpen, setConfirmCloseOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('desk');

  const selectedClinic = clinics.find((c) => c._id === selectedClinicId) || null;

  const loadClinics = useCallback(async () => {
    try {
      const list = await fetchClinics({ mine: true });
      setClinics(list);
      if (list.length > 0) {
        setSelectedClinicId((prev) =>
          prev && list.some((c) => c._id === prev) ? prev : list[0]._id
        );
      } else {
        setShowClinicForm(true);
      }
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to load your clinics.'));
    } finally {
      setLoading(false);
    }
  }, []);

  const loadQueue = useCallback(async (clinicId) => {
    if (!clinicId) return;
    try {
      const snapshot = await fetchClinicQueue(clinicId);
      setQueueSnapshot(snapshot);
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to load clinic queue.'));
    }
  }, []);

  useEffect(() => {
    loadClinics();
  }, [loadClinics]);

  useEffect(() => {
    if (selectedClinicId) {
      loadQueue(selectedClinicId);
    }
  }, [selectedClinicId, loadQueue]);

  useQueueSocket({
    clinicId: selectedClinicId || null,
    sessionId: queueSnapshot?.session?._id || null,
    onEvent: () => {
      if (selectedClinicId) {
        loadQueue(selectedClinicId);
      }
    }
  });

  const handleClinicFormSubmit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    setError('');
    setSuccessMessage('');
    try {
      const payload = {
        ...clinicForm,
        averageServiceMinutes: Number(clinicForm.averageServiceMinutes)
      };
      if (editingClinic && selectedClinic) {
        await updateClinic(selectedClinic._id, payload);
        setSuccessMessage('Clinic profile updated.');
      } else {
        const created = await createClinic(payload);
        setSelectedClinicId(created._id);
        setSuccessMessage(`Clinic "${created.name}" registered.`);
      }
      setShowClinicForm(false);
      setEditingClinic(false);
      setClinicForm(EMPTY_CLINIC_FORM);
      await loadClinics();
      if (selectedClinicId) await loadQueue(selectedClinicId);
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to save clinic profile.'));
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteClinic = async () => {
    if (!selectedClinic) return;
    setActionLoading(true);
    setError('');
    setSuccessMessage('');
    try {
      await deleteClinic(selectedClinic._id);
      setConfirmDeleteOpen(false);
      setQueueSnapshot(null);
      setSelectedClinicId('');
      setSuccessMessage(`Clinic "${selectedClinic.name}" deleted.`);
      await loadClinics();
    } catch (err) {
      setConfirmDeleteOpen(false);
      setError(extractErrorMessage(err, 'Failed to delete clinic.'));
    } finally {
      setActionLoading(false);
    }
  };

  const openEditClinic = () => {
    if (!selectedClinic) return;
    setClinicForm({
      name: selectedClinic.name,
      description: selectedClinic.description,
      address: selectedClinic.address,
      contactNumber: selectedClinic.contactNumber,
      averageServiceMinutes: selectedClinic.averageServiceMinutes
    });
    setEditingClinic(true);
    setShowClinicForm(true);
  };

  const runQueueAction = async (fn, okMsg = '') => {
    setActionLoading(true);
    setError('');
    setSuccessMessage('');
    try {
      const updated = await fn();
      if (updated?.snapshot) {
        setQueueSnapshot(updated.snapshot);
      } else if (updated?.session) {
        setQueueSnapshot(updated);
      } else if (selectedClinicId) {
        await loadQueue(selectedClinicId);
      }
      if (okMsg) {
        setSuccessMessage(okMsg);
      }
    } catch (err) {
      setError(extractErrorMessage(err, 'Queue operation failed.'));
    } finally {
      setActionLoading(false);
    }
  };

  const jumpToSection = (tab, id) => {
    setActiveTab(tab);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const session = queueSnapshot?.session || null;
  const currentToken = queueSnapshot?.currentToken || null;
  const waitingTokens = queueSnapshot?.waitingTokens || [];
  const recentTokens = queueSnapshot?.recentTokens || [];
  const stats = queueSnapshot?.stats || { waitingCount: 0, completedCount: 0 };
  const isSessionActive =
    session && [QUEUE_STATUS.OPEN, QUEUE_STATUS.PAUSED].includes(session.status);

  return (
    <AppLayout>
      <div className="page-shell">
        <div className="container">
          <div className="page-header">
            <div>
              <span className="badge badge-teal">Clinic Owner • Queue Desk</span>
              <h1 style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)', marginTop: '0.45rem' }}>
                {selectedClinic ? selectedClinic.name : `Welcome, ${user?.name}`}
              </h1>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                Operational reception desk for calling, serving, and managing daily patient flow.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
              {clinics.length > 1 && (
                <select
                  className="form-select"
                  value={selectedClinicId}
                  onChange={(e) => setSelectedClinicId(e.target.value)}
                  aria-label="Select clinic"
                  style={{ width: 'auto', minWidth: '200px', background: '#FFFFFF' }}
                >
                  {clinics.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              )}
              {selectedClinic && (
                <>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={openEditClinic}>
                    <Settings size={15} />
                    Clinic Settings
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => setConfirmDeleteOpen(true)}
                    disabled={isSessionActive || actionLoading}
                    title={
                      isSessionActive ? 'Close active queue before deleting clinic' : 'Delete clinic'
                    }
                  >
                    <Trash2 size={15} />
                    Delete Clinic
                  </button>
                </>
              )}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setEditingClinic(false);
                  setClinicForm(EMPTY_CLINIC_FORM);
                  setShowClinicForm((v) => !v);
                }}
              >
                <PlusCircle size={15} />
                Register Clinic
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
            <LoadingSpinner message="Loading clinic desk..." />
          ) : (
            <div style={{ display: 'grid', gap: '1.75rem' }}>
              {showClinicForm && (
                <div className="card">
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      marginBottom: '1.25rem'
                    }}
                  >
                    <div>
                      <h2 style={{ fontSize: '1.25rem' }}>
                        {editingClinic ? 'Update Clinic Profile' : 'Register Your Clinic'}
                      </h2>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        Configure your clinic details and average consultation pace.
                      </p>
                    </div>
                    <img
                      src={clinicDeskImg}
                      alt="Clinic desk setup"
                      style={{
                        height: '64px',
                        width: 'auto',
                        borderRadius: 'var(--radius-sm)'
                      }}
                    />
                  </div>
                  <form onSubmit={handleClinicFormSubmit} className="form-grid">
                    <div className="grid-2">
                      <div className="form-field">
                        <label className="form-label" htmlFor="clinic-name">
                          Clinic Name
                        </label>
                        <input
                          id="clinic-name"
                          className="form-input"
                          value={clinicForm.name}
                          onChange={(e) => setClinicForm({ ...clinicForm, name: e.target.value })}
                          required
                          minLength={2}
                          placeholder="e.g. Harborview Family Clinic"
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label" htmlFor="clinic-phone">
                          Contact Number
                        </label>
                        <input
                          id="clinic-phone"
                          className="form-input"
                          value={clinicForm.contactNumber}
                          onChange={(e) =>
                            setClinicForm({ ...clinicForm, contactNumber: e.target.value })
                          }
                          required
                          minLength={7}
                          placeholder="+1 555 234 5678"
                        />
                      </div>
                    </div>
                    <div className="grid-2">
                      <div className="form-field">
                        <label className="form-label" htmlFor="clinic-address">
                          Address
                        </label>
                        <input
                          id="clinic-address"
                          className="form-input"
                          value={clinicForm.address}
                          onChange={(e) =>
                            setClinicForm({ ...clinicForm, address: e.target.value })
                          }
                          required
                          minLength={5}
                          placeholder="120 Main Street, Suite 4"
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label" htmlFor="clinic-avg">
                          Average Service Duration (minutes)
                        </label>
                        <input
                          id="clinic-avg"
                          type="number"
                          min={1}
                          max={180}
                          className="form-input"
                          value={clinicForm.averageServiceMinutes}
                          onChange={(e) =>
                            setClinicForm({
                              ...clinicForm,
                              averageServiceMinutes: e.target.value
                            })
                          }
                          required
                        />
                      </div>
                    </div>
                    <div className="form-field">
                      <label className="form-label" htmlFor="clinic-desc">
                        Description
                      </label>
                      <textarea
                        id="clinic-desc"
                        className="form-textarea"
                        value={clinicForm.description}
                        onChange={(e) =>
                          setClinicForm({ ...clinicForm, description: e.target.value })
                        }
                        required
                        minLength={10}
                        placeholder="General practice and walk-in consultations..."
                      />
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                      {clinics.length > 0 && (
                        <button
                          type="button"
                          className="btn btn-ghost"
                          onClick={() => setShowClinicForm(false)}
                        >
                          Cancel
                        </button>
                      )}
                      <button type="submit" className="btn btn-primary" disabled={actionLoading}>
                        {actionLoading
                          ? 'Saving...'
                          : editingClinic
                            ? 'Save Changes'
                            : 'Create Clinic'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {!selectedClinic ? (
                <EmptyState
                  icon={Building2}
                  title="Register your first clinic"
                  description="Create a clinic profile above to start opening daily queue sessions."
                />
              ) : (
                <>
                  {/* Queue Session Controls */}
                  <div
                    id="desk-controls"
                    className="card"
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <h2 style={{ fontSize: '1.15rem' }}>Daily Queue Session</h2>
                        <StatusBadge status={session?.status || 'CLOSED'} />
                      </div>
                      <p
                        style={{
                          color: 'var(--text-secondary)',
                          fontSize: '0.86rem',
                          marginTop: '0.25rem'
                        }}
                      >
                        {session
                          ? `Session Date: ${session.sessionDate} • Avg Service: ${selectedClinic.averageServiceMinutes} min`
                          : 'No queue session opened yet.'}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                      {!isSessionActive ? (
                        <button
                          type="button"
                          className="btn btn-primary"
                          disabled={actionLoading}
                          onClick={() =>
                            runQueueAction(
                              () => createQueueSession({ clinicId: selectedClinic._id }),
                              'Daily queue session opened.'
                            )
                          }
                        >
                          <PlayCircle size={17} />
                          Open Daily Queue
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="btn btn-primary"
                            disabled={
                              actionLoading ||
                              session.status === QUEUE_STATUS.PAUSED ||
                              Boolean(currentToken) ||
                              waitingTokens.length === 0
                            }
                            onClick={() =>
                              runQueueAction(
                                () => callNextPatient(session._id),
                                'Called next patient.'
                              )
                            }
                          >
                            <UserCheck size={17} />
                            Call Next Patient
                          </button>

                          {session.status === QUEUE_STATUS.OPEN ? (
                            <button
                              type="button"
                              className="btn btn-amber"
                              disabled={actionLoading}
                              onClick={() =>
                                runQueueAction(() => pauseQueue(session._id), 'Queue paused.')
                              }
                            >
                              <PauseCircle size={17} />
                              Pause Queue
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-secondary"
                              disabled={actionLoading}
                              onClick={() =>
                                runQueueAction(() => resumeQueue(session._id), 'Queue resumed.')
                              }
                            >
                              <PlayCircle size={17} />
                              Resume Queue
                            </button>
                          )}

                          <button
                            type="button"
                            className="btn btn-danger"
                            disabled={actionLoading}
                            onClick={() => setConfirmCloseOpen(true)}
                          >
                            <PowerOff size={17} />
                            Close Session
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Operational KPIs */}
                  <div className="grid-3">
                    <div className="card">
                      <div className="stat-label">Currently Active Token</div>
                      <div className="stat-value" style={{ color: 'var(--teal-primary)' }}>
                        {currentToken ? (
                          <AnimatedNumber value={currentToken.tokenNumber} prefix="#" />
                        ) : (
                          'None'
                        )}
                      </div>
                    </div>
                    <div className="card">
                      <div className="stat-label">Waiting Patients</div>
                      <div className="stat-value">
                        <AnimatedNumber value={stats.waitingCount} />
                      </div>
                    </div>
                    <div className="card">
                      <div className="stat-label">Completed Today</div>
                      <div className="stat-value">
                        <AnimatedNumber value={stats.completedCount} />
                      </div>
                    </div>
                  </div>

                  {/* Featured Teal Active Patient Card */}
                  {currentToken && (
                    <div className="card-featured-teal">
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '1rem'
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                            <span style={{ fontSize: '0.86rem', opacity: 0.9, fontWeight: 600 }}>
                              Active Patient
                            </span>
                            <StatusBadge status={currentToken.status} />
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'baseline',
                              gap: '0.85rem',
                              marginTop: '0.35rem'
                            }}
                          >
                            <span
                              className="token-number-hero"
                              style={{ fontSize: '2.5rem', color: '#FFFFFF' }}
                            >
                              #{currentToken.tokenNumber}
                            </span>
                            <span style={{ fontSize: '1.2rem', fontWeight: 700, color: '#FFFFFF' }}>
                              {currentToken.patientName || 'Patient'}
                            </span>
                          </div>
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                          {currentToken.status === TOKEN_STATUS.CALLED && (
                            <button
                              type="button"
                              className="btn"
                              style={{ background: '#FFFFFF', color: 'var(--green-deep)' }}
                              disabled={actionLoading}
                              onClick={() =>
                                runQueueAction(
                                  () =>
                                    updateTokenStatus(currentToken._id, TOKEN_STATUS.SERVING),
                                  `Token #${currentToken.tokenNumber} is now serving.`
                                )
                              }
                            >
                              Mark as Serving
                            </button>
                          )}
                          {currentToken.status === TOKEN_STATUS.SERVING && (
                            <button
                              type="button"
                              className="btn"
                              style={{ background: '#FFFFFF', color: 'var(--green-deep)' }}
                              disabled={actionLoading}
                              onClick={() =>
                                runQueueAction(
                                  () =>
                                    updateTokenStatus(currentToken._id, TOKEN_STATUS.COMPLETED),
                                  `Token #${currentToken.tokenNumber} marked completed.`
                                )
                              }
                            >
                              <CheckCircle2 size={16} />
                              Mark Completed
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn"
                            style={{
                              background: 'rgba(255,255,255,0.18)',
                              color: '#FFFFFF',
                              borderColor: 'rgba(255,255,255,0.35)'
                            }}
                            disabled={actionLoading}
                            onClick={() =>
                              runQueueAction(
                                () => updateTokenStatus(currentToken._id, TOKEN_STATUS.SKIPPED),
                                `Token #${currentToken.tokenNumber} skipped.`
                              )
                            }
                          >
                            <SkipForward size={16} />
                            Skip
                          </button>
                          <button
                            type="button"
                            className="btn"
                            style={{
                              background: 'rgba(220, 85, 85, 0.9)',
                              color: '#FFFFFF'
                            }}
                            disabled={actionLoading}
                            onClick={() =>
                              runQueueAction(
                                () => updateTokenStatus(currentToken._id, TOKEN_STATUS.CANCELLED),
                                `Token #${currentToken.tokenNumber} cancelled.`
                              )
                            }
                          >
                            <XCircle size={16} />
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Waiting & Recent Lists */}
                  <div className="grid-2">
                    <div id="waiting-list" className="card">
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
                        Waiting Queue ({waitingTokens.length})
                      </h3>
                      {waitingTokens.length === 0 ? (
                        <EmptyState
                          title="No waiting tokens"
                          description="Patients who join this queue will appear here in sequential order."
                        />
                      ) : (
                        <div className="queue-list">
                          {waitingTokens.map((token, idx) => (
                            <div key={token._id} className="queue-row">
                              <div>
                                <div style={{ fontWeight: 700 }}>
                                  #{token.tokenNumber} — {token.patientName || 'Patient'}
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                  Position #{idx + 1} • Joined {formatTime(token.joinedAt)}
                                </div>
                              </div>
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                disabled={actionLoading}
                                onClick={() =>
                                  runQueueAction(
                                    () => updateTokenStatus(token._id, TOKEN_STATUS.CANCELLED),
                                    `Token #${token.tokenNumber} cancelled.`
                                  )
                                }
                              >
                                Cancel
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div id="recent-list" className="card">
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
                        Recent Processed Tokens
                      </h3>
                      {recentTokens.length === 0 ? (
                        <EmptyState
                          title="No processed tokens yet"
                          description="Completed, skipped, and cancelled tokens appear here."
                        />
                      ) : (
                        <div className="queue-list">
                          {recentTokens.map((token) => (
                            <div key={token._id} className="queue-row">
                              <div>
                                <div style={{ fontWeight: 700 }}>
                                  #{token.tokenNumber} — {token.patientName || 'Patient'}
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                  Ended {formatTime(token.completedAt)}
                                </div>
                              </div>
                              <StatusBadge status={token.status} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="mobile-bottom-nav" aria-label="Clinic desk navigation">
        <button
          type="button"
          className={`mobile-bottom-nav-item ${activeTab === 'desk' ? 'active' : ''}`}
          onClick={() => jumpToSection('desk', 'desk-controls')}
        >
          <ClipboardList size={18} />
          <span>Desk</span>
        </button>
        <button
          type="button"
          className={`mobile-bottom-nav-item ${activeTab === 'waiting' ? 'active' : ''}`}
          onClick={() => jumpToSection('waiting', 'waiting-list')}
        >
          <Users size={18} />
          <span>Waiting</span>
        </button>
        <button
          type="button"
          className={`mobile-bottom-nav-item ${activeTab === 'recent' ? 'active' : ''}`}
          onClick={() => jumpToSection('recent', 'recent-list')}
        >
          <CheckCircle2 size={18} />
          <span>Recent</span>
        </button>
      </nav>

      <ConfirmModal
        open={confirmCloseOpen}
        title="Close Queue Session?"
        message="Closing this session will cancel any remaining waiting tokens and stop new patients from joining."
        confirmLabel="Close Session"
        loading={actionLoading}
        onConfirm={async () => {
          setConfirmCloseOpen(false);
          if (session) {
            await runQueueAction(() => closeQueue(session._id), 'Queue session closed.');
          }
        }}
        onCancel={() => setConfirmCloseOpen(false)}
      />

      <ConfirmModal
        open={confirmDeleteOpen}
        title="Delete Clinic?"
        message={
          selectedClinic
            ? `Are you sure you want to permanently delete "${selectedClinic.name}" and its closed queue history?`
            : ''
        }
        confirmLabel="Delete Clinic"
        loading={actionLoading}
        onConfirm={handleDeleteClinic}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </AppLayout>
  );
}
