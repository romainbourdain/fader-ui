import { Textarea } from 'fader-ui';

export default function TextareaDisabled() {
  return (
    <div style={{ display: 'grid', gap: '0.5rem', inlineSize: '22rem', maxInlineSize: '100%' }}>
      <Textarea aria-label="Disabled notes" defaultValue="Locked while the mix is bouncing." disabled />
      <Textarea aria-label="Read-only notes" defaultValue="Written by the session owner." readOnly />
    </div>
  );
}
