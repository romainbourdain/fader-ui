import { Menubar } from 'fader-ui';

export default function MenubarDefault() {
  return (
    <Menubar.Root aria-label="Session">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item>New session</Menubar.Item>
          <Menubar.Item>Open session</Menubar.Item>
          <Menubar.Item>Save</Menubar.Item>
          <Menubar.Separator />
          <Menubar.Item variant="destructive">Close session</Menubar.Item>
        </Menubar.Popup>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Edit</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item>Undo</Menubar.Item>
          <Menubar.Item>Redo</Menubar.Item>
          <Menubar.Separator />
          <Menubar.Item>Cut</Menubar.Item>
          <Menubar.Item>Copy</Menubar.Item>
          <Menubar.Item>Paste</Menubar.Item>
        </Menubar.Popup>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Track</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item>Add audio track</Menubar.Item>
          <Menubar.Item>Add MIDI track</Menubar.Item>
          <Menubar.Item>Freeze</Menubar.Item>
        </Menubar.Popup>
      </Menubar.Menu>
    </Menubar.Root>
  );
}
