import { Button, Dialog } from 'fader-ui';

export default function DialogDefault() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button />}>Bounce</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Bounce the mix</Dialog.Title>
          <Dialog.Description>Renders every unmuted track to one stereo file.</Dialog.Description>
          <p style={{ margin: 0 }}>The project is 4 minutes 12 seconds long. Rendering takes about a minute.</p>
          <Dialog.Actions>
            <Dialog.Close render={<Button />}>Cancel</Dialog.Close>
            <Dialog.Close render={<Button variant="primary" />}>Bounce</Dialog.Close>
          </Dialog.Actions>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
