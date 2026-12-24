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

export default function ContextMenuSubmenu() {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger tabIndex={0} role="group" aria-label="Vocals region" style={lane}>
        Vocals region
      </ContextMenu.Trigger>
      <ContextMenu.Popup>
        <ContextMenu.Item>Duplicate</ContextMenu.Item>
        <ContextMenu.SubmenuRoot>
          <ContextMenu.SubmenuTrigger>Move to lane</ContextMenu.SubmenuTrigger>
          <ContextMenu.Popup>
            <ContextMenu.Item>Bass</ContextMenu.Item>
            <ContextMenu.Item>Keys</ContextMenu.Item>
            <ContextMenu.Item>Drums</ContextMenu.Item>
          </ContextMenu.Popup>
        </ContextMenu.SubmenuRoot>
      </ContextMenu.Popup>
    </ContextMenu.Root>
  );
}
