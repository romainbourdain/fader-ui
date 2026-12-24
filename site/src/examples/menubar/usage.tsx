import { useState } from 'react';
import { Menubar } from 'fader-ui';

export default function MenubarUsage() {
  const [last, setLast] = useState('nothing yet');
  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
      <Menubar.Root aria-label="Session">
        <Menubar.Menu>
          <Menubar.Trigger>File</Menubar.Trigger>
          <Menubar.Popup>
            <Menubar.Item onClick={() => setLast('saved')}>Save</Menubar.Item>
            <Menubar.Item onClick={() => setLast('bounced')}>Bounce mix</Menubar.Item>
          </Menubar.Popup>
        </Menubar.Menu>
        <Menubar.Menu>
          <Menubar.Trigger>Edit</Menubar.Trigger>
          <Menubar.Popup>
            <Menubar.Item onClick={() => setLast('undone')}>Undo</Menubar.Item>
            <Menubar.Item onClick={() => setLast('redone')}>Redo</Menubar.Item>
          </Menubar.Popup>
        </Menubar.Menu>
      </Menubar.Root>
      <span>Last action: {last}</span>
    </div>
  );
}
