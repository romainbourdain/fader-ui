import { NavigationMenu } from 'fader-ui';

export default function NavigationMenuDefault() {
  return (
    <NavigationMenu.Root aria-label="Main">
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>Instruments</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#keycaps" description="Raised keys that latch and light up.">
              Keycaps
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#knobs" description="Rotary controls with a pointer and a scale.">
              Knobs
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#faders" description="Linear controls that slide in a groove.">
              Faders
            </NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>Displays</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#dot-matrix" description="A grid of lit pixels behind dark glass.">
              Dot matrix
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#flip-clock" description="Split-flap digits that turn over.">
              Flip clock
            </NavigationMenu.Link>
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
