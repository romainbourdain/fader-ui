import { Alert } from 'fader-ui';

export default function AlertTones() {
  return (
    <div style={{ display: 'grid', gap: '0.75rem', inlineSize: '28rem', maxInlineSize: '100%' }}>
      <Alert.Root>
        <Alert.Title>Note: the metronome follows the session tempo</Alert.Title>
        <Alert.Description>Change it in the transport bar.</Alert.Description>
      </Alert.Root>
      <Alert.Root tone="success">
        <Alert.Title>Bounce finished</Alert.Title>
        <Alert.Description>Mix 3 is saved to the session folder.</Alert.Description>
      </Alert.Root>
      <Alert.Root tone="warning">
        <Alert.Title>Input 2 is clipping</Alert.Title>
        <Alert.Description>Lower the gain on channel 2 before the next take.</Alert.Description>
      </Alert.Root>
      <Alert.Root tone="danger">
        <Alert.Title>Recording stopped: the disk is full</Alert.Title>
        <Alert.Description>The last 12 seconds were not saved.</Alert.Description>
      </Alert.Root>
    </div>
  );
}
