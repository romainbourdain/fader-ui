import { Alert } from 'fader-ui';

export default function AlertUsage() {
  return (
    <Alert.Root tone="warning">
      <Alert.Title>Input 2 is clipping</Alert.Title>
      <Alert.Description>Lower the gain on channel 2 before the next take.</Alert.Description>
    </Alert.Root>
  );
}
