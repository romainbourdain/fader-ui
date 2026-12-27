import { Toggle } from 'fader-ui';
import { homePath } from '../content/nav.ts';
import type { DemoDoc } from '../demos/registry.ts';
import { demos } from '../demos/registry.ts';
import { Link } from '../lib/router.tsx';
import { useTheme } from '../lib/theme.ts';

/** The thin bar above a demo page: back to the docs, the other demos, and the theme. */
export function DemoBar({ current }: { current: DemoDoc }) {
  const [theme, setTheme] = useTheme();
  return (
    <div className="docs-demo-bar">
      <nav aria-label="Demos" className="docs-demo-nav">
        <Link to={homePath} className="docs-demo-back">
          <span aria-hidden="true">← </span>Docs
        </Link>
        <ul>
          {demos.map((d) => (
            <li key={d.slug}>
              <Link to={d.path} aria-current={d.slug === current.slug ? 'page' : undefined}>
                {d.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Toggle size="sm" pressed={theme === 'dark'} onPressedChange={(on) => setTheme(on ? 'dark' : 'light')}>
        Dark
      </Toggle>
    </div>
  );
}
