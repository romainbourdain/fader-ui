import { useState } from 'react';
import { Button, DropdownMenu } from 'fader-ui';

export default function DropdownMenuCheckboxAndRadio() {
  const [metronome, setMetronome] = useState(true);
  const [snap, setSnap] = useState('beat');
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger render={<Button />}>View</DropdownMenu.Trigger>
      <DropdownMenu.Popup>
        <DropdownMenu.CheckboxItem checked={metronome} onCheckedChange={setMetronome}>
          Metronome
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.CheckboxItem defaultChecked={false}>Count-in</DropdownMenu.CheckboxItem>
        <DropdownMenu.Separator />
        <DropdownMenu.RadioGroup value={snap} onValueChange={(value) => setSnap(String(value))}>
          <DropdownMenu.GroupLabel>Snap to</DropdownMenu.GroupLabel>
          <DropdownMenu.RadioItem value="bar">Bar</DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem value="beat">Beat</DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem value="off">Off</DropdownMenu.RadioItem>
        </DropdownMenu.RadioGroup>
      </DropdownMenu.Popup>
    </DropdownMenu.Root>
  );
}
