import { Button, Toast } from 'fader-ui';

// Created once, at module level: code outside React (a store, a fetch wrapper) can add toasts with it.
const toastManager = Toast.createManager();

export function reportSyncError() {
  toastManager.add({ type: 'danger', title: 'Sync failed', description: 'Your changes are kept on this computer.', timeout: 0 });
}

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

export default function ToastOutsideReact() {
  return (
    <Toast.Provider toastManager={toastManager}>
      <Button onClick={reportSyncError}>Fail a sync</Button>
      <Toast.Portal>
        <Toast.Viewport>
          <Toasts />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
