import { Button, Popover } from 'fader-ui';

export default function PopoverDefault() {
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button />}>Latency</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner>
          <Popover.Popup>
            <Popover.Title>Round-trip latency</Popover.Title>
            <Popover.Description>11.6 ms at 48 kHz with a 256-sample buffer.</Popover.Description>
            <p style={{ margin: 0 }}>Lower the buffer while recording, raise it while mixing.</p>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
