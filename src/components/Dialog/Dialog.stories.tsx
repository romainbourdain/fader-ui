import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, use, useRef, type ReactNode, type RefObject } from 'react';
import { Button } from '../Button';
import { Card } from '../Card';
import { Field } from '../Field';
import { Input } from '../Input';
import { Dialog } from './Dialog';

// The stories portal their dialog into the story itself rather than into <body>, so the visual
// tests' axe run (which only checks the story root) also checks the open dialog, and the screenshot
// (of the story root) shows it. The stage has layout containment, which makes it the box the
// fixed scrim and popup are placed in: a small stand-in for the viewport. Apps keep the default.
const StageContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

function Stage({ children, blockSize = '32rem' }: { children: ReactNode; blockSize?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <StageContext value={ref}>
      <div style={{ position: 'relative', contain: 'layout', blockSize, overflow: 'clip' }}>
        {/* The page behind the dialog, so the scrim has something to dim and blur. */}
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
  /** Focus the popup itself on open, instead of its first control (Base UI's default). */
  focusPopup?: boolean;
  children: ReactNode;
}

/** One dialog, open from the start so the screenshot is deterministic. */
function Example({ trigger, focusPopup = false, children }: ExampleProps) {
  const stage = use(StageContext);
  const popup = useRef<HTMLDivElement>(null);
  return (
    <Dialog.Root defaultOpen>
      <div style={{ padding: '0 1rem' }}>
        <Dialog.Trigger render={<Button />}>{trigger}</Dialog.Trigger>
      </div>
      <Dialog.Portal container={stage}>
        <Dialog.Backdrop />
        <Dialog.Popup ref={popup} initialFocus={focusPopup ? popup : undefined}>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const meta = {
  title: 'Overlays/Dialog',
  component: Dialog.Root,
} satisfies Meta<typeof Dialog.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Stage>
      <Example trigger="Bounce">
        <Dialog.Title>Bounce the mix</Dialog.Title>
        <Dialog.Description>Renders every unmuted track to one stereo file.</Dialog.Description>
        <p style={{ margin: 0 }}>The project is 4 minutes 12 seconds long. Rendering takes about a minute.</p>
        <Dialog.Actions>
          <Dialog.Close render={<Button />}>Cancel</Dialog.Close>
          <Dialog.Close render={<Button variant="primary" />}>Bounce</Dialog.Close>
        </Dialog.Actions>
      </Example>
    </Stage>
  ),
};

/** A form in a dialog: glass fields sit on the floating glass. */
export const WithForm: Story = {
  render: () => (
    <Stage>
      <Example trigger="Rename">
        <Dialog.Title>Rename track</Dialog.Title>
        <Dialog.Description>The name shows on the channel strip and in the mixer.</Dialog.Description>
        <Field.Root>
          <Field.Label>Track name</Field.Label>
          <Input defaultValue="Bass take 3" />
        </Field.Root>
        <Dialog.Actions>
          <Dialog.Close render={<Button />}>Cancel</Dialog.Close>
          <Dialog.Close render={<Button variant="primary" />}>Rename</Dialog.Close>
        </Dialog.Actions>
      </Example>
    </Stage>
  ),
};

/**
 * Content taller than the viewport scrolls inside the dialog, which keeps a margin from the
 * viewport's edges. Base UI would focus the first control, here Done at the bottom, and scroll to
 * it; `initialFocus` on `Dialog.Popup` focuses the popup instead, so reading starts at the title.
 * The focused popup wears the focus ring.
 */
export const LongContent: Story = {
  render: () => (
    <Stage blockSize="24rem">
      <Example trigger="Release notes" focusPopup>
        <Dialog.Title>What changed in this version</Dialog.Title>
        {[
          'Faders follow the pointer directly, with no lag, and snap to unity gain when you hold the modifier key.',
          'Level meters hold their peak for two seconds, then fall back at the speed set in the preferences.',
          'Track names can be up to 32 characters long, and the channel strip shortens them from the middle.',
          'The flip clock shows bars and beats or minutes and seconds; click it to switch between the two.',
          'Exported stems keep the track colour in their file names, so they sort the same way as the mixer.',
        ].map((text) => (
          <p key={text} style={{ margin: 0 }}>{text}</p>
        ))}
        <Dialog.Actions>
          <Dialog.Close render={<Button variant="primary" />}>Done</Dialog.Close>
        </Dialog.Actions>
      </Example>
    </Stage>
  ),
};

/** In a right-to-left page, the text reads from the right and the actions sit at the left, the end edge. */
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Stage>
        <Example trigger="Bounce">
          <Dialog.Title>Bounce the mix</Dialog.Title>
          <Dialog.Description>Renders every unmuted track to one stereo file.</Dialog.Description>
          <Dialog.Actions>
            <Dialog.Close render={<Button />}>Cancel</Dialog.Close>
            <Dialog.Close render={<Button variant="primary" />}>Bounce</Dialog.Close>
          </Dialog.Actions>
        </Example>
      </Stage>
    </div>
  ),
};
