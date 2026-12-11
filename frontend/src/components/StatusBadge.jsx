const STATUS_CLASS = {
  OPEN: 'badge-emerald',
  PAUSED: 'badge-amber',
  CLOSED: 'badge-muted',
  WAITING: 'badge-sky',
  CALLED: 'badge-amber',
  SERVING: 'badge-teal',
  COMPLETED: 'badge-emerald',
  SKIPPED: 'badge-rose',
  CANCELLED: 'badge-muted'
};

export function StatusBadge({ status }) {
  const cls = STATUS_CLASS[status] || 'badge-muted';
  return <span className={`badge ${cls}`}>{status}</span>;
}
