import { CheckCircle2, X } from 'lucide-react';

export function SuccessBanner({ message, onDismiss }) {
  if (!message) return null;
  return (
    <div className="success-banner" role="status" aria-live="polite">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
        <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
        <span>{message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          style={{
            background: 'transparent',
            border: 'none',
            color: 'inherit',
            cursor: 'pointer',
            padding: 0
          }}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
