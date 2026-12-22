import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, use, useRef, type ReactNode, type RefObject } from 'react';
import { Button } from '../Button';
import { Card } from '../Card';
import { AlertDialog } from './AlertDialog';

// As in Dialog's stories, the alert dialog is portalled into the story itself rather than into
// <body>, so the visual tests' axe run (which only checks the story root) also checks it, and the
// screenshot (of the story root) shows it. The stage has layout containment, which makes it the box
// the fixed scrim and popup are placed in: a small stand-in for the viewport. Apps keep the default.
const StageContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

function Stage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <StageContext value={ref}>
      <div style={{ position: 'relative', contain: 'layout', blockSize: '28rem', overflow: 'clip' }}>
        {/* The page behind the alert dialog, so the scrim has something to dim and blur. */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', padding: '1rem' }}>
          {['Drums', 'Bass take 3', 'Keys'].map((name) => (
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
  trigger: ReactNode;
  children: ReactNode;
}

/** One alert dialog, open from the start so the screenshot is deterministic. */
function Example({ trigger, children }: ExampleProps) {
  const stage = use(StageContext);
  return (
    <AlertDialog.Root defaultOpen>
      <div style={{ padding: '0 1rem' }}>{trigger}</div>
      <AlertDialog.Portal container={stage}>
        <AlertDialog.Backdrop />
        <AlertDialog.Popup>{children}</AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

const meta = {
  title: 'Overlays/AlertDialog',
  component: AlertDialog.Root,
} satisfies Meta<typeof AlertDialog.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * A destructive confirmation: the action that cannot be undone is a destructive button, last.
 * Cancel comes first, so it takes focus when the alert dialog opens.
 */
export const Destructive: Story = {
  render: () => (
    <Stage>
      <Example trigger={<AlertDialog.Trigger render={<Button variant="destructive" />}>Delete track</AlertDialog.Trigger>}>
        <AlertDialog.Title>Delete “Bass take 3”?</AlertDialog.Title>
        <AlertDialog.Description>
          The track and its four takes are removed from the project. This cannot be undone.
        </AlertDialog.Description>
        <AlertDialog.Actions>
          <AlertDialog.Close render={<Button />}>Cancel</AlertDialog.Close>
          <AlertDialog.Close render={<Button variant="destructive" />}>Delete track</AlertDialog.Close>
        </AlertDialog.Actions>
      </Example>
    </Stage>
  ),
};

/** A confirmation that loses nothing: the main action is a primary button. */
export const Confirmation: Story = {
  render: () => (
    <Stage>
      <Example trigger={<AlertDialog.Trigger render={<Button />}>Open project</AlertDialog.Trigger>}>
        <AlertDialog.Title>Switch the sample rate?</AlertDialog.Title>
        <AlertDialog.Description>
          The audio interface runs at 44.1 kHz and this project at 48 kHz. Switching the interface stops playback for a
          moment.
        </AlertDialog.Description>
        <AlertDialog.Actions>
          <AlertDialog.Close render={<Button />}>Keep 44.1 kHz</AlertDialog.Close>
          <AlertDialog.Close render={<Button variant="primary" />}>Switch to 48 kHz</AlertDialog.Close>
        </AlertDialog.Actions>
      </Example>
    </Stage>
  ),
};

/**
 * In a right-to-left page, the text starts at the right and the actions sit at the left, the end
 * edge. The English sentences are isolated with `<bdi>` so their punctuation stays at their end, as
 * an app would show text in a left-to-right language.
 */
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Stage>
        <Example trigger={<AlertDialog.Trigger render={<Button variant="destructive" />}>Delete track</AlertDialog.Trigger>}>
          <AlertDialog.Title>
            <bdi>Delete “Bass take 3”?</bdi>
          </AlertDialog.Title>
          <AlertDialog.Description>
            <bdi>The track and its four takes are removed from the project. This cannot be undone.</bdi>
          </AlertDialog.Description>
          <AlertDialog.Actions>
            <AlertDialog.Close render={<Button />}>Cancel</AlertDialog.Close>
            <AlertDialog.Close render={<Button variant="destructive" />}>Delete track</AlertDialog.Close>
          </AlertDialog.Actions>
        </Example>
      </Stage>
    </div>
  ),
};
