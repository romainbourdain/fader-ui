import { fireEvent, render, screen } from '@testing-library/react';
import * as library from 'fader-ui';
import fader from 'virtual:fader-props';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import type { PropsGroup } from '../plugins/props.ts';
import { App } from './App.tsx';
import { components } from './content/components.tsx';
import { flatNav } from './content/nav.ts';
import { demos } from './demos/registry.ts';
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

  // Invariant: a props type composed of several types reads as one honest table: a prop found in only some
  // branches of a union is optional, the branches' types are joined, `never` props are left out, and defaults
  // destructured in the body or named by a constant are shown.
  // Breaking change: a change to the merge in site/plugins/props.ts (`variant` shown as required, or as `never`).
  // Only this test: the other tests only check that a table exists and is named after an export.
  it('reads a props type composed of a union as one table', () => {
    const groups: PropsGroup[] = fader['LevelMeter'] ?? [];
    const table = groups.find((group) => group.name === 'LevelMeter');
    const prop = (name: string) => table?.props.find((p) => p.name === name);
    expect(prop('variant')).toMatchObject({ type: "'bar' | 'grille'", required: false, default: "'bar'" });
    expect(prop('decorative')).toMatchObject({ type: 'boolean', required: false });
    expect(prop('label')?.required).toBe(false);
    expect(prop('segments')).toMatchObject({ type: 'number', default: '12' });
    expect(prop('formatValue')?.type).toBe('(value: number) => string');
    expect(table?.props.filter((p) => p.type === 'never')).toEqual([]);
    expect(table?.extendsText).toContain('typeof Meter.Root');
    // `Card.Root` is a union on `variant`: a tone that two branches name is listed once.
    const cards: PropsGroup[] = fader['Card'] ?? [];
    const card = cards.find((group) => group.name === 'Card.Root');
    const cardProp = (name: string) => card?.props.find((p) => p.name === name);
    expect(cardProp('variant')).toMatchObject({ type: "'glass' | 'module' | 'flat'", required: false, default: "'glass'" });
    expect(cardProp('tone')).toMatchObject({ type: "'cream' | 'ink' | 'teal' | 'coral' | 'orange' | 'lilac'", required: false });
    expect(card?.extendsText).toContain("ComponentProps<'div'>");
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

  // Invariant: every demo renders from its route as a whole page: one h1, no docs sidebar, and a main the skip link focuses.
  // Breaking change: a demo that throws, a demo whose main lacks `id="main"` or `tabIndex={-1}`, or a route that falls back to the docs layout.
  // Only this test: nothing else renders the demos.
  it.each(demos.map((d) => [d.title, d.path] as const))('demo %s', (_title, path) => {
    window.location.hash = `#${path}`;
    render(<App />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(document.getElementById('docs-sidebar')).toBeNull();
    fireEvent.click(screen.getByRole('link', { name: 'Skip to content' }));
    expect(document.activeElement).toBe(screen.getByRole('main'));
  });
});
