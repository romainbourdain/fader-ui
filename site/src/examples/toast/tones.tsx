import { Button, Toast } from 'fader-ui';

function Toasts() {
  const { toasts } = Toast.useManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Title />
      <Toast.Description />
      <Toast.Close />
    </Toast.Root>
  ));
}

function Buttons() {
  const { add } = Toast.useManager();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
      <Button onClick={() => add({ title: 'Note: the metronome follows the session tempo' })}>Note</Button>
      <Button onClick={() => add({ type: 'success', title: 'Bounce finished', description: 'Mix 3 is saved.' })}>Success</Button>
      <Button onClick={() => add({ type: 'warning', title: 'Input 2 is clipping', description: 'Lower the gain on channel 2.' })}>Warning</Button>
      <Button onClick={() => add({ type: 'danger', title: 'Recording stopped: the disk is full', description: 'The last 12 seconds were not saved.' })}>
        Danger
      </Button>
    </div>
  );
}

export default function ToastTones() {
  return (
    <Toast.Provider>
      <Buttons />
      <Toast.Portal>
        <Toast.Viewport>
          <Toasts />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
