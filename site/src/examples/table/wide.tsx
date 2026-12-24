import { Table } from 'fader-ui';

const channels = ['Kick', 'Snare', 'Hats', 'Bass DI'];
const settings = ['Input', 'Gain', 'Low cut', 'EQ', 'Compressor', 'Reverb send', 'Delay send', 'Pan', 'Level'];

export default function TableWide() {
  return (
    <div style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Table.Root>
        <Table.Caption>Channel settings</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.Head>Channel</Table.Head>
            {settings.map((setting) => (
              <Table.Head key={setting}>{setting}</Table.Head>
            ))}
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {channels.map((channel, row) => (
            <Table.Row key={channel}>
              <Table.Head>{channel}</Table.Head>
              {settings.map((setting, column) => (
                <Table.Cell key={setting} style={{ whiteSpace: 'nowrap' }}>
                  {setting} {row + column + 1}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </div>
  );
}
