import { Button, Dialog } from 'fader-ui';

export default function DialogUsage() {
  return (
    <Dialog.Root onOpenChange={(open) => console.log(open)}>
      <Dialog.Trigger render={<Button />}>Bounce</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Bounce the mix</Dialog.Title>
          <Dialog.Description>Renders every unmuted track to one stereo file.</Dialog.Description>
          <Dialog.Actions>
            <Dialog.Close render={<Button />}>Cancel</Dialog.Close>
            <Dialog.Close render={<Button variant="primary" />}>Bounce</Dialog.Close>
          </Dialog.Actions>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
