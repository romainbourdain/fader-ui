import { Field } from '@base-ui/react/field';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Badge } from '../Badge';
import { Card } from '../Card';
import { Label } from '../Label';
import { Led } from '../Led';
import { Switch } from './Switch';

const row = { display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' } as const;
// Inline placement: the switch first, its label right after it, half a track height apart.
const item = { display: 'inline-flex', gap: '0.75rem', alignItems: 'center' } as const;
const caption = { margin: 0, color: 'var(--fader-color-text-muted)', fontSize: 'var(--fader-font-size-caption)' } as const;
const glass = {
  display: 'grid',
  gap: '1rem',
  inlineSize: '22rem',
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;
/* Stand-ins for Card's module panels (not built yet): a material face with its rim. */
const panel = (material: string) =>
  ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    borderRadius: 'var(--fader-radius-panel)',
    borderTop: `var(--fader-border-width-hairline) solid var(--fader-color-${material}-rim)`,
    background: `linear-gradient(180deg, var(--fader-color-${material}-face-top), var(--fader-color-${material}-face))`,
    color: `var(--fader-color-${material}-text)`,
    fontFamily: 'var(--fader-font-family-sans)',
    fontWeight: 'var(--fader-font-weight-title)',
  }) as const;

/** A settings row: the label (and its description) at the start, the switch at the end of the row. */
function SettingsRow({ label, description, ...props }: ComponentProps<typeof Switch> & { label: string; description?: string }) {
  return (
    <Field.Root style={{ display: 'grid', gridTemplateColumns: '1fr auto', columnGap: '1rem', alignItems: 'center' }}>
      <Field.Label render={<Label />}>{label}</Field.Label>
      <Switch {...props} />
      {description ? (
        <Field.Description style={{ ...caption, gridColumn: 1 }}>{description}</Field.Description>
      ) : null}
    </Field.Root>
  );
}

const meta = {
  title: 'Inputs/Switch',
  component: Switch,
  render: (args) => (
    <Label style={item}>
      <Switch {...args} />
      Auto-save
    </Label>
  ),
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = { args: { defaultChecked: true } };

/**
 * Each accent fill, orange by default. On a module of the same accent (here the orange and lilac
 * Card modules), the dark bezel keeps the fill apart from the panel; the panel's title names the switch.
 */
export const Tones: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      <div style={row}>
        {(['orange', 'lilac', 'teal', 'coral'] as const).map((tone) => (
          <Label key={tone} style={item}>
            <Switch tone={tone} defaultChecked />
            {tone[0]?.toUpperCase() + tone.slice(1)}
          </Label>
        ))}
      </div>
      <div style={row}>
        {(['orange', 'lilac'] as const).map((tone) => (
          <Card.Root key={tone} variant="module" tone={tone}>
            <Card.Header>
              <Card.Title id={`switch-tones-${tone}`}>Solo</Card.Title>
              <Card.Aside>
                <Switch tone={tone} defaultChecked aria-labelledby={`switch-tones-${tone}`} />
              </Card.Aside>
            </Card.Header>
          </Card.Root>
        ))}
      </div>
    </div>
  ),
};

/* A swatch of the orange face at both ends of its gradient: the lit top above, the plain face below. */
const orangeEnds = {
  flex: 'none',
  inlineSize: '4.5rem',
  blockSize: '4.5rem',
  borderRadius: 'var(--fader-radius-control)',
  background: 'linear-gradient(180deg, var(--fader-color-orange-face-top) 50%, var(--fader-color-orange-face) 50%)',
} as const;
const statusNames = { warning: 'Warning', danger: 'Danger' } as const;

/**
 * Orange is the default fill, and it sits closer to the status colours than teal did (visual-refresh
 * spec, *Accessibility*). First, each warning and danger role (the light, the text shade, the plate)
 * beside a swatch of the orange face at both ends of its gradient. Then the parts themselves: an on
 * switch beside status lights, and status lights on an orange module, at its lit end (the header)
 * and at its plain end (the footer). The contrast script measures luminance, not hue, so this sheet
 * is the record that the status colours are told apart from the orange at a glance, in both themes.
 */
export const OrangeBesideStatusColours: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '2rem', justifyItems: 'start', fontFamily: 'var(--fader-font-family-sans)', color: 'var(--fader-color-text)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, auto)', gap: '1.5rem 2.5rem', alignItems: 'center' }}>
        {(['warning', 'danger'] as const).flatMap((status) => [
          <div key={`${status}-light`} style={item}>
            <span style={orangeEnds} aria-hidden="true" />
            <span style={{ display: 'inline-flex', fontSize: '2.5rem' }}>
              <Led lit tone={status} label={`${statusNames[status]} light: on`} />
            </span>
          </div>,
          <div key={`${status}-text`} style={item}>
            <span style={orangeEnds} aria-hidden="true" />
            <span style={{ color: `var(--fader-color-text-${status})`, fontWeight: 'var(--fader-font-weight-control)' }}>{statusNames[status]} text</span>
          </div>,
          <div key={`${status}-plate`} style={item}>
            <span style={orangeEnds} aria-hidden="true" />
            <Badge tone={status}>{statusNames[status]} plate</Badge>
          </div>,
        ])}
      </div>
      <div style={row}>
        <Label style={item}>
          <Switch defaultChecked />
          Monitor
        </Label>
        <span style={item}>
          <Led lit tone="warning" label="Level: high" />
          High
        </span>
        <span style={item}>
          <Led lit tone="danger" label="Clip: on" />
          Clip
        </span>
      </div>
      <Card.Root variant="module" tone="orange" style={{ inlineSize: '16rem' }}>
        <Card.Header>
          <Card.Title id="switch-status-module">Output</Card.Title>
          <Card.Aside>
            <Led lit tone="warning" label="Level: high" />
            <Led lit tone="danger" label="Clip: on" />
          </Card.Aside>
        </Card.Header>
        <Card.Body>
          <Switch defaultChecked aria-labelledby="switch-status-module" />
        </Card.Body>
        <Card.Footer>
          <strong>OUT-1</strong>
          <span style={{ ...item, gap: '0.5rem' }}>
            <Led lit tone="warning" label="Limiter: on" />
            <Led lit tone="danger" label="Overload: on" />
          </span>
        </Card.Footer>
      </Card.Root>
    </div>
  ),
};

/** The optional light beside the track follows the switch: unlit when off, lit when on. */
export const WithLight: Story = {
  render: () => (
    <div style={row}>
      <Label style={item}>
        <Switch light />
        Monitor
      </Label>
      <Label style={item}>
        <Switch light defaultChecked />
        Monitor
      </Label>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={row}>
      <Label style={item}>
        <Switch disabled />
        Off
      </Label>
      <Label style={item}>
        <Switch disabled defaultChecked light />
        On
      </Label>
    </div>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <div style={row}>
      <Label style={item}>
        <Switch readOnly />
        Off
      </Label>
      <Label style={item}>
        <Switch readOnly defaultChecked />
        On
      </Label>
    </div>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root invalid style={{ display: 'grid', gap: '0.5rem', justifyItems: 'start' }}>
      <Field.Label render={<Label />} style={item}>
        <Switch />
        Share usage data
      </Field.Label>
      <Field.Error match style={{ ...caption, color: 'var(--fader-color-text-danger)' }}>
        Turn this on to join the beta.
      </Field.Error>
    </Field.Root>
  ),
};

/**
 * The two-tone danger edge on every material and on glass (the canvas is in the `Invalid` story, with
 * the field's message): outside the dark rim, a pale danger line and a deep red line round it, so one of
 * the two stands out from every surface: the deep red on cream, the accents and the light glass, the
 * pale line on ink and the dark glass. This story shows the edge only: the field's danger icon and
 * message belong to `Field`.
 */
export const InvalidOnSurfaces: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '0.75rem', inlineSize: '22rem' }}>
      {(['cream', 'ink', 'orange', 'lilac', 'teal', 'coral'] as const).map((material) => (
        <div key={material} style={panel(material)}>
          {material}
          <span style={{ ...item, gap: '1.5rem' }}>
            <Field.Root invalid>
              <Field.Label style={item}>
                <Switch />
                Off
              </Field.Label>
            </Field.Root>
            <Field.Root invalid>
              <Field.Label style={item}>
                <Switch defaultChecked />
                On
              </Field.Label>
            </Field.Root>
          </span>
        </div>
      ))}
      <div style={glass}>
        <Field.Root invalid>
          <Field.Label render={<Label />} style={item}>
            <Switch />
            Share usage data
          </Field.Label>
        </Field.Root>
      </div>
    </div>
  ),
};

/** Settings rows on a glass form: labels and descriptions at the start, switches at the end. */
export const SettingsOnGlass: Story = {
  render: () => (
    <div style={glass}>
      <SettingsRow label="Auto-save" description="Saves the session every minute." defaultChecked />
      <SettingsRow label="Metronome" description="Clicks on every beat while recording." />
      <SettingsRow label="Input monitor" light defaultChecked />
    </div>
  ),
};

/** On every material: the bezel's dark rim or pale edge line keeps the track apart from the panel. */
export const OnModules: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '0.75rem', inlineSize: '22rem' }}>
      {(['cream', 'orange', 'lilac', 'ink'] as const).map((material) => (
        <div key={material} style={panel(material)}>
          {material}
          <span style={{ ...item, gap: '1.5rem' }}>
            <label style={item}>
              <Switch light />
              Off
            </label>
            <label style={item}>
              <Switch light defaultChecked />
              On
            </label>
          </span>
        </div>
      ))}
    </div>
  ),
};

/** Right to left: off rests on the right, on slides to the left, and the light sits at the left end. */
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl" style={row}>
      <Label style={item}>
        <Switch light />
        Off
      </Label>
      <Label style={item}>
        <Switch light defaultChecked />
        On
      </Label>
    </div>
  ),
};

// Keyboard focus: the two-tone ring round the bezel and the light.
export const Focused: Story = {
  render: () => (
    <Label style={item}>
      <Switch light defaultChecked />
      Monitor
    </Label>
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[role="switch"]')?.focus();
  },
};
