import { NavigationMenu } from 'fader-ui';

export default function NavigationMenuCurrentPage() {
  return (
    <NavigationMenu.Root aria-label="Main">
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>Instruments</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#keycaps">Keycaps</NavigationMenu.Link>
            <NavigationMenu.Link href="#knobs">Knobs</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link href="#changelog" active>
            Changelog
          </NavigationMenu.Link>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link href="#about">About</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Popup />
    </NavigationMenu.Root>
  );
}
