import { Separator } from 'fader-ui';

export default function SeparatorHorizontal() {
  return (
    <div style={{ display: 'grid', gap: '0.75rem', inlineSize: '20rem', maxInlineSize: '100%' }}>
      <div>
        <p style={{ margin: 0 }}>Bass take 3</p>
        <p style={{ margin: 0, color: 'var(--fader-color-text-muted)', fontSize: 'var(--fader-font-size-caption)' }}>Recorded 12 minutes ago</p>
      </div>
      <Separator />
      <p style={{ margin: 0 }}>Drums, room mic</p>
    </div>
  );
}
