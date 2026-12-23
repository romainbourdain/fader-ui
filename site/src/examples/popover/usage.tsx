import { Button, Popover } from 'fader-ui';

export default function PopoverUsage() {
  return (
    <Popover.Root onOpenChange={(open) => console.log(open)}>
      <Popover.Trigger render={<Button />}>Latency</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner>
          <Popover.Popup>
            <Popover.Title>Round-trip latency</Popover.Title>
            <Popover.Description>11.6 ms at 48 kHz.</Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
