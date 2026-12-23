import { Alert, Button } from 'fader-ui';
import { useState } from 'react';

export default function AlertWithActions() {
  const [attempts, setAttempts] = useState(1);
  // Kept mounted, with `role="status"`, so a screen reader reads the new text when it changes.
  return (
    <Alert.Root tone="danger" role="status" style={{ inlineSize: '28rem', maxInlineSize: '100%' }}>
      <Alert.Title>Export failed</Alert.Title>
      <Alert.Description>
        The session folder could not be written ({attempts} {attempts === 1 ? 'attempt' : 'attempts'}). Choose another folder or try again.
      </Alert.Description>
      <Alert.Actions>
        <Button size="sm" variant="primary" onClick={() => setAttempts((n) => n + 1)}>
          Try again
        </Button>
        <Button size="sm">Choose folder</Button>
      </Alert.Actions>
    </Alert.Root>
  );
}
