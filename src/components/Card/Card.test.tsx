import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Card } from './Card';
import styles from './Card.module.css';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Card', () => {
  // Invariant: a card is named by its Title only when it can carry a name (section, article, or an
  // explicit role), including when the element comes from a render function; a plain div never is
  // (ARIA 1.2 prohibits it). Breaks if aria-labelledby is set unconditionally or the element check
  // is dropped (card spec, *Accessibility*). axe sees the div case, but not a section left unnamed.
  it('is named by its title only when rendered as a nameable element', () => {
    render(
      <>
        <Card.Root render={<section />}>
          <Card.Title>Mixer</Card.Title>
        </Card.Root>
        <Card.Root render={(props) => <article {...props} />}>
          <Card.Title>Night drive</Card.Title>
        </Card.Root>
        <Card.Root data-testid="plain">
          <Card.Title>Plain</Card.Title>
        </Card.Root>
      </>,
    );
    expect(screen.getByRole('region', { name: 'Mixer' })).toBeTruthy();
    expect(screen.getByRole('article', { name: 'Night drive' })).toBeTruthy();
    expect(screen.getByTestId('plain').hasAttribute('aria-labelledby')).toBe(false);
  });

  // Invariant: the server HTML already names a section card by its Title and describes its link by
  // the Description, before any effect runs. Breaks if the ids are only set by layout effects (they
  // do not run on the server); the stories and axe only see the hydrated page.
  it('links the title and description in the server render', () => {
    const container = document.createElement('div');
    container.innerHTML = renderToString(
      <Card.Root render={<section />}>
        <Card.Title>
          <Card.Link href="#a">Night drive</Card.Link>
        </Card.Title>
        <Card.Description>Eight tracks.</Card.Description>
      </Card.Root>,
    );
    const section = container.querySelector('section');
    const link = container.querySelector('a');
    expect(container.querySelector('h3')?.id).toBe(section?.getAttribute('aria-labelledby'));
    expect(container.querySelector('p')?.id).toBe(link?.getAttribute('aria-describedby'));
    expect(section?.getAttribute('aria-labelledby')).toBeTruthy();
  });

  // Invariant: Card.Link makes a glass card interactive (its hit area covers the card) and is
  // described by the Description; inside a module it stays a plain link and warns. Breaks if the
  // link stretches in a module (a missed press on a knob would navigate) or loses its description;
  // no story renders a link in a module, and axe does not check descriptions.
  it('stretches a link over a glass card, never over a module', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(
      <>
        <Card.Root data-testid="glass">
          <Card.Title>
            <Card.Link href="#a">Night drive</Card.Link>
          </Card.Title>
          <Card.Description>Eight tracks.</Card.Description>
        </Card.Root>
        <Card.Root variant="module" data-testid="module">
          <Card.Title>
            <Card.Link href="#b">Sequencer</Card.Link>
          </Card.Title>
        </Card.Root>
      </>,
    );
    const glassLink = screen.getByRole('link', { name: 'Night drive' });
    expect(screen.getByTestId('glass').hasAttribute('data-interactive')).toBe(true);
    expect(glassLink.hasAttribute('data-stretched')).toBe(true);
    expect(glassLink).toHaveAccessibleDescription('Eight tracks.');

    expect(screen.getByTestId('module').hasAttribute('data-interactive')).toBe(false);
    expect(screen.getByRole('link', { name: 'Sequencer' }).hasAttribute('data-stretched')).toBe(false);
    expect(warn).toHaveBeenCalledTimes(1);
  });

  // Invariant: a flat card is a text surface that can open something and always has an accent hue: Card.Link
  // stretches over it as over glass, and a tone that is not one of the four accents (a neutral) falls back
  // to orange with a warning (card spec, *Flat*).
  // Breaking change: `data-tone` passed through as given (a `cream` flat card would take the cream module's
  // muted text, under 4.5:1 on the orange surface), or the link left plain on a flat card.
  // Only this test: no story gives a flat card a neutral tone, and a story cannot tell a stretched link from a plain one.
  it('gives a flat card an accent hue and lets a link stretch over it', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(
      <>
        <Card.Root variant="flat" data-testid="default">
          <Card.Title>
            <Card.Link href="#a">Release notes</Card.Link>
          </Card.Title>
          <Card.Description>What changed this week.</Card.Description>
        </Card.Root>
        <Card.Root variant="flat" tone="lilac" data-testid="lilac" />
        {/* @ts-expect-error a neutral is not a flat colour: the types refuse it, and untyped code falls back to orange */}
        <Card.Root variant="flat" tone="cream" data-testid="neutral" />
        <Card.Root tone="lilac" data-testid="glass" />
      </>,
    );
    expect(screen.getByTestId('default')).toHaveAttribute('data-tone', 'orange');
    expect(screen.getByTestId('lilac')).toHaveAttribute('data-tone', 'lilac');
    expect(screen.getByTestId('neutral')).toHaveAttribute('data-tone', 'orange');
    expect(screen.getByTestId('glass').hasAttribute('data-tone')).toBe(false);
    expect(warn).toHaveBeenCalledTimes(1);

    const link = screen.getByRole('link', { name: 'Release notes' });
    expect(screen.getByTestId('default').hasAttribute('data-interactive')).toBe(true);
    expect(link.hasAttribute('data-stretched')).toBe(true);
    expect(link).toHaveAccessibleDescription('What changed this week.');
  });

  // Invariant: a consumer's className is added after ours, never instead of it. Breaks with
  // `className ?? styles.root`, or if it is merged with Base UI's mergeProps (consumer's class first);
  // no story passes one.
  it('keeps its own class when given a className', () => {
    render(<Card.Root className="extra" data-testid="card" />);
    expect(screen.getByTestId('card').className).toBe(`${styles.root} extra`);
  });
});
