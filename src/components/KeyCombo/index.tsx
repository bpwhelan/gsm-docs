import React from 'react';

export default function KeyCombo({ keys }: { keys: string }): React.ReactElement {
  const parts = keys.split('+').map((k) => k.trim()).filter(Boolean);
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', verticalAlign: 'middle' }}>
      {parts.map((part, idx) => (
        <React.Fragment key={`${part}-${idx}`}>
          <kbd>{part}</kbd>
          {idx < parts.length - 1 && (
            <span style={{ opacity: 0.55, fontSize: '0.8em', fontWeight: 600 }}>+</span>
          )}
        </React.Fragment>
      ))}
    </span>
  );
}
