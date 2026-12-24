import { Menubar } from 'fader-ui';

export default function MenubarVertical() {
  return (
    <Menubar.Root aria-label="Tools" orientation="vertical">
      <Menubar.Menu>
        <Menubar.Trigger>Draw</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item>Pencil</Menubar.Item>
          <Menubar.Item>Line</Menubar.Item>
        </Menubar.Popup>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Select</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item>All notes</Menubar.Item>
          <Menubar.Item>Same pitch</Menubar.Item>
        </Menubar.Popup>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Quantise</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Item>To 1/8</Menubar.Item>
          <Menubar.Item>To 1/16</Menubar.Item>
        </Menubar.Popup>
      </Menubar.Menu>
    </Menubar.Root>
  );
}
