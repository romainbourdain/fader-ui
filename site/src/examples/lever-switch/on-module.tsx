import { Card, LeverSwitch } from 'fader-ui';

const item = { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', fontSize: 'var(--fader-font-size-caption)' } as const;

export default function LeverSwitchOnModule() {
  return (
    <Card.Root variant="module" tone="ink">
      <Card.Header>
        <Card.Title>Preamp</Card.Title>
      </Card.Header>
      <Card.Body style={{ display: 'flex', gap: '1.625rem' }}>
        {/* A plain label takes the module's text role; the legends do too. */}
        <label style={item}>
          <LeverSwitch checkedLegend="On" uncheckedLegend="Off" defaultChecked light />
          Phantom
        </label>
        <label style={item}>
          <LeverSwitch checkedLegend="On" uncheckedLegend="Off" />
          Pad
        </label>
      </Card.Body>
    </Card.Root>
  );
}
