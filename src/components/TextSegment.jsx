import { useState } from 'react';

export default function TextSegment({ seg, index, onSave, onRemove }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(seg.value);

  function save() {
    onSave(index, value);
    setEditing(false);
  }

  if (editing) {
    return (
      <div style={{ display: 'flex', gap: 6, width: '100%' }}>
        <input
          style={{
            flex: 1,
            padding: '8px 12px',
            border: '1px solid #2563eb',
            borderRadius: 8,
            fontSize: '0.9rem',
            outline: 'none',
          }}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => e.key === 'Enter' && save()}
          autoFocus
        />
        <button
          style={{
            padding: '8px 12px',
            background: '#2563eb',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            cursor: 'pointer',
            fontWeight: 600,
          }}
          onClick={save}
        >
          ✓
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 12px',
        background: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: 8,
        cursor: 'pointer',
        width: '100%',
        fontSize: '0.85rem',
      }}
      onClick={() => setEditing(true)}
    >
      <span style={{ flex: 1, color: '#374151', fontFamily: 'monospace' }}>
        "{seg.value}"
      </span>
      <span
        style={{ fontSize: '0.75rem', color: '#9ca3af', fontStyle: 'italic' }}
      >
        click to edit
      </span>
      <button
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#ccc',
          fontSize: '0.8rem',
        }}
        onClick={(e) => {
          e.stopPropagation();
          onRemove(index);
        }}
      >
        ✕
      </button>
    </div>
  );
}
