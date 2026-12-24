import { Button, Drawer } from 'fader-ui';

export default function DrawerDefault() {
  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button />}>Export</Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Popup>
          <Drawer.Title>Export the mix</Drawer.Title>
          <Drawer.Description>Writes every unmuted track to one stereo file.</Drawer.Description>
          <p style={{ margin: 0 }}>The project is 4 minutes 12 seconds long. Exporting takes about a minute.</p>
          <Drawer.Actions>
            <Drawer.Close render={<Button />}>Cancel</Drawer.Close>
            <Drawer.Close render={<Button variant="primary" />}>Export</Drawer.Close>
          </Drawer.Actions>
        </Drawer.Popup>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
