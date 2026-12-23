import { ScrollArea } from 'fader-ui';

const channels = ['Kick', 'Snare', 'Hats', 'Toms', 'Overheads', 'Bass DI', 'Bass amp', 'Guitar L', 'Guitar R', 'Keys', 'Pad', 'Lead', 'Harmony', 'Print'];

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea.Root scrollbars="always" style={{ inlineSize: '22rem' }}>
      <ScrollArea.Viewport aria-label="Channels">
        <ScrollArea.Content>
          <ol style={{ display: 'flex', gap: '1rem', margin: 0, padding: '0 0 1rem', listStyle: 'none', whiteSpace: 'nowrap' }}>
            {channels.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ol>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="horizontal">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}
