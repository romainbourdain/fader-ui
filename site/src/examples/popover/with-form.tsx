import { Button, Field, Input, Popover } from 'fader-ui';

export default function PopoverWithForm() {
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button />}>Tempo</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner>
          <Popover.Popup>
            <Popover.Title>Session tempo</Popover.Title>
            <Field.Root>
              <Field.Label>Beats per minute</Field.Label>
              <Input defaultValue="124" inputMode="numeric" />
            </Field.Root>
            <Popover.Close render={<Button size="sm" variant="primary" />}>Done</Popover.Close>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
