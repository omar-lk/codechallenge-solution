import { VARIABLES } from '../constants/variables';
import VariableChip from './VariableChip';
import TextSegment from './TextSegment';

export default function TextBuilder({ segments, setSegments, values }) {
  function addVariable(key) {
    setSegments((prev) => [...prev, { type: 'variable', key }]);
  }

  function addGreeting() {
    setSegments([
      { type: 'text', value: 'Hello ' },
      { type: 'variable', key: 'name' },
      { type: 'text', value: ', you are ' },
      { type: 'variable', key: 'age' },
      { type: 'text', value: ' years old!' },
    ]);
  }

  function addTextSegment() {
    setSegments((prev) => [...prev, { type: 'text', value: 'Add text here' }]);
  }

  function removeSegment(index) {
    setSegments((prev) => prev.filter((_, i) => i !== index));
  }

  function saveText(index, value) {
    setSegments((prev) =>
      prev.map((seg, i) => (i === index ? { ...seg, value } : seg)),
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* CHIPS */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <p
          style={{
            fontSize: '0.8rem',
            color: '#888',
            margin: 0,
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}
        >
          Add a variable:
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {VARIABLES.map((v) => (
            <button
              key={v.key}
              style={{
                padding: '6px 14px',
                borderRadius: 20,
                border: `1px solid ${v.border}`,
                background: v.bg,
                color: v.color,
                fontSize: '0.85rem',
                cursor: 'pointer',
                fontWeight: 500,
              }}
              onClick={() => addVariable(v.key)}
            >
              + {v.label}
            </button>
          ))}
          <button
            style={{
              padding: '6px 14px',
              borderRadius: 20,
              border: '1px solid #86efac',
              background: '#f0fdf4',
              color: '#16a34a',
              fontSize: '0.85rem',
              cursor: 'pointer',
              fontWeight: 500,
            }}
            onClick={addGreeting}
          >
            ✨ Reset to greeting
          </button>
          <button
            style={{
              padding: '6px 14px',
              borderRadius: 20,
              border: '1px solid #fde68a',
              background: '#fefce8',
              color: '#854d0e',
              fontSize: '0.85rem',
              cursor: 'pointer',
              fontWeight: 500,
            }}
            onClick={addTextSegment}
          >
            + Add text
          </button>
        </div>
      </div>

      {/* SEGMENTS */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <p
          style={{
            fontSize: '0.8rem',
            color: '#888',
            margin: 0,
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}
        >
          Your text blocks:
        </p>
        {segments.map((seg, index) => (
          <div key={index}>
            {seg.type === 'variable' ? (
              <VariableChip
                seg={seg}
                values={values}
                onRemove={() => removeSegment(index)}
              />
            ) : (
              <TextSegment
                seg={seg}
                index={index}
                onSave={saveText}
                onRemove={removeSegment}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
