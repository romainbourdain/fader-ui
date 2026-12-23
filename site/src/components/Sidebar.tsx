import { Input } from 'fader-ui';
import { useState } from 'react';
import { homePath, nav } from '../content/nav.ts';
import { Link, useRoute } from '../lib/router.tsx';

export function Sidebar({ open }: { open: boolean }) {
  const route = useRoute();
  const path = route.path === '/' ? homePath : route.path;
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const groups = nav
    .map((group) => ({ ...group, items: group.items.filter((item) => item.title.toLowerCase().includes(needle)) }))
    .filter((group) => group.items.length > 0);

  return (
    <aside id="docs-sidebar" className="docs-sidebar" data-open={open ? '' : undefined}>
      <Input size="sm" type="search" aria-label="Filter the docs" placeholder="Filter" value={query} onChange={(e) => setQuery(e.target.value)} />
      <nav aria-label="Docs">
        {groups.map((group) => (
          <div key={group.title} className="docs-nav-group">
            <h2 className="docs-nav-title">{group.title}</h2>
            <ul>
              {group.items.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} aria-current={item.path === path ? 'page' : undefined}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {groups.length === 0 ? <p className="docs-muted">Nothing matches &ldquo;{query}&rdquo;.</p> : null}
      </nav>
    </aside>
  );
}
