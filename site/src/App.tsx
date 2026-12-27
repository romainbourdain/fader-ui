import { useEffect, useState, type ReactNode } from 'react';
import { DemoBar } from './components/DemoBar.tsx';
import { Header } from './components/Header.tsx';
import { Sidebar } from './components/Sidebar.tsx';
import { Toc } from './components/Toc.tsx';
import { components } from './content/components.tsx';
import { flatNav, homePath } from './content/nav.ts';
import { demos } from './demos/registry.ts';
import { ComponentPage } from './pages/ComponentPage.tsx';
import { Link, useRoute, useScrollOnNavigate } from './lib/router.tsx';

function NotFound() {
  return (
    <article className="docs-prose">
      <h1>Page not found</h1>
      <p>
        There is no page at this address. Pick a component in the menu, or start with <Link to={homePath}>the first one</Link>.
      </p>
    </article>
  );
}

function pageFor(path: string): ReactNode {
  const slug = /^\/components\/([\w-]+)$/.exec(path)?.[1];
  const doc = components.find((c) => c.slug === slug);
  return doc ? <ComponentPage doc={doc} /> : <NotFound />;
}

export function App() {
  const raw = useRoute();
  // The docs are only the components: the home page is the first one.
  const route = raw.path === '/' ? { ...raw, path: homePath } : raw;
  const [menuOpen, setMenuOpen] = useState(false);
  useScrollOnNavigate(route);

  const demo = demos.find((d) => d.path === route.path);
  const title = demo ? `${demo.title} demo` : flatNav.find((item) => item.path === route.path)?.title;
  useEffect(() => {
    document.title = title ? `${title} – Design system` : 'Design system';
  }, [title]);

  // The router reads every hash as a page address, so the skip link moves focus itself instead of navigating to `#main`.
  const skip = (
    <a
      className="docs-skip"
      href="#main"
      onClick={(event) => {
        event.preventDefault();
        document.getElementById('main')?.focus();
      }}
    >
      Skip to content
    </a>
  );

  // A demo is a whole page of its own: full width, under the demo bar, with its own landmarks and `main`.
  if (demo) {
    return (
      <>
        {skip}
        <DemoBar current={demo} />
        <demo.Page />
      </>
    );
  }

  return (
    <>
      {skip}
      <Header menuOpen={menuOpen} onMenu={() => setMenuOpen((open) => !open)} />
      <div className="docs-layout" onClick={(event) => event.target instanceof Element && event.target.closest('#docs-sidebar a') && setMenuOpen(false)}>
        <Sidebar open={menuOpen} />
        <main id="main" tabIndex={-1}>
          {pageFor(route.path)}
        </main>
        <Toc />
      </div>
    </>
  );
}
