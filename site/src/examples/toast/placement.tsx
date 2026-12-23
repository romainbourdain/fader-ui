import { Button, Toast } from 'fader-ui';

function Toasts() {
  const { toasts } = Toast.useManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Title />
      <Toast.Close />
    </Toast.Root>
  ));
}

function Connect() {
  const { add } = Toast.useManager();
  return <Button onClick={() => add({ type: 'success', title: 'Controller connected' })}>Connect controller</Button>;
}

export default function ToastPlacement() {
  return (
    <Toast.Provider>
      <Connect />
      <Toast.Portal>
        <Toast.Viewport placement="top-center">
          <Toasts />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
