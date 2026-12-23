import { Button, Dialog } from 'fader-ui';
import { useState } from 'react';

export default function DialogControlled() {
  const [open, setOpen] = useState(false);
  const bounce = () => {
    // Do the work, then close the dialog yourself.
    setOpen(false);
  };
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger render={<Button />}>Bounce</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Bounce the mix</Dialog.Title>
          <Dialog.Description>Renders every unmuted track to one stereo file.</Dialog.Description>
          <Dialog.Actions>
            <Dialog.Close render={<Button />}>Cancel</Dialog.Close>
            <Button variant="primary" onClick={bounce}>
              Bounce
            </Button>
          </Dialog.Actions>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
