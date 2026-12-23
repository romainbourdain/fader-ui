import { Button, Kbd, Tooltip } from 'fader-ui';

export default function TooltipWithShortcut() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={<Button aria-keyshortcuts="M" />}>Mute</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner>
          <Tooltip.Popup>
            <Tooltip.Arrow />
            <span style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'baseline' }}>
              Mute the selected track <Kbd>M</Kbd>
            </span>
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
