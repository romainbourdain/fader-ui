import { Table } from 'fader-ui';

export default function TableUsage() {
  return (
    <Table.Root>
      <Table.Caption>Album takes</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>Song</Table.Head>
          <Table.Head align="end">Length</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Night drive</Table.Cell>
          <Table.Cell align="end">4:12</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>
  );
}
