import { HoverCard } from 'fader-ui';

export default function HoverCardDelay() {
  return (
    <p style={{ margin: 0 }}>
      Mastered by{' '}
      <HoverCard.Root>
        <HoverCard.Trigger href="#theo" delay={200} closeDelay={100}>
          Theo Marsh
        </HoverCard.Trigger>
        <HoverCard.Portal>
          <HoverCard.Positioner>
            <HoverCard.Popup>
              <p style={{ margin: 0 }}>Mastering engineer. Cuts to tape and to vinyl.</p>
            </HoverCard.Popup>
          </HoverCard.Positioner>
        </HoverCard.Portal>
      </HoverCard.Root>
      .
    </p>
  );
}
