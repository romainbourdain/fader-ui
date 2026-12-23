import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../Card';
import { Spinner } from '../Spinner';
import { Skeleton } from './Skeleton';

const text = { margin: 0, color: 'var(--fader-color-text)', fontFamily: 'var(--fader-font-family-sans)', lineHeight: 1.5 } as const;
const stack = { display: 'grid', gap: '0.75rem' } as const;
const row = { display: 'flex', gap: '0.75rem', alignItems: 'center' } as const;
const lines = { display: 'grid', flex: 1 } as const;

const meta = {
  title: 'Display/Skeleton',
  component: Skeleton,
  decorators: [(Story) => <div style={{ inlineSize: '20rem' }}>{Story()}</div>],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * One line of text. The band crosses it in Storybook; the screenshots run with reduced motion,
 * where it stays still.
 */
export const Default: Story = {};

/** A line of text, a 16:9 block for an image or a panel, and a circle for an avatar or an icon. */
export const Shapes: Story = {
  render: () => (
    <div style={stack}>
      <Skeleton shape="text" />
      <Skeleton shape="block" />
      <Skeleton shape="circle" />
    </div>
  ),
};

/**
 * Each text line is as tall as a line of the text around it, so the placeholder and the paragraph
 * that replaces it take the same height: nothing jumps when the content arrives.
 */
export const MatchesText: Story = {
  decorators: [(Story) => <div style={{ inlineSize: '32rem' }}>{Story()}</div>],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'start' }}>
      <p style={text}>Four bars of count-in, then the click drops out for the bridge and comes back for the last chorus.</p>
      <div style={text}>
        <Skeleton />
        <Skeleton />
        <Skeleton style={{ inlineSize: '60%' }} />
      </div>
    </div>
  ),
};

/** Size a shape with `className` or `style`; a circle keeps its aspect ratio from its width. */
export const Sizes: Story = {
  render: () => (
    <div style={stack}>
      <div style={row}>
        <Skeleton shape="circle" style={{ inlineSize: '2rem' }} />
        <Skeleton shape="circle" />
        <Skeleton shape="circle" style={{ inlineSize: '3.5rem' }} />
      </div>
      <Skeleton shape="block" style={{ blockSize: '4rem', aspectRatio: 'auto' }} />
      <div style={{ ...text, fontSize: 'var(--fader-font-size-title)' }}>
        <Skeleton style={{ inlineSize: '50%' }} />
      </div>
    </div>
  ),
};

/** The same placeholder on a glass card and on module cards. */
export const Surfaces: Story = {
  decorators: [(Story) => <div style={{ inlineSize: '40rem' }}>{Story()}</div>],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(12rem, 1fr))', gap: '1rem' }}>
      <Card.Root>
        <Card.Body>
          <Placeholder />
        </Card.Body>
      </Card.Root>
      {(['cream', 'ink', 'teal', 'coral'] as const).map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone}>
          <Card.Body>
            <Placeholder />
          </Card.Body>
        </Card.Root>
      ))}
    </div>
  ),
};

function Placeholder() {
  return (
    <div style={row}>
      <Skeleton shape="circle" />
      <div style={lines}>
        <Skeleton />
        <Skeleton style={{ inlineSize: '60%' }} />
      </div>
    </div>
  );
}

/**
 * A card whose content is loading. The card is the busy region (`aria-busy`), its title is already
 * known, and the spinner's label is what a screen reader hears; the shapes themselves are hidden
 * from assistive technology. When the content arrives, it replaces the shapes and `aria-busy` goes
 * back to `false`.
 */
export const LoadingCard: Story = {
  render: () => (
    <Card.Root aria-busy="true">
      <Card.Header>
        <Card.Title>Now playing</Card.Title>
        <Card.Aside>
          <Spinner label="Loading the track" />
        </Card.Aside>
      </Card.Header>
      <Card.Body style={stack}>
        <Skeleton shape="block" />
        <div style={row}>
          <Skeleton shape="circle" />
          <div style={lines}>
            <Skeleton />
            <Skeleton style={{ inlineSize: '40%' }} />
          </div>
        </div>
      </Card.Body>
      <Card.Footer>
        <Skeleton style={{ inlineSize: '6rem' }} />
      </Card.Footer>
    </Card.Root>
  ),
};

/** Right to left: the circle leads at the right, and the band crosses from right to left. */
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl" style={stack}>
      <Placeholder />
      <Skeleton style={{ inlineSize: '70%' }} />
    </div>
  ),
};
