import { Button, DropdownMenu } from 'fader-ui';

export default function DropdownMenuDefault() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger render={<Button />}>Track</DropdownMenu.Trigger>
      <DropdownMenu.Popup>
        <DropdownMenu.Item>Rename</DropdownMenu.Item>
        <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
        <DropdownMenu.Item>Freeze</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="destructive">Delete track</DropdownMenu.Item>
      </DropdownMenu.Popup>
    </DropdownMenu.Root>
  );
}
