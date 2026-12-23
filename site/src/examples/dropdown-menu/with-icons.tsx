import { Button, DropdownMenu } from 'fader-ui';

const Copy = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <rect x="8" y="8" width="12" height="12" rx="2" />
    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
  </svg>
);
const Bin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
  </svg>
);

export default function DropdownMenuWithIcons() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger render={<Button />}>Region</DropdownMenu.Trigger>
      <DropdownMenu.Popup>
        <DropdownMenu.Item>
          <Copy />
          Copy
        </DropdownMenu.Item>
        <DropdownMenu.Item variant="destructive">
          <Bin />
          Delete
        </DropdownMenu.Item>
      </DropdownMenu.Popup>
    </DropdownMenu.Root>
  );
}
