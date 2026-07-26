interface AxisRuleProps {
  label?: string
  ticks?: number
}

export default function AxisRule({ label, ticks = 5 }: AxisRuleProps) {
  return (
    <div className="relative flex items-center justify-center" style={{ height: 32 }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1, backgroundColor: '#e5e5e5' }} />
      {Array.from({ length: ticks }).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${(i / (ticks - 1)) * 100}%`,
            top: '50%',
            width: 1,
            height: 7,
            backgroundColor: '#c9c9c9',
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
      {/* Golden-section tick — quiet nod to φ at 61.8% */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          left: '61.803%',
          top: '50%',
          width: 1,
          height: 11,
          backgroundColor: '#B8973A',
          transform: 'translate(-50%, -50%)',
        }}
      />
      <span
        aria-hidden
        style={{
          position: 'absolute',
          left: '61.803%',
          top: -4,
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-mono)',
          fontSize: 9,
          color: '#B8973A',
          lineHeight: 1,
        }}
      >
        φ
      </span>
      {label && (
        <span
          style={{
            position: 'relative',
            backgroundColor: '#FBFBFC',
            padding: '0 18px',
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#7a7a7a',
          }}
        >
          {label}
        </span>
      )}
    </div>
  )
}
