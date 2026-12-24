import { ScrollArea } from 'fader-ui';

const notes = [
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
  'Lead vocal: take 7, breaths left in',
  'Print: master bus at −14 LUFS',
];

export default function ScrollAreaDefault() {
  return (
    <ScrollArea.Root style={{ blockSize: '12rem', inlineSize: '20rem' }}>
      <ScrollArea.Viewport aria-label="Session notes">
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
  );
}
