import { AlertDialog, Button } from 'fader-ui';

export default function AlertDialogDefault() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger render={<Button variant="destructive" />}>Delete track</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        <AlertDialog.Popup>
          <AlertDialog.Title>Delete “Bass take 3”?</AlertDialog.Title>
          <AlertDialog.Description>The track and its four takes are removed from the project. This cannot be undone.</AlertDialog.Description>
          <AlertDialog.Actions>
            <AlertDialog.Close render={<Button />}>Cancel</AlertDialog.Close>
            <AlertDialog.Close render={<Button variant="destructive" />}>Delete track</AlertDialog.Close>
          </AlertDialog.Actions>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
