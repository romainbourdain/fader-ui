import { useState } from 'react';
import { NavigationMenu } from 'fader-ui';

const pages = ['Keycaps', 'Knobs', 'Faders'];

export default function NavigationMenuUsage() {
  // A client-side router would set the current page; here a click does.
  const [page, setPage] = useState('Keycaps');
  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
      <NavigationMenu.Root aria-label="Main">
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Trigger>Instruments</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              {pages.map((name) => (
                <NavigationMenu.Link
                  key={name}
                  href={`#${name.toLowerCase()}`}
                  active={page === name}
                  closeOnClick
                  onClick={(event) => {
                    event.preventDefault();
                    setPage(name);
                  }}
                >
                  {name}
                </NavigationMenu.Link>
              ))}
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Popup />
      </NavigationMenu.Root>
      <span>Current page: {page}</span>
    </div>
  );
}
