import { Button, Popover } from 'fader-ui';

export default function PopoverWithArrow() {
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button />}>Clock</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="right">
          <Popover.Popup>
            <Popover.Arrow />
            <Popover.Title>Clock source</Popover.Title>
            <Popover.Description>Synced to the interface’s internal clock.</Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
