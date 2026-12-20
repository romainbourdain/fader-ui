import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Fader } from './Fader';
import styles from './Fader.module.css';

describe('Fader', () => {
  // Invariant: one formatValue on the root gives the readout and the cap's aria-valuetext the same
  // text. Breaks if Value or Thumb stops reading the root's function (the readout and the screen
  // reader would disagree); no story or axe rule sees it.
  it('says the same value in the readout and to screen readers', () => {
    render(
      <Fader.Root defaultValue={-12} min={-60} max={6} formatValue={(v) => `${v} dB`}>
        <Fader.Control>
          <Fader.Track>
            <Fader.Thumb aria-label="Master" />
          </Fader.Track>
        </Fader.Control>
        <Fader.Value data-testid="value" />
      </Fader.Root>,
    );
    // jsdom has no layout, so Base UI keeps an edge-aligned cap hidden until measured: query hidden roles.
    const input = screen.getByRole('slider', { hidden: true });
    expect(screen.getByTestId('value').textContent).toBe('-12 dB');
    expect(input.getAttribute('aria-valuetext')).toBe('-12 dB');
  });

  // Invariant: every part adds a consumer's className after its own, never instead of it. Breaks if
  // one part forwards className to Base UI (or the scale's div) as is; no story passes one.
  it('keeps each part own class when given a className', () => {
    render(
      <Fader.Root defaultValue={50} className="x-root" data-testid="root">
        <Fader.Control className="x-control" data-testid="control">
          <Fader.Scale className="x-scale" data-testid="scale" />
          <Fader.Track className="x-track" data-testid="track">
            <Fader.Indicator className="x-indicator" data-testid="indicator" />
            <Fader.Thumb className="x-thumb" data-testid="thumb" />
          </Fader.Track>
        </Fader.Control>
        <Fader.Label className="x-label">Ch 1</Fader.Label>
        <Fader.Value className="x-value" data-testid="value" />
      </Fader.Root>,
    );
    const parts = {
      root: screen.getByTestId('root'),
      control: screen.getByTestId('control'),
      scale: screen.getByTestId('scale'),
      track: screen.getByTestId('track'),
      indicator: screen.getByTestId('indicator'),
      thumb: screen.getByTestId('thumb'),
      label: screen.getByText('Ch 1'),
      value: screen.getByTestId('value'),
    };
    for (const [part, element] of Object.entries(parts)) {
      expect(element.className, part).toBe(`${styles[part]} x-${part}`);
    }
  });
});
