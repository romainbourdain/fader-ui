import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps, CSSProperties } from 'react';
import { Card, type CardTone } from '../Card';
import { Led } from '../Led';
import { Knob, type KnobFinish } from './Knob';

const row = { display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' } as const;
const glass = {
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;
/*
 * Stand-ins for Card's module panels (not built yet): a material face with its rim, providing its
 * text roles to what it contains, as the card spec asks (`color` and the inherited muted role).
 */
const panel = (material: string) =>
  ({
    padding: '1rem',
    borderRadius: 'var(--fader-radius-panel)',
    borderTop: `var(--fader-border-width-hairline) solid var(--fader-color-${material}-rim)`,
    background: `linear-gradient(180deg, var(--fader-color-${material}-face-top), var(--fader-color-${material}-face))`,
    color: `var(--fader-color-${material}-text)`,
    '--fader-color-text-muted-current': `var(--fader-color-${material}-text-muted)`,
  }) as CSSProperties;

/* A module some 18x the body text wide: its body is about 16.5x, and a large dial 9.8x, three fifths of it. */
const moduleSize = { inlineSize: '18rem' } as const;
const centred = { display: 'grid', justifyItems: 'center' } as const;

type RootProps = ComponentProps<typeof Knob.Root>;

/** The usual composition: the dial, with its label and readout below. */
function Example({ label, ...props }: RootProps & { label: string }) {
  return (
    <Knob.Root {...props}>
      <Knob.Dial />
      <Knob.Label>{label}</Knob.Label>
      <Knob.Value />
    </Knob.Root>
  );
}

/** A pointer pressed on the dial, as a drag starts: the knob is grabbed and its value has not changed. */
function press(canvasElement: HTMLElement) {
  const dial = canvasElement.querySelector('input')?.parentElement;
  const { left = 0, top = 0 } = dial?.getBoundingClientRect() ?? {};
  dial?.dispatchEvent(
    new PointerEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, pointerId: 1, isPrimary: true, clientX: left + 40, clientY: top + 40 }),
  );
}

/**
 * A module sized to its knob (visual-language *Scale and fill*): the large dial, with its scale, spans
 * about three fifths of the module's body, and what is left is a title, a status light and the legend.
 */
function KnobModule({ title, tone, finish, value, lit = false }: { title: string; tone: CardTone; finish: KnobFinish; value: number; lit?: boolean }) {
  return (
    <Card.Root variant="module" tone={tone} style={moduleSize}>
      <Card.Header>
        <Card.Title>{title}</Card.Title>
        <Card.Aside>
          <Led lit={lit} label={`${title}: ${lit ? 'on' : 'off'}`} />
        </Card.Aside>
      </Card.Header>
      <Card.Body style={centred}>
        <Knob.Root size="lg" finish={finish} defaultValue={value} formatValue={(v) => `${v} %`}>
          <Knob.Dial />
          <Knob.Label>Amount</Knob.Label>
          <Knob.Value />
        </Knob.Root>
      </Card.Body>
    </Card.Root>
  );
}

const meta = {
  title: 'Hardware/Knob',
  component: Knob.Root,
} satisfies Meta<typeof Knob.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <Example label="Volume" defaultValue={60} />,
};

/** `formatValue` gives the readout and the screen-reader value the same text. */
export const FormattedValue: Story = {
  render: () => <Example label="Gain" min={-60} max={6} defaultValue={-12} formatValue={(v) => `${v} dB`} />,
};

/** The small size has major ticks only. */
export const Small: Story = {
  render: () => (
    <div style={row}>
      <Example label="Tone" size="sm" defaultValue={30} />
      <Example label="Speed" size="sm" defaultValue={75} />
    </div>
  ),
};

/** At the ends the pointer stops on the first and last tick, either side of the bottom gap. */
export const Ends: Story = {
  render: () => (
    <div style={row}>
      <Example label="Minimum" defaultValue={0} />
      <Example label="Maximum" defaultValue={100} />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => <Example label="Volume" defaultValue={60} disabled />,
};

// Keyboard focus on the range input: the two-tone ring round the whole dial.
export const Focused: Story = {
  render: () => <Example label="Volume" defaultValue={60} />,
  play: ({ canvasElement }) => {
    canvasElement.querySelector('input')?.focus();
  },
};

// A pointer pressed on the dial: the cap settles a third of its wall, and pointer focus shows no ring.
export const Dragging: Story = {
  render: () => <Example label="Volume" defaultValue={60} />,
  play: ({ canvasElement }) => press(canvasElement),
};

/**
 * Without a visible label, `aria-label` names the dial. The scale takes the text roles of the
 * surface it is printed on; the collar, cap and pointer never change.
 */
export const OnSurfaces: Story = {
  render: () => (
    <div style={row}>
      <Example label="Canvas" defaultValue={20} size="sm" />
      <div style={glass}>
        <Example label="Glass" defaultValue={40} size="sm" />
      </div>
      {['cream', 'orange', 'lilac', 'ink'].map((material, i) => (
        <div key={material} style={panel(material)}>
          <Knob.Root defaultValue={20 + i * 20} size="sm">
            <Knob.Dial aria-label={`Level on ${material}`} />
          </Knob.Root>
        </div>
      ))}
    </div>
  ),
};

/**
 * Right to left: the keys follow Base UI's direction, the drawing never mirrors (minimum at the lower
 * left), whatever the size and the finish. The knobs themselves follow the row, from the right.
 */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" style={row}>
        <Example label="Level" defaultValue={25} />
        <Example label="Depth" size="lg" finish="dark" defaultValue={25} />
      </div>
    </DirectionProvider>
  ),
};

/** The large size: a cap about 7x the body text across, with the major and minor ticks of the medium one. */
export const Large: Story = {
  render: () => <Example label="Volume" size="lg" defaultValue={60} />,
};

// Keyboard focus on the large dial: the ring grows with it and stays outside the ticks and the end marks.
export const LargeFocused: Story = {
  render: () => <Example label="Volume" size="lg" defaultValue={60} />,
  play: ({ canvasElement }) => {
    canvasElement.querySelector('input')?.focus();
  },
};

/**
 * The dark finish, at the three sizes: a near-black, nearly matte metal with a pale pointer. Its collar
 * carries the pale edge line of wells, which is what holds it on a dark surface.
 */
export const DarkFinish: Story = {
  render: () => (
    <div style={row}>
      <Example label="Tone" size="sm" finish="dark" defaultValue={30} />
      <Example label="Speed" finish="dark" defaultValue={75} />
      <Example label="Volume" size="lg" finish="dark" defaultValue={60} />
    </div>
  ),
};

/**
 * The dark finish on every surface. On pale ones (the canvas of the light theme, cream, the accents)
 * the dark collar and cap stand out by themselves; on dark ones (ink, the dark canvas and glass) the
 * collar's edge line does. The scale takes the text roles of the surface, as with aluminium.
 */
export const DarkFinishOnSurfaces: Story = {
  render: () => (
    <div style={row}>
      <Example label="Canvas" finish="dark" defaultValue={20} />
      <div style={glass}>
        <Example label="Glass" finish="dark" defaultValue={40} />
      </div>
      {['cream', 'orange', 'lilac', 'ink'].map((material, i) => (
        <div key={material} style={panel(material)}>
          <Knob.Root finish="dark" defaultValue={20 + i * 20}>
            <Knob.Dial aria-label={`Level on ${material}`} />
          </Knob.Root>
        </div>
      ))}
    </div>
  ),
};

export const DarkFinishDisabled: Story = {
  render: () => <Example label="Volume" finish="dark" defaultValue={60} disabled />,
};

// Keyboard focus: the same two-tone ring round the whole dial, outside the edge line and the ticks.
export const DarkFinishFocused: Story = {
  render: () => <Example label="Volume" finish="dark" defaultValue={60} />,
  play: ({ canvasElement }) => {
    canvasElement.querySelector('input')?.focus();
  },
};

// A pointer pressed on the dial: the dark cap settles a third of its wall, like the aluminium one.
export const DarkFinishDragging: Story = {
  render: () => <Example label="Volume" finish="dark" defaultValue={60} />,
  play: ({ canvasElement }) => press(canvasElement),
};

/**
 * A module sized to its knob (visual-language *Scale and fill*): the large dial, with its scale, spans
 * about three fifths of the module's body. The dark finish anchors a pale or an accent panel; aluminium
 * does the same on ink.
 */
export const FillsItsModule: Story = {
  render: () => (
    <div style={row}>
      <KnobModule title="Drive" tone="orange" finish="dark" value={70} lit />
      <KnobModule title="Level" tone="cream" finish="dark" value={45} />
      <KnobModule title="Send" tone="ink" finish="aluminium" value={30} />
    </div>
  ),
};
