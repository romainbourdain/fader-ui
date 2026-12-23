import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AlertDialog } from './AlertDialog';

describe('AlertDialog', () => {
  // Invariant: the parts borrowed from Dialog become an alert dialog under AlertDialog.Root: the
  // popup is announced as `alertdialog` (and, from the same root, a click outside does not close it).
  // Breaks if Root is built on Base UI's Dialog instead of its AlertDialog (an easy slip, as every
  // other part comes from Dialog): the popup becomes a plain `dialog` that a click on the scrim
  // dismisses. (Base UI's AlertDialog.Trigger is its Dialog.Trigger under another type, so only Root
  // decides this.) No story catches it: both roles pass axe and look the same.
  it('announces the popup as an alert dialog', async () => {
    render(
      <AlertDialog.Root defaultOpen>
        <AlertDialog.Trigger>Delete</AlertDialog.Trigger>
        <AlertDialog.Portal>
          <AlertDialog.Backdrop />
          <AlertDialog.Popup>
            <AlertDialog.Title>Delete the track?</AlertDialog.Title>
            <AlertDialog.Actions>
              <AlertDialog.Close>Cancel</AlertDialog.Close>
            </AlertDialog.Actions>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>,
    );
    expect(await screen.findByRole('alertdialog', { name: 'Delete the track?' })).toBeTruthy();
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
