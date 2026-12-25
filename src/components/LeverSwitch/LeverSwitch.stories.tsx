import { Field } from '@base-ui/react/field';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Card, type CardTone } from '../Card';
import { Label } from '../Label';
import { LeverSwitch } from './LeverSwitch';

const row = { display: 'flex', gap: '1.625rem', alignItems: 'flex-start', flexWrap: 'wrap' } as const;
// Panel placement (lever-switch spec, *Placement*): the label below the lever, caption size.
const item = {
  display: 'inline-flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: 'var(--fader-font-size-caption)',
} as const;
const caption = { margin: 0, color: 'var(--fader-color-text-muted)', fontSize: 'var(--fader-font-size-caption)' } as const;
// One module per Card tone: a Record, so a new tone fails the typecheck until it is shown here.
const moduleTitles: Record<CardTone, string> = {
  cream: 'Cream',
  ink: 'Ink',
  teal: 'Teal',
  coral: 'Coral',
  orange: 'Orange',
  lilac: 'Lilac',
};
const glass = {
  display: 'flex',
  gap: '1.625rem',
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

/** A lever with its label below it, wrapped in a `Label` that names it. */
function Example({ label, ...props }: ComponentProps<typeof LeverSwitch> & { label: string }) {
  return (
    <Label style={item}>
      <LeverSwitch {...props} />
      {label}
    </Label>
  );
}

/** A lever on a module panel: a plain label, so it takes the panel's text role. */
function PanelLever({ label, ...props }: ComponentProps<typeof LeverSwitch> & { label: string }) {
  return (
    <label style={item}>
      <LeverSwitch {...props} />
      {label}
    </label>
  );
}

const meta = {
  title: 'Hardware/LeverSwitch',
  component: LeverSwitch,
  render: (args) => <Example label="Power" {...args} />,
} satisfies Meta<typeof LeverSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Off: the lever points down. */
export const Default: Story = {};

/** On: the lever points up. */
export const Checked: Story = { args: { defaultChecked: true } };

/** The optional legends: the one the lever points to takes the text role, the other the muted role. */
export const WithLegends: Story = {
  render: () => (
    <div style={row}>
      <Example label="Phantom" checkedLegend="On" uncheckedLegend="Off" />
      <Example label="Phantom" checkedLegend="On" uncheckedLegend="Off" defaultChecked />
      <Example label="Output" checkedLegend="Arm" uncheckedLegend="Safe" />
    </div>
  ),
};

/** The optional light on the inline-end side of the collar: unlit when off, lit when on. */
export const WithLight: Story = {
  render: () => (
    <div style={row}>
      <Example label="Bypass" light />
      <Example label="Bypass" light defaultChecked />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={row}>
      <Example label="Off" disabled />
      <Example label="On" disabled defaultChecked light checkedLegend="On" uncheckedLegend="Off" />
    </div>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <div style={row}>
      <Example label="Off" readOnly />
      <Example label="On" readOnly defaultChecked />
    </div>
  ),
};

/** In an invalid field: the collar gains a danger edge, and the field shows its message. */
export const Invalid: Story = {
  render: () => (
    <Field.Root invalid style={{ display: 'grid', gap: '0.5rem', justifyItems: 'start' }}>
      <Field.Label render={<Label />} style={item}>
        <LeverSwitch />
        Arm recording
      </Field.Label>
      <Field.Error match style={{ ...caption, color: 'var(--fader-color-text-danger)' }}>
        Arm recording to start the take.
      </Field.Error>
    </Field.Root>
  ),
};

/** In a Base UI field: the field's label names the switch and its description describes it. */
export const InField: Story = {
  render: () => (
    <Field.Root style={{ display: 'grid', gap: '0.5rem', justifyItems: 'start' }}>
      <Field.Label render={<Label />} style={item}>
        <LeverSwitch defaultChecked checkedLegend="On" uncheckedLegend="Off" />
        Phantom power
      </Field.Label>
      <Field.Description style={caption}>Sends 48 V to the microphone input.</Field.Description>
    </Field.Root>
  ),
};

/**
 * On every module material: the neutrals (cream, ink) and the four accents (teal, coral, orange,
 * lilac). The dark collar and the lever's dark outline stand out on cream and on every accent; the
 * pale nut and lever stand out on ink. The legends and labels take the panel's text roles.
 */
export const OnModules: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
      {(Object.keys(moduleTitles) as CardTone[]).map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone}>
          <Card.Header>
            <Card.Title>{moduleTitles[tone]}</Card.Title>
          </Card.Header>
          <Card.Body style={row}>
            <PanelLever label="Power" checkedLegend="On" uncheckedLegend="Off" defaultChecked light />
            <PanelLever label="Bypass" checkedLegend="On" uncheckedLegend="Off" />
          </Card.Body>
        </Card.Root>
      ))}
    </div>
  ),
};

/**
 * A lever in an invalid field. On a module it has a plain label, so it takes the panel's text role;
 * on glass it has a `Label`, which uses the chrome text roles.
 */
function InvalidLever({ label, onGlass = false }: { label: string; onGlass?: boolean }) {
  return (
    <Field.Root invalid>
      <Field.Label render={onGlass ? <Label /> : undefined} style={item}>
        <LeverSwitch checkedLegend="On" uncheckedLegend="Off" />
        {label}
      </Field.Label>
    </Field.Root>
  );
}

/**
 * The collar's two-tone danger edge on every module material and on glass (the canvas is in the
 * `Invalid` story, with the field's message). The pale line is inside and the deep red outside, so one
 * of the two stands out from every surface: the deep red on cream, the accents and the light canvas
 * and glass, the pale line on ink and the dark canvas and glass. This story shows the edge only: the
 * field's danger icon and message belong to `Field`.
 */
export const InvalidOnSurfaces: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {(Object.keys(moduleTitles) as CardTone[]).map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone}>
          <Card.Header>
            <Card.Title>{moduleTitles[tone]}</Card.Title>
          </Card.Header>
          <Card.Body style={row}>
            <InvalidLever label="Arm" />
          </Card.Body>
        </Card.Root>
      ))}
      <div style={glass}>
        <InvalidLever label="Arm" onGlass />
      </div>
    </div>
  ),
};

/** Directly on a glass surface: the collar is opaque, and the legends use the chrome text roles. */
export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <Example label="Power" checkedLegend="On" uncheckedLegend="Off" defaultChecked light />
      <Example label="Bypass" checkedLegend="On" uncheckedLegend="Off" />
    </div>
  ),
};

/** Right to left: up is still on, and the light moves to the left, the inline end. */
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl" style={row}>
      <Example label="Off" light />
      <Example label="On" light defaultChecked />
    </div>
  ),
};

// Keyboard focus: the two-tone ring round the whole root, legends and light included.
export const Focused: Story = {
  render: () => <Example label="Power" checkedLegend="On" uncheckedLegend="Off" light defaultChecked />,
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[role="switch"]')?.focus();
  },
};
