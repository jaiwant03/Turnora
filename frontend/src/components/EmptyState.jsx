export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="empty-state">
      {Icon && (
        <div style={{ marginBottom: '0.75rem', color: 'var(--teal-400)' }}>
          <Icon size={32} />
        </div>
      )}
      <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>{title}</h3>
      <p style={{ color: 'var(--text-muted)', maxWidth: '42ch', margin: '0 auto' }}>
        {description}
      </p>
      {action && <div style={{ marginTop: '1.1rem' }}>{action}</div>}
    </div>
  );
}
