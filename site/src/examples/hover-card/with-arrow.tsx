import { HoverCard } from 'fader-ui';

export default function HoverCardWithArrow() {
  return (
    <p style={{ margin: 0 }}>
      Reverb from the{' '}
      <HoverCard.Root>
        <HoverCard.Trigger href="#plate">plate room</HoverCard.Trigger>
        <HoverCard.Portal>
          <HoverCard.Positioner side="top">
            <HoverCard.Popup>
              <HoverCard.Arrow />
              <strong>Plate room</strong>
              <p style={{ margin: 0, color: 'var(--fader-color-text-muted)' }}>A steel plate, 2.4 s of decay, bright and dense.</p>
            </HoverCard.Popup>
          </HoverCard.Positioner>
        </HoverCard.Portal>
      </HoverCard.Root>{' '}
      on the vocal bus.
    </p>
  );
}
