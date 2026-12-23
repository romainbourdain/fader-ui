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

function Bounce() {
  const { add } = Toast.useManager();
  return (
    <Button onClick={() => add({ type: 'success', title: 'Bounce finished', description: 'Mix 3 is saved to the session folder.' })}>
      Bounce mix
    </Button>
  );
}

export default function ToastDefault() {
  return (
    <Toast.Provider>
      <Bounce />
      <Toast.Portal>
        <Toast.Viewport>
          <Toasts />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
