import { NavigationMenu } from 'fader-ui';

export default function NavigationMenuTwoColumns() {
  return (
    <NavigationMenu.Root aria-label="Docs">
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>Learn</NavigationMenu.Trigger>
          <NavigationMenu.Content columns={2}>
            <NavigationMenu.Link href="#install" description="Add the package and its stylesheet.">
              Installation
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#theming" description="Light, dark and your own tokens.">
              Theming
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#registers" description="When to use glass and when instruments.">
              Two registers
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#a11y" description="Keyboard, contrast and reduced motion.">
              Accessibility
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
