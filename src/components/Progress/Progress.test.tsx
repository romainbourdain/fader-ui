import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Progress } from './Progress';
import styles from './Progress.module.css';

describe('Progress', () => {
  // Invariant: one formatValue on the root gives the readout and the progress bar's aria-valuetext
  // the same text, from the value clamped to the range (as aria-valuenow and the fill are). Breaks
  // if Value or Root stops reading the root's function, or the clamp is dropped (the text would say
  // "12 of 8" while the bar is full); no story or axe rule sees aria-valuetext.
  it('says the same clamped value in the readout and to screen readers', () => {
    render(
      <>
        <Progress.Root value={3} max={8} formatValue={(v) => `${v} of 8`} aria-label="Files">
          <Progress.Value data-testid="value" />
        </Progress.Root>
        <Progress.Root value={12} max={8} formatValue={(v) => `${v} of 8`} aria-label="Over">
          <Progress.Value data-testid="over" />
        </Progress.Root>
      </>,
    );
    expect(screen.getByTestId('value').textContent).toBe('3 of 8');
    expect(screen.getByRole('progressbar', { name: 'Files' }).getAttribute('aria-valuetext')).toBe('3 of 8');
    expect(screen.getByTestId('over').textContent).toBe('8 of 8');
    expect(screen.getByRole('progressbar', { name: 'Over' }).getAttribute('aria-valuetext')).toBe('8 of 8');
  });

  // Invariant: while indeterminate, formatValue is never called: the readout stays empty and the
  // bar keeps a value text of its own (Base UI's), never an empty one or a formatted "null". Breaks
  // if the wrapper passes null through ("null of 8") or always overrides Base UI's text; the
  // screenshot shows no readout either way, so only this test sees the screen-reader text.
  it('never formats a missing value while indeterminate', () => {
    const formatValue = vi.fn((v: number) => `${v} of 8`);
    render(
      <Progress.Root value={null} max={8} formatValue={formatValue} aria-label="Files">
        <Progress.Value data-testid="value" />
      </Progress.Root>,
    );
    const valueText = screen.getByRole('progressbar', { name: 'Files' }).getAttribute('aria-valuetext');
    expect(formatValue).not.toHaveBeenCalled();
    expect(screen.getByTestId('value').textContent).toBe('');
    expect(valueText).toBeTruthy();
    expect(valueText).not.toMatch(/null/);
  });

  // Invariant: every part adds a consumer's className after its own, never instead of it. Breaks if
  // one part forwards className to Base UI as is; no story passes one.
  it('keeps each part own class when given a className', () => {
    render(
      <Progress.Root value={50} className="x-root">
        <Progress.Label className="x-label">Exporting</Progress.Label>
        <Progress.Value className="x-value" data-testid="value" />
        <Progress.Track className="x-track" data-testid="track">
          <Progress.Indicator className="x-indicator" data-testid="indicator" />
        </Progress.Track>
      </Progress.Root>,
    );
    const parts = {
      root: screen.getByRole('progressbar'),
      label: screen.getByText('Exporting'),
      value: screen.getByTestId('value'),
      track: screen.getByTestId('track'),
      indicator: screen.getByTestId('indicator'),
    };
    for (const [part, element] of Object.entries(parts)) {
      expect(element.className, part).toBe(`${styles[part]} x-${part}`);
    }
  });
});
