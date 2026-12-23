import { ContextMenu } from 'fader-ui';

const lane = {
  display: 'grid',
  placeItems: 'center',
  inlineSize: '20rem',
  blockSize: '6rem',
  borderRadius: 'var(--fader-radius-panel)',
  background: 'var(--fader-color-glass-inset)',
  color: 'var(--fader-color-text-muted)',
};

export default function ContextMenuDefault() {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger tabIndex={0} role="group" aria-label="Drums lane" style={lane}>
        Right-click or long-press here
      </ContextMenu.Trigger>
      <ContextMenu.Popup>
        <ContextMenu.Item>Split at pointer</ContextMenu.Item>
        <ContextMenu.Item>Duplicate region</ContextMenu.Item>
        <ContextMenu.Item>Rename</ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item variant="destructive">Delete region</ContextMenu.Item>
      </ContextMenu.Popup>
    </ContextMenu.Root>
  );
}
