import { Button, Spinner } from 'fader-ui';
import { useState } from 'react';

export default function SpinnerInButton() {
  const [busy, setBusy] = useState(false);

  const publish = () => {
    setBusy(true);
    window.setTimeout(() => setBusy(false), 2000);
  };

  // While busy, the spinner's label names the button and is announced once; the visible word is
  // hidden from screen readers so it is not read twice. The button keeps focus while disabled.
  return (
    <Button variant="primary" onClick={publish} disabled={busy} focusableWhenDisabled aria-busy={busy}>
      {busy ? (
        <>
          <Spinner label="Publishing" />
          <span aria-hidden="true">Publishing</span>
        </>
      ) : (
        'Publish'
      )}
    </Button>
  );
}
