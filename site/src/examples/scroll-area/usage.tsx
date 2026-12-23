import { ScrollArea } from 'fader-ui';

export default function ScrollAreaUsage() {
  return (
    <ScrollArea.Root style={{ blockSize: '10rem' }}>
      <ScrollArea.Viewport aria-label="Session notes">
        <ScrollArea.Content>{/* Long content */}</ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}
