import { Button, Spinner } from 'fader-ui';
import { useState } from 'react';

export default function SpinnerInButton() {
  const [busy, setBusy] = useState(false);

  const publish = () => {
    setBusy(true);
    window.setTimeout(() => setBusy(false), 2000);
  };

  // While busy, the spinner's label names the button; the visible word is hidden from screen readers
  // so the name is not doubled. The button keeps focus while disabled.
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
