import { useState } from 'react';
import { ContextMenu } from 'fader-ui';

const lane = {
  display: 'grid',
  placeItems: 'center',
  inlineSize: '16rem',
  blockSize: '5rem',
  borderRadius: 'var(--fader-radius-panel)',
  background: 'var(--fader-color-glass-inset)',
};

export default function ContextMenuUsage() {
  const [last, setLast] = useState('nothing yet');
  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
      <ContextMenu.Root>
        <ContextMenu.Trigger tabIndex={0} role="group" aria-label="Clip" style={lane}>
          Clip
        </ContextMenu.Trigger>
        <ContextMenu.Popup>
          <ContextMenu.Item onClick={() => setLast('split')}>Split at pointer</ContextMenu.Item>
          <ContextMenu.Item variant="destructive" onClick={() => setLast('deleted')}>
            Delete
          </ContextMenu.Item>
        </ContextMenu.Popup>
      </ContextMenu.Root>
      <span>Last action: {last}</span>
    </div>
  );
}
