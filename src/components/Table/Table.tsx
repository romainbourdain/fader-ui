import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentProps, CSSProperties } from 'react';
import { ScrollArea } from '../ScrollArea';
import styles from './Table.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export type TableAlign = 'start' | 'center' | 'end';

interface TableContextValue {
  /** The id the Caption takes unless given its own; the scroll region refers to it while the table scrolls. */
  defaultCaptionId: string;
  setCaptionId: (id: string | undefined) => void;
}

const TableContext = createContext<TableContextValue | null>(null);

/** Which row group a row sits in: header cells in the header head a column, elsewhere a row. */
type Section = 'header' | 'body' | 'footer';
const SectionContext = createContext<Section>('body');

export interface TableRootProps extends Omit<ComponentProps<'table'>, 'className'> {
  /**
   * Extra class names for the glass container around the table, appended after its own class. Size
   * the table here: give it a maximum block size and rows scroll vertically too. Every other prop
   * (`aria-*`, `id`, `ref`) goes to the `table` element.
   */
  className?: string;
}

/**
 * A table of data on a glass surface: rows separated by hairlines, the header row in caption style.
 * It is a semantic HTML `table` (Base UI has no table part); a table wider than its container
 * scrolls sideways inside it, and the keyboard can scroll it. Name it with `Table.Caption`. It has
 * no sorting, selection or virtualisation of its own. Compose its parts: `Table.Root` >
 * `Table.Caption`?, `Table.Header`?, `Table.Body`, `Table.Footer`? > `Table.Row` > `Table.Head`, `Table.Cell`.
 */
function Root({ className, ...props }: TableRootProps) {
  // The first render (on the server too) assumes a Caption with the default id; it registers its real
  // id once mounted, and the reference is dropped if there is none.
  const defaultCaptionId = `${useId()}caption`;
  const [captionId, setCaptionIdState] = useState<string | undefined>(defaultCaptionId);
  const registered = useRef(false);
  const setCaptionId = useCallback((id: string | undefined) => {
    registered.current = id !== undefined;
    setCaptionIdState(id);
  }, []);
  // Children's layout effects run first, so by now a mounted Caption has registered.
  useLayoutEffect(() => {
    if (!registered.current) setCaptionIdState(undefined);
  }, []);

  // Base UI puts the viewport in the tab order (tabindex 0) only while the table overflows. Only then
  // is it named, which makes it a region, so a screen reader announces what it scrolls when it takes
  // focus; a table that fits adds no landmark. It takes the table's own name: the consumer's, else
  // the caption. The first render (on the server too) leaves it unnamed.
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null);
  const [scrollable, setScrollable] = useState(false);
  useEffect(() => {
    if (!viewport) return undefined;
    const update = () => setScrollable(viewport.getAttribute('tabindex') === '0');
    update();
    const observer = new MutationObserver(update);
    observer.observe(viewport, { attributes: true, attributeFilter: ['tabindex'] });
    return () => observer.disconnect();
  }, [viewport]);
  // The viewport's inline size, so the caption's text wraps within what is in view rather than at
  // the table's (possibly wider) width. Measured, because a size container would make a table sized
  // by its content collapse.
  const [viewportInline, setViewportInline] = useState<number | undefined>(undefined);
  useEffect(() => {
    if (!viewport || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => setViewportInline(viewport.clientWidth));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [viewport]);

  const labelledBy = scrollable ? (props['aria-labelledby'] ?? (props['aria-label'] === undefined ? captionId : undefined)) : undefined;
  const label = scrollable && !labelledBy ? props['aria-label'] : undefined;

  return (
    <TableContext value={{ defaultCaptionId, setCaptionId }}>
      <div
        className={merge(styles.root, className)}
        data-measured={viewportInline === undefined ? undefined : ''}
        style={viewportInline === undefined ? undefined : ({ '--_viewport-inline': `${viewportInline}px` } as CSSProperties)}
      >
        <ScrollArea.Root className={styles.scroll ?? ''}>
          <ScrollArea.Viewport ref={setViewport} aria-labelledby={labelledBy} aria-label={label} className={styles.viewport ?? ''}>
            <ScrollArea.Content className={styles.content ?? ''}>
              <table {...props} className={styles.table} />
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar orientation="horizontal">
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
          <ScrollArea.Scrollbar>
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
          <ScrollArea.Corner />
        </ScrollArea.Root>
      </div>
    </TableContext>
  );
}

export interface TableCaptionProps extends Omit<ComponentProps<'caption'>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * The table's name, shown above it at the start, where it stays while the table scrolls sideways.
 * It names the table and the box that scrolls it.
 */
function Caption({ className, id, children, ...props }: TableCaptionProps) {
  const table = useContext(TableContext);
  const generated = useId();
  const captionId = id ?? table?.defaultCaptionId ?? generated;
  const setCaptionId = table?.setCaptionId;
  useLayoutEffect(() => {
    setCaptionId?.(captionId);
    return () => setCaptionId?.(undefined);
  }, [setCaptionId, captionId]);

  // The text stays in view at the inline start while the table scrolls sideways under it.
  return (
    <caption {...props} id={captionId} className={merge(styles.caption, className)}>
      <span className={styles.captionText}>{children}</span>
    </caption>
  );
}

export interface TableHeaderProps extends Omit<ComponentProps<'thead'>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

export interface TableBodyProps extends Omit<ComponentProps<'tbody'>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

export interface TableFooterProps extends Omit<ComponentProps<'tfoot'>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The header row group (`thead`): its `Table.Head` cells name the columns, in caption style. */
function Header({ className, ...props }: TableHeaderProps) {
  return (
    <SectionContext value="header">
      <thead {...props} className={merge(styles.header, className)} />
    </SectionContext>
  );
}

/** The rows of data (`tbody`). A row takes the raised glass tint while the pointer is over it. */
function Body({ className, ...props }: TableBodyProps) {
  return (
    <SectionContext value="body">
      <tbody {...props} className={merge(styles.body, className)} />
    </SectionContext>
  );
}

/** The footer row group (`tfoot`), for totals or a summary, after a hairline and in a heavier weight. */
function Footer({ className, ...props }: TableFooterProps) {
  return (
    <SectionContext value="footer">
      <tfoot {...props} className={merge(styles.footer, className)} />
    </SectionContext>
  );
}

export interface TableRowProps extends Omit<ComponentProps<'tr'>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** A row (`tr`) of `Table.Head` and `Table.Cell` cells. */
function Row({ className, ...props }: TableRowProps) {
  return <tr {...props} className={merge(styles.row, className)} />;
}

export interface TableHeadProps extends Omit<ComponentProps<'th'>, 'className' | 'align' | 'scope'> {
  /**
   * Which cells this header names. Defaults to `col` in `Table.Header` (it names its column) and
   * `row` in `Table.Body` and `Table.Footer` (it names its row). Pass `colgroup` or `rowgroup` for
   * a header that spans a group.
   */
  scope?: 'col' | 'row' | 'colgroup' | 'rowgroup';
  /**
   * Inline alignment of the content. Use `end` for numbers, on the header and the cells of the
   * column alike, so digits line up (figures are tabular).
   * @default 'start'
   */
  align?: TableAlign;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A header cell (`th`) that names a column (in `Table.Header`) or a row (as the first cell of a body
 * or footer row). Its `scope` follows from where it sits.
 */
function Head({ scope, align = 'start', className, ...props }: TableHeadProps) {
  const section = useContext(SectionContext);
  return <th {...props} scope={scope ?? (section === 'header' ? 'col' : 'row')} data-align={align} className={merge(styles.head, className)} />;
}

export interface TableCellProps extends Omit<ComponentProps<'td'>, 'className' | 'align'> {
  /**
   * Inline alignment of the content. Use `end` for numbers, on the header and the cells of the
   * column alike, so digits line up (figures are tabular).
   * @default 'start'
   */
  align?: TableAlign;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** A data cell (`td`). */
function Cell({ align = 'start', className, ...props }: TableCellProps) {
  return <td {...props} data-align={align} className={merge(styles.cell, className)} />;
}

/**
 * A table's parts: `Root`, `Caption`, `Header`, `Body`, `Footer`, `Row`, `Head` and `Cell`, each the
 * matching HTML table element.
 */
export const Table = { Root, Caption, Header, Body, Footer, Row, Head, Cell };
