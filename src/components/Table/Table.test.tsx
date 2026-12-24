import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { Table, type TableRootProps } from './Table';
import styles from './Table.module.css';

function Takes({ caption, ...props }: TableRootProps & { caption?: ReactNode }) {
  return (
    <Table.Root {...props}>
      {caption}
      <Table.Header>
        <Table.Row>
          <Table.Head>Song</Table.Head>
          <Table.Head scope="colgroup">Length</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Head>Night drive</Table.Head>
          <Table.Cell>4:12</Table.Cell>
        </Table.Row>
      </Table.Body>
      <Table.Footer>
        <Table.Row>
          <Table.Head>Total</Table.Head>
          <Table.Cell>4:12</Table.Cell>
        </Table.Row>
      </Table.Footer>
    </Table.Root>
  );
}

describe('Table', () => {
  // Invariant: a header cell's scope follows from where it sits: `col` in the header, `row` in the
  // body and the footer, and a scope the consumer passes wins. Breaks if the default is one fixed
  // value, read from the wrong section, or spread before the consumer's prop. Only this test: axe
  // does not check that a `th` names the right cells, and no story sets a scope.
  it('scopes header cells by their row group', () => {
    render(<Takes caption={<Table.Caption>Album takes</Table.Caption>} />);
    expect(screen.getByRole('columnheader', { name: 'Song' }).getAttribute('scope')).toBe('col');
    expect(screen.getByRole('columnheader', { name: 'Length' }).getAttribute('scope')).toBe('colgroup');
    expect(screen.getByRole('rowheader', { name: 'Night drive' }).getAttribute('scope')).toBe('row');
    expect(screen.getByRole('rowheader', { name: 'Total' }).getAttribute('scope')).toBe('row');
  });

  // Invariant: the box that scrolls the table (focusable while it overflows) is a region named like
  // the table: by its caption (whatever its id), else by the consumer's `aria-labelledby` or
  // `aria-label`, and it has no name (so no role) when the table has none. Breaks if the caption's
  // id is not handed to the root, if a missing caption leaves a dangling reference, or if the
  // consumer's name is not forwarded. Only this test: jsdom has no overflow, and axe in the stories
  // does not compare the region's name with the table's.
  it('names the scroll region like the table', () => {
    const { rerender } = render(<Takes caption={<Table.Caption>Album takes</Table.Caption>} />);
    expect(screen.getByRole('table', { name: 'Album takes' })).toBeDefined();
    expect(screen.getByRole('region', { name: 'Album takes' })).toBeDefined();

    rerender(<Takes caption={<Table.Caption id="own">Album takes</Table.Caption>} />);
    expect(screen.getByRole('region', { name: 'Album takes' })).toBeDefined();

    rerender(<Takes aria-label="Takes" />);
    expect(screen.getByRole('table', { name: 'Takes' })).toBeDefined();
    expect(screen.getByRole('region', { name: 'Takes' })).toBeDefined();

    rerender(
      <>
        <h2 id="heading">Session takes</h2>
        <Takes aria-labelledby="heading" />
      </>,
    );
    expect(screen.getByRole('region', { name: 'Session takes' })).toBeDefined();

    rerender(<Takes />);
    expect(screen.queryByRole('region')).toBeNull();
  });

  // Invariant: `className` goes to the glass container (where a consumer sizes the table) after its
  // own class, and every other prop to the `table` element. Breaks if the props are spread on the
  // container or the className replaces the container's class. Only this test: no story passes an
  // `id` or a `ref`, and a lost class would still render a (bare) table.
  it('puts className on the container and the rest on the table', () => {
    let element: HTMLTableElement | null = null;
    render(
      <Takes
        className="extra"
        id="takes"
        aria-label="Takes"
        ref={(node) => {
          element = node;
        }}
      />,
    );
    const table = screen.getByRole('table', { name: 'Takes' });
    expect(table.id).toBe('takes');
    expect(element).toBe(table);
    const container = table.closest('.extra');
    expect(container?.className).toBe(`${styles.root} extra`);
    expect(table.classList.contains('extra')).toBe(false);
  });
});
