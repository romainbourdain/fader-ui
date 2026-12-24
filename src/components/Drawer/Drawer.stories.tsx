import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, use, useRef, type ReactNode, type RefObject } from 'react';
import { Button } from '../Button';
import { Card } from '../Card';
import { Field } from '../Field';
import { Input } from '../Input';
import { Switch } from '../Switch';
import { Drawer, type DrawerRootProps } from './Drawer';

// The stories portal their drawer into the story itself rather than into <body>, so the visual
// tests' axe run (which only checks the story root) also checks the open drawer, and the screenshot
// (of the story root) shows it. The stage has layout containment, which makes it the box the fixed
// scrim and viewport are placed in: a small stand-in for the viewport. Apps keep the default.
const StageContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

function Stage({ children, blockSize = '32rem' }: { children: ReactNode; blockSize?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <StageContext value={ref}>
      <div style={{ position: 'relative', contain: 'layout', blockSize, overflow: 'clip' }}>
        {/* The page behind the drawer, so the scrim has something to dim and blur. */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', padding: '1rem' }}>
          {['Drums', 'Bass', 'Keys'].map((name) => (
            <Card.Root key={name}>
              <Card.Header>
                <Card.Title>{name}</Card.Title>
                <Card.Description>Stereo, 48 kHz</Card.Description>
              </Card.Header>
              <Card.Body>Four takes recorded, one comped.</Card.Body>
            </Card.Root>
          ))}
        </div>
        {children}
        <div ref={ref} />
      </div>
    </StageContext>
  );
}

interface ExampleProps {
  trigger: string;
  swipeDirection?: DrawerRootProps['swipeDirection'];
  children: ReactNode;
}

/** One drawer, open from the start so the screenshot is deterministic. */
function Example({ trigger, swipeDirection, children }: ExampleProps) {
  const stage = use(StageContext);
  return (
    <Drawer.Root defaultOpen swipeDirection={swipeDirection}>
      <div style={{ padding: '0 1rem' }}>
        <Drawer.Trigger render={<Button />}>{trigger}</Drawer.Trigger>
      </div>
      <Drawer.Portal container={stage}>
        <Drawer.Backdrop />
        <Drawer.Popup>{children}</Drawer.Popup>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

const meta = {
  title: 'Overlays/Drawer',
  component: Drawer.Root,
} satisfies Meta<typeof Drawer.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * At the bottom edge, the default: as wide as the screen up to the sheet width, with a grip on top.
 * Base UI focuses the drawer itself when it opens; opened without a pointer, as here (or from the
 * keyboard), it wears the focus ring.
 */
export const Default: Story = {
  render: () => (
    <Stage>
      <Example trigger="Export">
        <Drawer.Title>Export the mix</Drawer.Title>
        <Drawer.Description>Writes every unmuted track to one stereo file.</Drawer.Description>
        <p style={{ margin: 0 }}>The project is 4 minutes 12 seconds long. Exporting takes about a minute.</p>
        <Drawer.Actions>
          <Drawer.Close render={<Button />}>Cancel</Drawer.Close>
          <Drawer.Close render={<Button variant="primary" />}>Export</Drawer.Close>
        </Drawer.Actions>
      </Example>
    </Stage>
  ),
};

/** At the top edge (`swipeDirection="up"`): the grip moves to the bottom, the inner edge. */
export const Top: Story = {
  render: () => (
    <Stage>
      <Example trigger="Session" swipeDirection="up">
        <Drawer.Title>Session saved</Drawer.Title>
        <Drawer.Description>All 12 tracks and their takes are in the project folder.</Drawer.Description>
        <Drawer.Actions>
          <Drawer.Close render={<Button variant="primary" />}>Done</Drawer.Close>
        </Drawer.Actions>
      </Example>
    </Stage>
  ),
};

/** At the right edge (`swipeDirection="right"`): a side panel as tall as the screen, here with a form. */
export const Right: Story = {
  render: () => (
    <Stage>
      <Example trigger="Track settings" swipeDirection="right">
        <Drawer.Title>Track settings</Drawer.Title>
        <Drawer.Description>Changes apply to the selected track.</Drawer.Description>
        <Field.Root>
          <Field.Label>Track name</Field.Label>
          <Input defaultValue="Bass take 3" />
        </Field.Root>
        <Field.Root style={{ display: 'grid', gridTemplateColumns: '1fr auto', columnGap: '1rem', alignItems: 'center' }}>
          <Field.Label>Monitor input</Field.Label>
          <Switch defaultChecked />
        </Field.Root>
        <Drawer.Actions>
          <Drawer.Close render={<Button />}>Cancel</Drawer.Close>
          <Drawer.Close render={<Button variant="primary" />}>Save</Drawer.Close>
        </Drawer.Actions>
      </Example>
    </Stage>
  ),
};

/** At the left edge (`swipeDirection="left"`). */
export const Left: Story = {
  render: () => (
    <Stage>
      <Example trigger="Library" swipeDirection="left">
        <Drawer.Title>Library</Drawer.Title>
        <Drawer.Description>Drag a sound onto a track to use it.</Drawer.Description>
        <ul style={{ margin: 0, paddingInlineStart: '1.25rem' }}>
          {['Kick, dry', 'Snare, room', 'Hi-hat, closed', 'Clap, stacked'].map((sound) => (
            <li key={sound}>{sound}</li>
          ))}
        </ul>
        <Drawer.Actions>
          <Drawer.Close render={<Button />}>Close</Drawer.Close>
        </Drawer.Actions>
      </Example>
    </Stage>
  ),
};

const releaseNotes = [
  'Faders follow the pointer directly, with no lag, and snap to unity gain when you hold the modifier key.',
  'Level meters hold their peak for two seconds, then fall back at the speed set in the preferences.',
  'Track names can be up to 32 characters long, and the channel strip shortens them from the middle.',
  'The flip clock shows bars and beats or minutes and seconds; click it to switch between the two.',
  'Exported stems keep the track colour in their file names, so they sort the same way as the mixer.',
];

/**
 * Content taller than the screen scrolls inside the drawer, which leaves a strip of scrim open above
 * it. The grip stays in place: only the content scrolls.
 */
export const LongContent: Story = {
  render: () => (
    <Stage blockSize="24rem">
      <Example trigger="Release notes">
        <Drawer.Title>What changed in this version</Drawer.Title>
        {releaseNotes.map((text) => (
          <p key={text} style={{ margin: 0 }}>{text}</p>
        ))}
        <Drawer.Actions>
          <Drawer.Close render={<Button variant="primary" />}>Done</Drawer.Close>
        </Drawer.Actions>
      </Example>
    </Stage>
  ),
};

/** A top drawer with long content: the grip stays on its bottom edge, under the scrolling content. */
export const TopLongContent: Story = {
  render: () => (
    <Stage blockSize="24rem">
      <Example trigger="Release notes" swipeDirection="up">
        <Drawer.Title>What changed in this version</Drawer.Title>
        {releaseNotes.map((text) => (
          <p key={text} style={{ margin: 0 }}>{text}</p>
        ))}
        <Drawer.Actions>
          <Drawer.Close render={<Button variant="primary" />}>Done</Drawer.Close>
        </Drawer.Actions>
      </Example>
    </Stage>
  ),
};

/**
 * In a right-to-left page, the text reads from the right and the actions sit at the left, the end
 * edge. The drawer keeps the physical edge its swipe names: `right` is still on the right.
 */
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Stage>
        <Example trigger="Track settings" swipeDirection="right">
          <Drawer.Title>Track settings</Drawer.Title>
          <Drawer.Description>Changes apply to the selected track.</Drawer.Description>
          <Field.Root>
            <Field.Label>Track name</Field.Label>
            <Input defaultValue="Bass take 3" />
          </Field.Root>
          <Drawer.Actions>
            <Drawer.Close render={<Button />}>Cancel</Drawer.Close>
            <Drawer.Close render={<Button variant="primary" />}>Save</Drawer.Close>
          </Drawer.Actions>
        </Example>
      </Stage>
    </div>
  ),
};
