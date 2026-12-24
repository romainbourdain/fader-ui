import { Menubar } from 'fader-ui';

export default function MenubarDisabled() {
  return (
    <Menubar.Root aria-label="Session">
      <Menubar.Menu>
        <Menubar.Trigger>Edit</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item>Undo</Menubar.Item>
          <Menubar.Item disabled>Redo</Menubar.Item>
        </Menubar.Popup>
      </Menubar.Menu>
      <Menubar.Menu disabled>
        <Menubar.Trigger>Plug-ins</Menubar.Trigger>
      </Menubar.Menu>
    </Menubar.Root>
  );
}
