import { Table } from 'fader-ui';

const takes = [
  { song: 'Night drive', length: '4:12', bpm: 124 },
  { song: 'Paper boats', length: '3:48', bpm: 96 },
  { song: 'Low tide', length: '5:03', bpm: 82 },
];

export default function TableFooterAndRowHeaders() {
  return (
    <Table.Root>
      <Table.Caption>Side A</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>Song</Table.Head>
          <Table.Head align="end">Length</Table.Head>
          <Table.Head align="end">BPM</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {takes.map((take) => (
          <Table.Row key={take.song}>
            <Table.Head>{take.song}</Table.Head>
            <Table.Cell align="end">{take.length}</Table.Cell>
            <Table.Cell align="end">{take.bpm}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
      <Table.Footer>
        <Table.Row>
          <Table.Head>Total</Table.Head>
          <Table.Cell align="end">13:03</Table.Cell>
          <Table.Cell />
        </Table.Row>
      </Table.Footer>
    </Table.Root>
  );
}
