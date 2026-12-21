import { Button, Spinner } from 'fader-ui';
import { useState } from 'react';

export default function SpinnerInButton() {
  const [busy, setBusy] = useState(false);

  const publish = () => {
    setBusy(true);
    window.setTimeout(() => setBusy(false), 2000);
  };

  return (
    <Button variant="primary" onClick={publish} disabled={busy} aria-busy={busy}>
      {busy ? <Spinner label="Publishing" /> : null}
      {busy ? 'Publishing' : 'Publish'}
    </Button>
  );
}
