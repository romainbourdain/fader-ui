import { Alert } from 'fader-ui';

export default function AlertTitleOnly() {
  return (
    <Alert.Root tone="success" style={{ inlineSize: '28rem', maxInlineSize: '100%' }}>
      <Alert.Title>All tracks are in sync</Alert.Title>
    </Alert.Root>
  );
}
