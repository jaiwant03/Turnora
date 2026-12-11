export function TurnoraLogo({ size = 36, animated = false, showWordmark = true }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="14" fill="#0F1F38" stroke="#2DD4BF" strokeWidth="2" />
        <circle
          cx="24"
          cy="24"
          r="13"
          stroke="#14B8A6"
          strokeWidth="2.5"
          strokeDasharray="58 24"
          className={animated ? 'logo-pulse' : undefined}
        />
        <path
          d="M17 18H31M24 18V32"
          stroke="#F8FAFC"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="30" r="3" fill="#2DD4BF" />
      </svg>
      {showWordmark && (
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: size > 42 ? '1.85rem' : '1.2rem',
            letterSpacing: '0.06em',
            color: '#F8FAFC'
          }}
        >
          TURN<span style={{ color: '#2DD4BF' }}>ORA</span>
        </span>
      )}
    </div>
  );
}
