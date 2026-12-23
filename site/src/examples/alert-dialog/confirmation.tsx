import { AlertDialog, Button } from 'fader-ui';

export default function AlertDialogConfirmation() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger render={<Button />}>Open project</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        <AlertDialog.Popup>
          <AlertDialog.Title>Switch the sample rate?</AlertDialog.Title>
          <AlertDialog.Description>
            The audio interface runs at 44.1 kHz and this project at 48 kHz. Switching the interface stops playback for a moment.
          </AlertDialog.Description>
          <AlertDialog.Actions>
            <AlertDialog.Close render={<Button />}>Keep 44.1 kHz</AlertDialog.Close>
            <AlertDialog.Close render={<Button variant="primary" />}>Switch to 48 kHz</AlertDialog.Close>
          </AlertDialog.Actions>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
