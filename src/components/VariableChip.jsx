import { VARIABLES } from '../constants/variables';

export default function VariableChip({ seg, values, onRemove }) {
  const variable = VARIABLES.find((v) => v.key === seg.key);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '8px 12px',
        borderRadius: 8,
        border: `1px solid ${variable?.border}`,
        background: variable?.bg,
        color: variable?.color,
        fontSize: '0.85rem',
        fontWeight: 500,
        width: '100%',
      }}
    >
      <span>{seg.key === 'name' ? '👤' : '🎂'}</span>
      <span style={{ fontWeight: 600 }}>{variable?.label}</span>
      <span style={{ flex: 1, color: '#888', fontSize: '0.8rem' }}>
        → {values[seg.key] || 'empty'}
      </span>
      <button
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#ccc',
          fontSize: '0.8rem',
        }}
        onClick={onRemove}
      >
        ✕
      </button>
    </div>
  );
}
