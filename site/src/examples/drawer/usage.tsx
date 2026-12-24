import { Button, Drawer } from 'fader-ui';

export default function DrawerUsage() {
  return (
    <Drawer.Root swipeDirection="down" onOpenChange={(open) => console.log(open)}>
      <Drawer.Trigger render={<Button />}>Export</Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Popup>
          <Drawer.Title>Export the mix</Drawer.Title>
          <Drawer.Description>Writes every unmuted track to one stereo file.</Drawer.Description>
          <Drawer.Actions>
            <Drawer.Close render={<Button />}>Cancel</Drawer.Close>
            <Drawer.Close render={<Button variant="primary" />}>Export</Drawer.Close>
          </Drawer.Actions>
        </Drawer.Popup>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
