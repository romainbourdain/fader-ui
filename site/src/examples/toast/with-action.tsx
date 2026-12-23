import { Button, Toast } from 'fader-ui';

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

function DeleteTake() {
  const { add, close } = Toast.useManager();
  return (
    <Button
      variant="destructive"
      onClick={() => {
        const id = add({
          title: 'Take 3 deleted',
          description: 'It stays in the bin until you close the session.',
          timeout: 8000,
          actionProps: { children: 'Undo', onClick: () => close(id) },
        });
      }}
    >
      Delete take
    </Button>
  );
}

export default function ToastWithAction() {
  return (
    <Toast.Provider>
      <DeleteTake />
      <Toast.Portal>
        <Toast.Viewport>
          <Toasts />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
