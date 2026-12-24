import { ScrollArea } from 'fader-ui';

const tracks = ['Kick', 'Snare', 'Hats', 'Bass', 'Guitar', 'Keys', 'Lead', 'Harmony', 'Claps', 'Shaker'];
const bars = Array.from({ length: 12 }, (_, index) => index + 1);

export default function ScrollAreaBothAxes() {
  return (
    <ScrollArea.Root scrollbars="always" style={{ blockSize: '12rem', inlineSize: '22rem' }}>
      <ScrollArea.Viewport aria-label="Arrangement">
        <ScrollArea.Content>
          <table style={{ borderCollapse: 'collapse', whiteSpace: 'nowrap', marginBlockEnd: '1rem', marginInlineEnd: '1rem' }}>
            <tbody>
              {tracks.map((track) => (
                <tr key={track}>
                  <th scope="row" style={{ paddingInlineEnd: '1rem', textAlign: 'start' }}>
                    {track}
                  </th>
                  {bars.map((bar) => (
                    <td key={bar} style={{ padding: '0.25rem 0.75rem' }}>
                      Bar {bar}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="vertical">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
      <ScrollArea.Scrollbar orientation="horizontal">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner />
    </ScrollArea.Root>
  );
}
