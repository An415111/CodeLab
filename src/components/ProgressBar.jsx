export default function ProgressBar({ value = 0, label, showPercent = true }) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div>
      {(label || showPercent) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '6px',
            fontSize: '0.82rem',
            color: 'var(--text-secondary)',
          }}
        >
          <span>{label}</span>
          {showPercent && (
            <strong style={{ color: 'var(--text-primary)' }}>{clamped}%</strong>
          )}
        </div>
      )}
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Learning progress'}
      >
        <div className="progress-fill" style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
