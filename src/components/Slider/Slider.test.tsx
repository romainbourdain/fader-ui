import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Slider } from './Slider';
import styles from './Slider.module.css';

describe('Slider', () => {
  // Invariant: one formatValue on the root gives the readout and every thumb's aria-valuetext the
  // same text, for a single value and for a range. Breaks if Value or Thumb stops reading the
  // root's function (the readout and the screen reader would disagree); no story or axe rule sees it.
  it('says the same value in the readout and to screen readers', () => {
    render(
      <>
        <Slider.Root defaultValue={-12} min={-60} max={6} formatValue={(v) => `${v} dB`}>
          <Slider.Value data-testid="single" />
          <Slider.Control>
            <Slider.Track>
              <Slider.Thumb getAriaLabel={() => 'Send level'} />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
        <Slider.Root defaultValue={[20, 140]} max={200} formatValue={(v) => `${v} Hz`}>
          <Slider.Value data-testid="range" />
          <Slider.Control>
            <Slider.Track>
              <Slider.Thumb index={0} getAriaLabel={() => 'Lowest'} />
              <Slider.Thumb index={1} getAriaLabel={() => 'Highest'} />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      </>,
    );
    // jsdom has no layout, so Base UI keeps edge-aligned thumbs hidden (and nameless) until measured:
    // read the range inputs in order instead of by name.
    const valueTexts = screen.getAllByRole('slider', { hidden: true }).map((input) => input.getAttribute('aria-valuetext'));
    expect(screen.getByTestId('single').textContent).toBe('-12 dB');
    expect(screen.getByTestId('range').textContent).toBe('20 Hz – 140 Hz');
    expect(valueTexts).toEqual(['-12 dB', '20 Hz', '140 Hz']);
  });

  // Invariant: every part adds a consumer's className after its own, never instead of it. Breaks if
  // one part forwards className to Base UI as is; no story passes one.
  it('keeps each part own class when given a className', () => {
    render(
      <Slider.Root defaultValue={50} className="x-root" data-testid="root">
        <Slider.Label className="x-label">Volume</Slider.Label>
        <Slider.Value className="x-value" data-testid="value" />
        <Slider.Control className="x-control" data-testid="control">
          <Slider.Track className="x-track" data-testid="track">
            <Slider.Indicator className="x-indicator" data-testid="indicator" />
            <Slider.Thumb className="x-thumb" data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>,
    );
    const parts = {
      root: screen.getByTestId('root'),
      label: screen.getByText('Volume'),
      value: screen.getByTestId('value'),
      control: screen.getByTestId('control'),
      track: screen.getByTestId('track'),
      indicator: screen.getByTestId('indicator'),
      thumb: screen.getByTestId('thumb'),
    };
    for (const [part, element] of Object.entries(parts)) {
      expect(element.className, part).toBe(`${styles[part]} x-${part}`);
    }
  });
});
