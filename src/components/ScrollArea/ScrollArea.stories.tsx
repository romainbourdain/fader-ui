import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { Card } from '../Card';
import { ScrollArea, type ScrollAreaRootProps, type ScrollAreaViewportProps } from './ScrollArea';

const takes = [
  'Kick: tighter low end, gate opened 4 ms earlier',
  'Snare: room mic up 2 dB, top mic phase flipped',
  'Hats: high shelf down, panned 20 left',
  'Toms: comped from takes 3 and 5',
  'Overheads: mid-side, side up 1.5 dB',
  'Bass DI: slow compressor, 3:1',
  'Bass amp: re-amped through the small cabinet',
  'Guitar left: double tracked, tape delay on the bridge',
  'Guitar right: capo 2, chorus muted',
  'Keys: electric piano through the spring reverb',
  'Pad: filter opens over the last chorus',
  'Lead vocal: take 7, breaths left in',
  'Harmony: three voices, tucked 6 dB under',
  'Claps: four players, no quantise',
  'Shaker: second verse only',
  'Print: master bus at −14 LUFS',
];

const list: CSSProperties = { margin: 0, padding: '0.25rem 1rem 0.25rem 0', listStyle: 'none', display: 'grid', gap: '0.5rem', lineHeight: 1.4 };

function Notes({ count = takes.length }: { count?: number }) {
  return (
    <ul style={list}>
      {takes.slice(0, count).map((take) => (
        <li key={take}>{take}</li>
      ))}
    </ul>
  );
}

// A row of channel names wider than the area, for the horizontal stories.
const channels = ['Kick', 'Snare', 'Hats', 'Toms', 'Overheads', 'Bass DI', 'Bass amp', 'Guitar L', 'Guitar R', 'Keys', 'Pad', 'Lead', 'Harmony', 'Claps', 'Shaker', 'Print'];

function Strip() {
  return (
    <ol style={{ display: 'flex', gap: '0.5rem', margin: 0, padding: '0 0 1rem', listStyle: 'none', whiteSpace: 'nowrap' }}>
      {channels.map((name) => (
        <li key={name} style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--fader-color-glass-separator)', borderRadius: 'var(--fader-radius-control)' }}>
          {name}
        </li>
      ))}
    </ol>
  );
}

// A grid larger than the area in both directions.
function Grid() {
  return (
    <table style={{ borderCollapse: 'collapse', whiteSpace: 'nowrap', marginBlockEnd: '1rem', marginInlineEnd: '1rem' }}>
      <tbody>
        {takes.map((take, row) => (
          <tr key={take}>
            {channels.slice(0, 10).map((name, column) => (
              <td key={name} style={{ padding: '0.375rem 0.75rem', borderBlockEnd: '1px solid var(--fader-color-glass-separator)' }}>
                {name} · bar {row * 4 + column + 1}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

interface ExampleProps {
  size?: CSSProperties;
  scrollbars?: ScrollAreaRootProps['scrollbars'];
  fade?: ScrollAreaViewportProps['fade'];
  axes?: 'vertical' | 'horizontal' | 'both';
  label?: string;
  /** Scroll the viewport this far (block, inline) once mounted, so the story shows a middle position. */
  scrollTo?: { top?: number; left?: number };
  /** Move keyboard focus to the viewport once mounted, to show the ring and the bars it reveals. */
  focus?: boolean;
  children: ReactNode;
}

function Example({ size = { blockSize: '12rem', inlineSize: '20rem' }, scrollbars, fade, axes = 'vertical', label = 'Session notes', scrollTo, focus = false, children }: ExampleProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const { top = 0, left = 0 } = scrollTo ?? {};
  useEffect(() => {
    const node = viewport.current;
    if (!node) return;
    if (top || left) node.scrollTo({ top, left, behavior: 'instant' });
    if (focus) node.focus({ preventScroll: true });
  }, [top, left, focus]);
  return (
    <ScrollArea.Root scrollbars={scrollbars} style={size}>
      <ScrollArea.Viewport
        aria-label={label}
        fade={fade}
        ref={viewport}
      >
        <ScrollArea.Content>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      {axes !== 'horizontal' && (
        <ScrollArea.Scrollbar orientation="vertical">
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
      )}
      {axes !== 'vertical' && (
        <ScrollArea.Scrollbar orientation="horizontal">
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
      )}
      {axes === 'both' && <ScrollArea.Corner />}
    </ScrollArea.Root>
  );
}

const meta = {
  title: 'Layout/ScrollArea',
  component: ScrollArea.Root,
} satisfies Meta<typeof ScrollArea.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/** At rest, with the default `scrollbars="auto"`: the bars are hidden and the content fades out at the bottom, where it continues. */
export const Default: Story = {
  render: () => (
    <Example>
      <Notes />
    </Example>
  ),
};

/** `scrollbars="always"` keeps the thin pill thumb on screen. */
export const AlwaysVisible: Story = {
  render: () => (
    <Example scrollbars="always">
      <Notes />
    </Example>
  ),
};

/** Part way down: the content fades at both ends and the thumb sits in the middle of its strip. */
export const Scrolled: Story = {
  render: () => (
    <Example scrollbars="always" scrollTo={{ top: 120 }}>
      <Notes />
    </Example>
  ),
};

/** Keyboard focus on the viewport draws the ring round the area and shows the bars; the arrow keys scroll. */
export const Focused: Story = {
  render: () => (
    <Example focus>
      <Notes />
    </Example>
  ),
};

/** Wide content scrolls sideways, with the scrollbar along the bottom; it fades at the inline end. */
export const Horizontal: Story = {
  render: () => (
    <Example axes="horizontal" scrollbars="always" size={{ inlineSize: '24rem' }} label="Channels">
      <Strip />
    </Example>
  ),
};

/** Both axes, with `ScrollArea.Corner` where the two bars meet, scrolled into the middle. */
export const BothAxes: Story = {
  render: () => (
    <Example axes="both" scrollbars="always" size={{ blockSize: '14rem', inlineSize: '24rem' }} scrollTo={{ top: 80, left: 160 }} label="Arrangement">
      <Grid />
    </Example>
  ),
};

/** On a glass card, the usual home of a scroll area: the thumb keeps 3:1 against the glass. */
export const OnGlass: Story = {
  render: () => (
    <Card.Root style={{ inlineSize: '22rem' }}>
      <Card.Header>
        <Card.Title>Session notes</Card.Title>
      </Card.Header>
      <Card.Body>
        <Example scrollbars="always" scrollTo={{ top: 60 }} size={{ blockSize: '10rem' }}>
          <Notes />
        </Example>
      </Card.Body>
    </Card.Root>
  ),
};

/** `fade={false}`: the content runs to the edges, cut off where the viewport ends. */
export const WithoutFade: Story = {
  render: () => (
    <Example scrollbars="always" fade={false}>
      <Notes />
    </Example>
  ),
};

/** Right to left (Base UI's `DirectionProvider` and `dir="rtl"`): the vertical bar sits on the left, and the horizontal fade follows the reading direction. */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" style={{ display: 'grid', gap: '1.5rem' }}>
        <Example scrollbars="always" size={{ blockSize: '8rem', inlineSize: '20rem' }}>
          <Notes count={8} />
        </Example>
        <Example axes="horizontal" scrollbars="always" size={{ inlineSize: '24rem' }} scrollTo={{ left: -120 }} label="Channels">
          <Strip />
        </Example>
      </div>
    </DirectionProvider>
  ),
};

/** Content that fits: no bars, no fade, and the viewport stays out of the tab order. */
export const NoOverflow: Story = {
  render: () => (
    <Example scrollbars="always" size={{ inlineSize: '20rem' }}>
      <Notes count={3} />
    </Example>
  ),
};
