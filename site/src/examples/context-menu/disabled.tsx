import { ContextMenu } from 'fader-ui';

const lane = {
  display: 'grid',
  placeItems: 'center',
  inlineSize: '14rem',
  blockSize: '6rem',
  borderRadius: 'var(--fader-radius-panel)',
  background: 'var(--fader-color-glass-inset)',
  color: 'var(--fader-color-text-muted)',
};

export default function ContextMenuDisabled() {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
      <ContextMenu.Root>
        <ContextMenu.Trigger tabIndex={0} role="group" aria-label="Edit area" style={lane}>
          Some items disabled
        </ContextMenu.Trigger>
        <ContextMenu.Popup>
          <ContextMenu.Item disabled>Undo</ContextMenu.Item>
          <ContextMenu.Item>Cut</ContextMenu.Item>
          <ContextMenu.Item disabled>Paste</ContextMenu.Item>
        </ContextMenu.Popup>
      </ContextMenu.Root>
      <ContextMenu.Root disabled>
        <ContextMenu.Trigger tabIndex={0} role="group" aria-label="Locked area" style={lane}>
          Menu disabled
        </ContextMenu.Trigger>
        <ContextMenu.Popup>
          <ContextMenu.Item>Unlock</ContextMenu.Item>
        </ContextMenu.Popup>
      </ContextMenu.Root>
    </div>
  );
}
