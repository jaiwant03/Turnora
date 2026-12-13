export function TurnoraLogo({
  size = 36,
  variant = 'light',
  showWordmark = true
}) {
  const isInverse = variant === 'inverse';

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
        <defs>
          <linearGradient id="turnoraGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#087C70" />
            <stop offset="55%" stopColor="#079B87" />
            <stop offset="100%" stopColor="#20B486" />
          </linearGradient>
        </defs>
        <rect
          width="48"
          height="48"
          rx="14"
          fill={isInverse ? '#FFFFFF' : 'url(#turnoraGrad)'}
        />
        <circle
          cx="24"
          cy="24"
          r="13"
          stroke={isInverse ? '#079B87' : 'rgba(255,255,255,0.45)'}
          strokeWidth="2.2"
          strokeDasharray="56 22"
        />
        <path
          d="M17 18H31M24 18V32"
          stroke={isInverse ? '#087C70' : '#FFFFFF'}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="32.5" cy="30.5" r="3" fill={isInverse ? '#20B486' : '#FFFFFF'} />
      </svg>
      {showWordmark && (
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: size > 42 ? '1.9rem' : '1.2rem',
            letterSpacing: '0.05em',
            color: isInverse ? '#FFFFFF' : '#172B29'
          }}
        >
          TURN<span style={{ color: isInverse ? '#D1FAE5' : '#079B87' }}>ORA</span>
        </span>
      )}
    </div>
  );
}
