import { Button, Toast } from 'fader-ui';

// One list for the whole app: a Toast.Root per toast the manager holds.
function Toasts() {
  const { toasts } = Toast.useManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Title />
      <Toast.Description />
      <Toast.Action />
      <Toast.Close />
    </Toast.Root>
  ));
}

function SaveButton() {
  const { add } = Toast.useManager();
  return <Button onClick={() => add({ type: 'success', title: 'Project saved' })}>Save</Button>;
}

export default function ToastUsage() {
  return (
    <Toast.Provider>
      <SaveButton />
      <Toast.Portal>
        <Toast.Viewport>
          <Toasts />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
