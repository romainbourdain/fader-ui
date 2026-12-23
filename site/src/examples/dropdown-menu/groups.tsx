import { Button, DropdownMenu } from 'fader-ui';

export default function DropdownMenuGroups() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger render={<Button />}>Session</DropdownMenu.Trigger>
      <DropdownMenu.Popup>
        <DropdownMenu.Group>
          <DropdownMenu.GroupLabel>File</DropdownMenu.GroupLabel>
          <DropdownMenu.Item>Save</DropdownMenu.Item>
          <DropdownMenu.Item>Save as template</DropdownMenu.Item>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.Group>
          <DropdownMenu.GroupLabel>Export</DropdownMenu.GroupLabel>
          <DropdownMenu.Item>Mixdown</DropdownMenu.Item>
          <DropdownMenu.Item>Stems</DropdownMenu.Item>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.LinkItem href="#/components/dropdown-menu">Session help</DropdownMenu.LinkItem>
      </DropdownMenu.Popup>
    </DropdownMenu.Root>
  );
}
