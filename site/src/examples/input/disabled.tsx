import { Input } from 'fader-ui';

export default function InputDisabled() {
  return (
    <div style={{ display: 'grid', gap: '0.5rem', inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Input aria-label="Disabled track name" defaultValue="Bass take 3" disabled />
      <Input aria-label="Read-only track name" defaultValue="Bass take 3" readOnly />
    </div>
  );
}
