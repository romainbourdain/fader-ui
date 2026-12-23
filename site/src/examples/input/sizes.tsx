import { Input } from 'fader-ui';

export default function InputSizes() {
  return (
    <div style={{ display: 'grid', gap: '0.5rem', inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Input size="sm" aria-label="Small" placeholder="Small" />
      <Input size="md" aria-label="Medium" placeholder="Medium" />
      <Input size="lg" aria-label="Large" placeholder="Large" />
    </div>
  );
}
