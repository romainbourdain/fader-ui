import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, type ReactNode } from 'react';
import { Badge } from '../Badge';
import { Table } from './Table';

const takes = [
  { song: 'Night drive', length: '4:12', bpm: 124, key: 'A minor', status: 'Mixed' },
  { song: 'Paper boats', length: '3:48', bpm: 96, key: 'D major', status: 'Mixed' },
  { song: 'Low tide', length: '5:03', bpm: 82, key: 'F♯ minor', status: 'Draft' },
  { song: 'Static', length: '2:57', bpm: 140, key: 'E minor', status: 'Recording' },
  { song: 'Wires', length: '3:31', bpm: 110, key: 'C major', status: 'Draft' },
];

const tones = { Mixed: 'success', Draft: 'neutral', Recording: 'warning' } as const;

function Rows({ count = takes.length, rowHeaders = false }: { count?: number; rowHeaders?: boolean }) {
  return takes.slice(0, count).map((take) => (
    <Table.Row key={take.song}>
      {rowHeaders ? <Table.Head>{take.song}</Table.Head> : <Table.Cell>{take.song}</Table.Cell>}
      <Table.Cell align="end">{take.length}</Table.Cell>
      <Table.Cell align="end">{take.bpm}</Table.Cell>
      <Table.Cell>{take.key}</Table.Cell>
      <Table.Cell>
        <Badge tone={tones[take.status as keyof typeof tones]}>{take.status}</Badge>
      </Table.Cell>
    </Table.Row>
  ));
}

function Columns() {
  return (
    <Table.Header>
      <Table.Row>
        <Table.Head>Song</Table.Head>
        <Table.Head align="end">Length</Table.Head>
        <Table.Head align="end">BPM</Table.Head>
        <Table.Head>Key</Table.Head>
        <Table.Head>Status</Table.Head>
      </Table.Row>
    </Table.Header>
  );
}

// A channel list wider than its container, for the scrolling stories.
const channels = ['Kick', 'Snare', 'Hats', 'Toms', 'Overheads', 'Bass DI', 'Bass amp', 'Guitar L'];
const sends = ['Input', 'Gain', 'Low cut', 'EQ', 'Compressor', 'Reverb send', 'Delay send', 'Pan', 'Level'];

function Mixer({ count = channels.length }: { count?: number }) {
  return (
    <>
      <Table.Caption>Channel settings</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>Channel</Table.Head>
          {sends.map((send) => (
            <Table.Head key={send}>{send}</Table.Head>
          ))}
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {channels.slice(0, count).map((channel, row) => (
          <Table.Row key={channel}>
            <Table.Head>{channel}</Table.Head>
            {sends.map((send, column) => (
              <Table.Cell key={send} style={{ whiteSpace: 'nowrap' }}>
                {send} {row + column + 1}
              </Table.Cell>
            ))}
          </Table.Row>
        ))}
      </Table.Body>
    </>
  );
}

/** Scrolls the table's scroll region once mounted (and focuses it), to show a middle position and the ring. */
function Positioned({ left = 0, top = 0, focus = false, children }: { left?: number; top?: number; focus?: boolean; children: ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const viewport = wrapper.current?.querySelector('table')?.closest<HTMLElement>('[tabindex]');
    if (!viewport) return;
    if (left || top) viewport.scrollTo({ left, top, behavior: 'instant' });
    if (focus) viewport.focus({ preventScroll: true });
  }, [left, top, focus]);
  return <div ref={wrapper}>{children}</div>;
}

const meta = {
  title: 'Display/Table',
  component: Table.Root,
  // Tables in a column of 36rem; the scrolling stories set their own width.
  decorators: [(Story, { parameters }) => <div style={{ inlineSize: (parameters['width'] as string | undefined) ?? '36rem' }}>{Story()}</div>],
} satisfies Meta<typeof Table.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A caption that names the table, a header row in caption style and rows separated by hairlines. Numbers align at the end. */
export const Default: Story = {
  render: () => (
    <Table.Root>
      <Table.Caption>Album takes</Table.Caption>
      <Columns />
      <Table.Body>
        <Rows />
      </Table.Body>
    </Table.Root>
  ),
};

/** `Table.Footer` holds a total after a hairline, in a heavier weight. */
export const WithFooter: Story = {
  render: () => (
    <Table.Root>
      <Table.Caption>Album takes</Table.Caption>
      <Columns />
      <Table.Body>
        <Rows count={3} />
      </Table.Body>
      <Table.Footer>
        <Table.Row>
          <Table.Head>Total</Table.Head>
          <Table.Cell align="end">13:03</Table.Cell>
          <Table.Cell colSpan={3} />
        </Table.Row>
      </Table.Footer>
    </Table.Root>
  ),
};

/** A `Table.Head` at the start of each body row names that row (`scope="row"`), in a heavier weight than the data. */
export const RowHeaders: Story = {
  render: () => (
    <Table.Root>
      <Table.Caption>Album takes</Table.Caption>
      <Columns />
      <Table.Body>
        <Rows rowHeaders />
      </Table.Body>
    </Table.Root>
  ),
};

/** No header row, named by `aria-label` instead of a caption: the first row has no hairline above it. */
export const Plain: Story = {
  render: () => (
    <Table.Root aria-label="Album takes">
      <Table.Body>
        <Rows count={3} />
      </Table.Body>
    </Table.Root>
  ),
};

/** In a box sized by its content (`fit-content`), the table takes the width its columns need. */
export const ContentWidth: Story = {
  parameters: { width: 'fit-content' },
  render: () => (
    <Table.Root>
      <Table.Caption>Album takes</Table.Caption>
      <Columns />
      <Table.Body>
        <Rows count={2} />
      </Table.Body>
    </Table.Root>
  ),
};

/**
 * A long caption on a table wider than its container wraps within the visible width, so all of it
 * stays in view.
 */
export const LongCaption: Story = {
  parameters: { width: '28rem' },
  render: () => (
    <Table.Root>
      <Table.Caption>Channel settings for the second session, recorded on the small desk in the live room</Table.Caption>
      <Table.Header>
        <Table.Row>
          {sends.map((send) => (
            <Table.Head key={send}>{send}</Table.Head>
          ))}
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          {sends.map((send, column) => (
            <Table.Cell key={send} style={{ whiteSpace: 'nowrap' }}>
              {send} {column + 1}
            </Table.Cell>
          ))}
        </Table.Row>
      </Table.Body>
    </Table.Root>
  ),
};

/** Wider than its container: it scrolls sideways, and the columns fade out at the edge they continue past. */
export const Wide: Story = {
  parameters: { width: '28rem' },
  render: () => (
    <Table.Root>
      <Mixer count={4} />
    </Table.Root>
  ),
};

/**
 * Scrolled part way and focused from the keyboard: the ring goes round the scroll region, the bar
 * shows, both edges fade, and the caption stays at the start.
 */
export const WideFocused: Story = {
  parameters: { width: '28rem' },
  render: () => (
    <Positioned left={240} focus>
      <Table.Root>
        <Mixer count={4} />
      </Table.Root>
    </Positioned>
  ),
};

/**
 * A maximum block size on the root (through `className`) makes the rows scroll too. There is no
 * sticky header: the caption and the header row scroll away with the rows.
 */
export const MaxHeight: Story = {
  parameters: { width: '28rem' },
  render: () => (
    <Positioned top={60} focus>
      <style>{'.table-story-max { max-block-size: 16rem; }'}</style>
      <Table.Root className="table-story-max">
        <Mixer />
      </Table.Root>
    </Positioned>
  ),
};

/** In a right-to-left page, columns run from the right and the table scrolls towards the left. */
export const RightToLeft: Story = {
  parameters: { width: '28rem' },
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Table.Root>
          <Mixer count={4} />
        </Table.Root>
      </div>
    </DirectionProvider>
  ),
};
