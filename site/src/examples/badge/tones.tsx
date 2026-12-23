import { Badge } from 'fader-ui';

export default function BadgeTones() {
  return (
    <div style={{ display: 'grid', gap: '0.75rem', justifyItems: 'center' }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Badge>Draft</Badge>
        <Badge tone="teal">Vocals</Badge>
        <Badge tone="coral">Drums</Badge>
        <Badge tone="orange">Bass</Badge>
        <Badge tone="lilac">Keys</Badge>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Badge tone="success">Synced</Badge>
        <Badge tone="warning">Clipping</Badge>
        <Badge tone="danger">Offline</Badge>
      </div>
    </div>
  );
}
