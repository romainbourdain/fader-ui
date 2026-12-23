import { Alert } from 'fader-ui';

const Metronome = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 3h6l4 18H5z" />
    <path d="M12 16l5-9" />
  </svg>
);

export default function AlertCustomIcon() {
  return (
    <Alert.Root icon={<Metronome />} style={{ inlineSize: '28rem', maxInlineSize: '100%' }}>
      <Alert.Title>The click is off for this take</Alert.Title>
      <Alert.Description>Turn it back on in the transport bar.</Alert.Description>
    </Alert.Root>
  );
}
