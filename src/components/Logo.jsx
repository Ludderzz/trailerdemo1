// Text-based wordmark logo matching the brand theme
export default function Logo({ size = 'md', dark = false }) {
  const sizes = {
    sm: { icon: 18, text: 16 },
    md: { icon: 24, text: 20 },
    lg: { icon: 36, text: 30 },
    xl: { icon: 48, text: 40 },
  }
  const s = sizes[size] || sizes.md

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: s.icon * 0.5, userSelect: 'none' }}>
      {/* Icon: stylised trailer silhouette in yellow box */}
      <div style={{
        width: s.icon * 1.9,
        height: s.icon * 1.2,
        background: 'var(--yellow)',
        borderRadius: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}>
        <svg
          width={s.icon * 1.3}
          height={s.icon * 0.8}
          viewBox="0 0 52 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Trailer bed */}
          <rect x="2" y="12" width="44" height="8" rx="1" fill="#0A0A0A" />
          {/* Hitch bar */}
          <rect x="46" y="15" width="5" height="2" rx="1" fill="#0A0A0A" />
          {/* Car body */}
          <path d="M10 12 L14 5 L34 5 L38 12Z" fill="#0A0A0A" />
          {/* Car roof */}
          <rect x="15" y="5" width="18" height="7" rx="2" fill="#0A0A0A" />
          {/* Left wheel */}
          <circle cx="13" cy="22" r="4" fill="#0A0A0A" />
          <circle cx="13" cy="22" r="2" fill="var(--yellow)" />
          {/* Right wheel */}
          <circle cx="33" cy="22" r="4" fill="#0A0A0A" />
          <circle cx="33" cy="22" r="2" fill="var(--yellow)" />
          {/* Trailer wheel left */}
          <circle cx="10" cy="22" r="3.5" fill="#0A0A0A" />
          {/* Trailer wheel right */}
          <circle cx="36" cy="22" r="3.5" fill="#0A0A0A" />
        </svg>
      </div>

      {/* Wordmark */}
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: s.text,
          fontWeight: 900,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: dark ? 'var(--black)' : 'var(--white)',
          lineHeight: 1,
        }}>
          Taylor's
        </span>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: s.text * 0.72,
          fontWeight: 700,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--yellow)',
          lineHeight: 1.2,
        }}>
          Trailers
        </span>
      </div>
    </div>
  )
}
