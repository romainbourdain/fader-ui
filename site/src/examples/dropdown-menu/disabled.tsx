import { Button, DropdownMenu } from 'fader-ui';

export default function DropdownMenuDisabled() {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger render={<Button />}>Edit</DropdownMenu.Trigger>
        <DropdownMenu.Popup>
          <DropdownMenu.Item disabled>Undo</DropdownMenu.Item>
          <DropdownMenu.Item>Cut</DropdownMenu.Item>
          <DropdownMenu.Item disabled>Paste</DropdownMenu.Item>
        </DropdownMenu.Popup>
      </DropdownMenu.Root>
      <DropdownMenu.Root disabled>
        <DropdownMenu.Trigger render={<Button />}>Locked</DropdownMenu.Trigger>
        <DropdownMenu.Popup>
          <DropdownMenu.Item>Unlock</DropdownMenu.Item>
        </DropdownMenu.Popup>
      </DropdownMenu.Root>
    </div>
  );
}
