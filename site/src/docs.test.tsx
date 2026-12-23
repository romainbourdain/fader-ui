import { fireEvent, render, screen } from '@testing-library/react';
import * as library from 'fader-ui';
import fader from 'virtual:fader-props';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { App } from './App.tsx';
import { components } from './content/components.tsx';
import { flatNav } from './content/nav.ts';
import { exampleIds } from './lib/examples.ts';

// Names the library exports that are components (`Button`, `Slider`), not helpers (`tokenVar`).
const exportedComponents = Object.keys(library).filter((name) => /^[A-Z]/.test(name));

describe('the docs cover the library', () => {
  // Invariant: a component added to the library gets a docs page, with a usage example and an API table.
  // Breaking change: exporting a new component from src/index.ts and forgetting the docs.
  // Only this test: the build and the other tests do not look at the docs' content.
  it('has a page for every exported component, with its usage, examples and props', () => {
    expect(components.flatMap((c) => [c.name, ...(c.alsoExports ?? [])]).sort()).toEqual([...exportedComponents].sort());
    for (const doc of components) {
      for (const id of [doc.usage, doc.hero.id, ...doc.examples.map((e) => e.id)]) expect(exampleIds, `${doc.name}: ${id}`).toContain(id);
      expect(fader[doc.folder]?.length, `${doc.name} has an API table`).toBeGreaterThan(0);
    }
  });

  // Invariant: an API table is titled with the name a consumer writes (`Field.Error`, `Card.Header`), and that part exists.
  // Breaking change: a compound part whose function name differs from its exported key (`Error: ErrorMessage`).
  // Only this test: the plugin's output is not type-checked against the library's exports.
  it('names every API table after an exported component or part', () => {
    for (const doc of components) {
      for (const group of fader[doc.folder] ?? []) {
        for (const name of group.name.split(', ')) {
          const [component = '', part] = name.split('.');
          const exported = (library as Record<string, unknown>)[component];
          expect(part ? (exported as Record<string, unknown> | undefined)?.[part] : exported, `${doc.name}: ${name}`).toBeDefined();
        }
      }
    }
  });

  // Invariant: no example file is left unused, so the examples folder matches what the pages show.
  // Breaking change: renaming an example id in one place only.
  // Only this test: an unused file is not an error anywhere else.
  it('uses every example file', () => {
    const used = new Set(components.flatMap((c) => [c.usage, c.hero.id, ...c.examples.map((e) => e.id)]));
    const unused = exampleIds.filter((id) => !used.has(id));
    expect(unused).toEqual([]);
  });
});

describe('every page renders', () => {
  beforeAll(() => {
    // jsdom has none of these browser APIs.
    window.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
    window.matchMedia = ((query: string) => ({ matches: false, media: query, addEventListener: vi.fn(), removeEventListener: vi.fn() })) as unknown as typeof window.matchMedia;
    window.IntersectionObserver = class {
      observe = vi.fn();
      disconnect = vi.fn();
    } as unknown as typeof IntersectionObserver;
  });

  // Invariant: a page, its examples and its tables render without throwing, from the route in the URL.
  // Breaking change: an example that throws, or a doc that points at a missing example.
  // Only this test: type checking does not run the examples.
  it.each(flatNav.map((item) => [item.title, item.path] as const))('%s', (title, path) => {
    window.location.hash = `#${path}`;
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(title);
  });

  // Invariant: the skip link moves focus to the main content and leaves the page in place.
  // Breaking change: a plain `href="#main"`, which the hash router reads as a page address ("Page not found").
  // Only this test: nothing else activates the skip link.
  it('skip link keeps the page and focuses the main content', () => {
    window.location.hash = '#/components/button';
    render(<App />);
    fireEvent.click(screen.getByRole('link', { name: 'Skip to content' }));
    expect(window.location.hash).toBe('#/components/button');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Button');
    expect(document.activeElement).toBe(screen.getByRole('main'));
  });
});
