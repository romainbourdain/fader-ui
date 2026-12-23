import { Button, DropdownMenu } from 'fader-ui';

export default function DropdownMenuSubmenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger render={<Button />}>Insert</DropdownMenu.Trigger>
      <DropdownMenu.Popup>
        <DropdownMenu.Item>Audio track</DropdownMenu.Item>
        <DropdownMenu.Item>MIDI track</DropdownMenu.Item>
        <DropdownMenu.SubmenuRoot>
          <DropdownMenu.SubmenuTrigger>Effect</DropdownMenu.SubmenuTrigger>
          <DropdownMenu.Popup>
            <DropdownMenu.Item>Compressor</DropdownMenu.Item>
            <DropdownMenu.Item>Equaliser</DropdownMenu.Item>
            <DropdownMenu.Item>Reverb</DropdownMenu.Item>
          </DropdownMenu.Popup>
        </DropdownMenu.SubmenuRoot>
      </DropdownMenu.Popup>
    </DropdownMenu.Root>
  );
}
