import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Keycap } from '../Keycap';
import { Led } from '../Led';
import { ChannelStrip } from './ChannelStrip';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('ChannelStrip', () => {
  // Invariant: a strip is a group named by its Name, whether the Name takes the generated id or the
  // consumer's own, so eight "Mute" keys are told apart by their channel. Breaks if aria-labelledby is
  // dropped, points at the default id when the Name has its own, or Card's title link takes over; axe
  // does not flag a group without a name, and no story checks which name it has.
  it('is a group named by its Name', () => {
    render(
      <>
        <ChannelStrip.Root>
          <ChannelStrip.Keys>
            <Keycap>Mute</Keycap>
          </ChannelStrip.Keys>
          <ChannelStrip.Name>Vocals</ChannelStrip.Name>
        </ChannelStrip.Root>
        <ChannelStrip.Root>
          <ChannelStrip.Name id="bass-name">Bass</ChannelStrip.Name>
        </ChannelStrip.Root>
      </>,
    );
    const vocals = screen.getByRole('group', { name: 'Vocals' });
    expect(vocals.contains(screen.getByRole('button', { name: 'Mute' }))).toBe(true);
    expect(screen.getByRole('group', { name: 'Bass' }).getAttribute('aria-labelledby')).toBe('bass-name');
  });

  // Invariant: a consumer's own aria-label or aria-labelledby on the Root names the strip instead of the
  // Name. Breaks if the strip always points aria-labelledby at its Name (which wins over aria-label in
  // the name computation); no story names a strip itself, and axe accepts either name.
  it("lets the consumer's own name take precedence", () => {
    render(
      <>
        <ChannelStrip.Root aria-label="Channel 1, vocals">
          <ChannelStrip.Name>Vocals</ChannelStrip.Name>
        </ChannelStrip.Root>
        <span id="own">Bass bus</span>
        <ChannelStrip.Root aria-labelledby="own">
          <ChannelStrip.Name>Bass</ChannelStrip.Name>
        </ChannelStrip.Root>
      </>,
    );
    expect(screen.getByRole('group', { name: 'Channel 1, vocals' })).toBeTruthy();
    expect(screen.getByRole('group', { name: 'Bass bus' })).toBeTruthy();
  });

  // Invariant: the server HTML already names the strip by its Name, before any effect runs. Breaks if
  // the id is only linked by layout effects (they do not run on the server); stories only see the
  // hydrated page.
  it('links the name in the server render', () => {
    const container = document.createElement('div');
    container.innerHTML = renderToString(
      <ChannelStrip.Root>
        <ChannelStrip.Name>Vocals</ChannelStrip.Name>
      </ChannelStrip.Root>,
    );
    const group = container.querySelector('[role="group"]');
    expect(group?.getAttribute('aria-labelledby')).toBeTruthy();
    expect(container.querySelector(`[id="${group?.getAttribute('aria-labelledby') ?? ''}"]`)?.textContent).toBe('Vocals');
  });

  // Invariant: a strip without a Name warns in development and keeps no reference to a missing id.
  // Breaks if the check or the clean-up is dropped; axe ignores a reference to an absent id.
  it('warns when a strip has no Name', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(<ChannelStrip.Root data-testid="strip" />);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('ChannelStrip.Name'));
    expect(screen.getByTestId('strip').hasAttribute('aria-labelledby')).toBe(false);
  });

  // Invariant: a light item is read once, by its Led's label ("Clip: on"), never followed by its visible
  // caption; an unnamed light warns, since the hidden caption would leave nothing to read. Breaks if the
  // caption loses aria-hidden (read twice) or the warning is dropped; axe accepts both.
  it('reads a light once, by its label, and warns when the light is unnamed', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    render(
      <ChannelStrip.Root>
        <ChannelStrip.Lights>
          <ChannelStrip.Light caption="Clip" data-testid="named">
            <Led lit label="Clip: on" />
          </ChannelStrip.Light>
        </ChannelStrip.Lights>
        <ChannelStrip.Name>Vocals</ChannelStrip.Name>
      </ChannelStrip.Root>,
    );
    expect(screen.getByRole('img', { name: 'Clip: on' })).toBeTruthy();
    expect(screen.getByText('Clip').closest('[aria-hidden="true"]')).not.toBeNull();
    expect(warn).not.toHaveBeenCalled();

    render(
      <ChannelStrip.Light caption="Signal">
        <Led lit />
      </ChannelStrip.Light>,
    );
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('needs a name'));
  });
});
