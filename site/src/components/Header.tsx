import { Button, Led, Toggle } from 'fader-ui';
import { Link } from '../lib/router.tsx';
import { useTheme } from '../lib/theme.ts';

export const REPO_URL = 'https://github.com/romainbourdain/fader-ui';

export function Header({ menuOpen, onMenu }: { menuOpen: boolean; onMenu: () => void }) {
  const [theme, setTheme] = useTheme();
  return (
    <header className="docs-header">
      <div className="docs-header-inner">
        <Button className="docs-menu-button" size="sm" variant="ghost" aria-expanded={menuOpen} aria-controls="docs-sidebar" onClick={onMenu}>
          Menu
        </Button>
        <Link to="/" className="docs-logo">
          <Led lit />
          Design system
        </Link>
        <div className="docs-header-actions">
          <Button size="sm" variant="ghost" render={<a href={REPO_URL} target="_blank" rel="noreferrer" />} nativeButton={false}>
            GitHub
          </Button>
          <Toggle size="sm" pressed={theme === 'dark'} onPressedChange={(on) => setTheme(on ? 'dark' : 'light')}>
            Dark
          </Toggle>
        </div>
      </div>
    </header>
  );
}
