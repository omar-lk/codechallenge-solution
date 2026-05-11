import { useState } from 'react';
import { VARIABLES } from './constants/variables';
import { resolveSegments } from './utils/resolveSegments';
import { getAgeMessage } from './utils/getAgeMessage';
import TextBuilder from './components/TextBuilder';

const DEFAULT_SEGMENTS = [
  { type: 'text', value: 'Hello ' },
  { type: 'variable', key: 'name' },
  { type: 'text', value: ', you are ' },
  { type: 'variable', key: 'age' },
  { type: 'text', value: ' years old!' },
];

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [segments, setSegments] = useState(DEFAULT_SEGMENTS);
  const [showConditional, setShowConditional] = useState(true);
  const [copied, setCopied] = useState(false);

  const values = { name, age };
  const resolvedText = resolveSegments(segments, values);
  const ageMessage = getAgeMessage(age);

  function handleCopy() {
    navigator.clipboard.writeText(resolvedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        background: '#fafafa',
      }}
    >
      {/* LEFT PANEL */}
      <main
        style={{
          flex: 1,
          padding: 32,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div>
          <h1
            style={{
              fontSize: '1.6rem',
              fontWeight: 700,
              color: '#111',
              margin: 0,
              marginBottom: 6,
            }}
          >
            No-Code Data Binding
          </h1>
          <p style={{ fontSize: '0.95rem', color: '#666', margin: 0 }}>
            Fill in values. Your text updates automatically. No code needed.
          </p>
        </div>

        {/* INPUTS */}
        <div
          style={{
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: 12,
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <h2
            style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#888',
              margin: 0,
            }}
          >
            📝 Your Data
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span
                style={{ fontSize: '0.9rem', fontWeight: 500, color: '#444' }}
              >
                👤 Name
              </span>
              <input
                style={{
                  padding: '10px 14px',
                  border: '1px solid #e0e0e0',
                  borderRadius: 8,
                  fontSize: '1rem',
                  maxWidth: 320,
                  outline: 'none',
                }}
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span
                style={{ fontSize: '0.9rem', fontWeight: 500, color: '#444' }}
              >
                🎂 Age
              </span>
              <input
                style={{
                  padding: '10px 14px',
                  border: '1px solid #e0e0e0',
                  borderRadius: 8,
                  fontSize: '1rem',
                  maxWidth: 320,
                  outline: 'none',
                }}
                type="number"
                placeholder="Enter your age"
                min={0}
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </label>
          </div>
        </div>

        {/* CONDITIONAL */}
        <div
          style={{
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: 12,
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <h2
              style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#888',
                margin: 0,
              }}
            >
              ⚡ Conditional Message
            </h2>
            <button
              style={{
                padding: '4px 12px',
                background: showConditional ? '#10b981' : '#e5e7eb',
                color: showConditional ? '#fff' : '#888',
                border: 'none',
                borderRadius: 20,
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
              onClick={() => setShowConditional(!showConditional)}
            >
              {showConditional ? 'ON' : 'OFF'}
            </button>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#888', margin: 0 }}>
            Automatically shows a message based on age.
          </p>
          {showConditional && ageMessage && (
            <div
              style={{
                padding: '10px 16px',
                borderRadius: 8,
                background: ageMessage.color,
                display: 'inline-flex',
                maxWidth: 'fit-content',
              }}
            >
              <span
                style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 500 }}
              >
                {ageMessage.text}
              </span>
            </div>
          )}
          {showConditional && !ageMessage && (
            <div
              style={{
                padding: '10px 16px',
                background: '#f3f4f6',
                borderRadius: 8,
                fontSize: '0.85rem',
                color: '#9ca3af',
                fontStyle: 'italic',
              }}
            >
              Enter an age to see the automatic message
            </div>
          )}
        </div>

        {/* PREVIEW */}
        <div
          style={{
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: 12,
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <h2
            style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#888',
              margin: 0,
            }}
          >
            👁 Live Preview
          </h2>
          <div
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: 10,
              padding: 20,
              minHeight: 60,
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <p
              style={{
                fontSize: '1.1rem',
                color: '#111',
                margin: 0,
                flex: 1,
                lineHeight: 1.6,
              }}
            >
              {resolvedText || (
                <span style={{ color: '#bbb', fontStyle: 'italic' }}>
                  Your text will appear here...
                </span>
              )}
            </p>
            <button
              style={{
                padding: '6px 12px',
                background: '#fff',
                border: '1px solid #e0e0e0',
                borderRadius: 6,
                fontSize: '0.85rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
              onClick={handleCopy}
            >
              {copied ? '✅ Copied!' : '📋 Copy'}
            </button>
          </div>
        </div>
      </main>

      {/* RIGHT PANEL */}
      <aside
        style={{
          width: 400,
          borderLeft: '1px solid #e0e0e0',
          background: '#fff',
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          overflowY: 'auto',
        }}
      >
        <div>
          <h2
            style={{
              fontSize: '1rem',
              fontWeight: 600,
              color: '#111',
              margin: 0,
              marginBottom: 4,
            }}
          >
            ✏️ Text Builder
          </h2>
          <p
            style={{
              fontSize: '0.85rem',
              color: '#666',
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            Your text is made of blocks. Click a block to edit it. Click ✕ to
            remove it.
          </p>
        </div>

        <TextBuilder
          segments={segments}
          setSegments={setSegments}
          values={values}
        />

        <div
          style={{
            background: '#fffbeb',
            border: '1px solid #fde68a',
            borderRadius: 8,
            padding: 14,
          }}
        >
          <p
            style={{
              fontSize: '0.85rem',
              fontWeight: 600,
              color: '#92400e',
              margin: 0,
              marginBottom: 8,
            }}
          >
            💡 How it works
          </p>
          <ul
            style={{
              margin: 0,
              paddingLeft: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              fontSize: '0.85rem',
              color: '#78350f',
              lineHeight: 1.5,
            }}
          >
            <li>Fill in Name and Age on the left</li>
            <li>Click + Name or + Age to add a variable block</li>
            <li>Click any text block to edit it</li>
            <li>The preview updates live — no code needed</li>
            <li>Age group is detected automatically</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
