import { NavigationMenu } from 'fader-ui';

export default function NavigationMenuVertical() {
  return (
    <NavigationMenu.Root aria-label="Sections" orientation="vertical">
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>Instruments</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#keycaps">Keycaps</NavigationMenu.Link>
            <NavigationMenu.Link href="#knobs">Knobs</NavigationMenu.Link>
            <NavigationMenu.Link href="#faders">Faders</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>Displays</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#dot-matrix">Dot matrix</NavigationMenu.Link>
            <NavigationMenu.Link href="#flip-clock">Flip clock</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link href="#changelog">Changelog</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Popup />
    </NavigationMenu.Root>
  );
}
