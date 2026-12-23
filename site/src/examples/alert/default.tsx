import { Alert } from 'fader-ui';

export default function AlertDefault() {
  return (
    <Alert.Root style={{ inlineSize: '28rem', maxInlineSize: '100%' }}>
      <Alert.Title>Projects now save every minute</Alert.Title>
      <Alert.Description>You can still save by hand at any time. Older versions are kept for a week.</Alert.Description>
    </Alert.Root>
  );
}
