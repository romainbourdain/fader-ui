import { Badge, Table } from 'fader-ui';

const takes = [
  { song: 'Night drive', length: '4:12', bpm: 124, status: 'Mixed' },
  { song: 'Paper boats', length: '3:48', bpm: 96, status: 'Mixed' },
  { song: 'Low tide', length: '5:03', bpm: 82, status: 'Draft' },
  { song: 'Static', length: '2:57', bpm: 140, status: 'Recording' },
] as const;

const tones = { Mixed: 'success', Draft: 'neutral', Recording: 'warning' } as const;

export default function TableDefault() {
  return (
    <Table.Root>
      <Table.Caption>Album takes</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>Song</Table.Head>
          <Table.Head align="end">Length</Table.Head>
          <Table.Head align="end">BPM</Table.Head>
          <Table.Head>Status</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {takes.map((take) => (
          <Table.Row key={take.song}>
            <Table.Cell>{take.song}</Table.Cell>
            <Table.Cell align="end">{take.length}</Table.Cell>
            <Table.Cell align="end">{take.bpm}</Table.Cell>
            <Table.Cell>
              <Badge tone={tones[take.status]}>{take.status}</Badge>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}
