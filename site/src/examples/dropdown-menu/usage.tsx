import { useState } from 'react';
import { Button, DropdownMenu } from 'fader-ui';

export default function DropdownMenuUsage() {
  const [last, setLast] = useState('nothing yet');
  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger render={<Button />}>Clip</DropdownMenu.Trigger>
        <DropdownMenu.Popup>
          <DropdownMenu.Item onClick={() => setLast('split')}>Split at playhead</DropdownMenu.Item>
          <DropdownMenu.Item variant="destructive" onClick={() => setLast('deleted')}>
            Delete
          </DropdownMenu.Item>
        </DropdownMenu.Popup>
      </DropdownMenu.Root>
      <span>Last action: {last}</span>
    </div>
  );
}
