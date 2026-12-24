import { Card, ScrollArea } from 'fader-ui';
import { useId } from 'react';

const notes = [
  'Kick: tighter low end',
  'Snare: room mic up 2 dB',
  'Hats: high shelf down',
  'Toms: comped from takes 3 and 5',
  'Overheads: side up 1.5 dB',
  'Bass DI: slow compressor, 3:1',
  'Keys: electric piano through the spring reverb',
  'Lead vocal: take 7, breaths left in',
];

export default function ScrollAreaOnGlass() {
  const title = useId();
  return (
    <Card.Root style={{ inlineSize: '22rem' }}>
      <Card.Header>
        <Card.Title id={title}>Session notes</Card.Title>
      </Card.Header>
      <Card.Body>
        <ScrollArea.Root scrollbars="always" style={{ blockSize: '8rem' }}>
          <ScrollArea.Viewport aria-labelledby={title}>
            <ScrollArea.Content>
              <ul style={{ margin: 0, padding: '0 1rem 0 0', listStyle: 'none', display: 'grid', gap: '0.5rem' }}>
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar>
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </Card.Body>
    </Card.Root>
  );
}
