import { Menubar } from 'fader-ui';

export default function MenubarSubmenu() {
  return (
    <Menubar.Root aria-label="Session">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item>New session</Menubar.Item>
          <Menubar.SubmenuRoot>
            <Menubar.SubmenuTrigger>Export</Menubar.SubmenuTrigger>
            <Menubar.Popup>
              <Menubar.Item>Stereo mix</Menubar.Item>
              <Menubar.Item>Stems</Menubar.Item>
              <Menubar.Item>MIDI file</Menubar.Item>
            </Menubar.Popup>
          </Menubar.SubmenuRoot>
        </Menubar.Popup>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Edit</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item>Undo</Menubar.Item>
          <Menubar.Item>Redo</Menubar.Item>
        </Menubar.Popup>
      </Menubar.Menu>
    </Menubar.Root>
  );
}
