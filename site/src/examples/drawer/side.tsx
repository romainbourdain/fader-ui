import { Button, Drawer, type DrawerRootProps } from 'fader-ui';

const edges: { direction: NonNullable<DrawerRootProps['swipeDirection']>; label: string }[] = [
  { direction: 'left', label: 'Left' },
  { direction: 'right', label: 'Right' },
  { direction: 'up', label: 'Top' },
];

export default function DrawerSide() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
      {edges.map(({ direction, label }) => (
        <Drawer.Root key={direction} swipeDirection={direction}>
          <Drawer.Trigger render={<Button />}>{label}</Drawer.Trigger>
          <Drawer.Portal>
            <Drawer.Backdrop />
            <Drawer.Popup>
              <Drawer.Title>Library</Drawer.Title>
              <Drawer.Description>Drag a sound onto a track to use it.</Drawer.Description>
              <ul style={{ margin: 0, paddingInlineStart: '1.25rem' }}>
                <li>Kick, dry</li>
                <li>Snare, room</li>
                <li>Hi-hat, closed</li>
              </ul>
              <Drawer.Actions>
                <Drawer.Close render={<Button />}>Close</Drawer.Close>
              </Drawer.Actions>
            </Drawer.Popup>
          </Drawer.Portal>
        </Drawer.Root>
      ))}
    </div>
  );
}
