import { HoverCard } from 'fader-ui';

export default function HoverCardUsage() {
  return (
    <HoverCard.Root>
      <HoverCard.Trigger href="/people/ada">Ada Lindqvist</HoverCard.Trigger>
      <HoverCard.Portal>
        <HoverCard.Positioner>
          <HoverCard.Popup>
            <p style={{ margin: 0 }}>Mix engineer, Stockholm. 48 sessions.</p>
          </HoverCard.Popup>
        </HoverCard.Positioner>
      </HoverCard.Portal>
    </HoverCard.Root>
  );
}
