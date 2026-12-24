import { Combobox as BaseCombobox } from '@base-ui/react/combobox';
import { useDirection } from '@base-ui/react/direction-provider';
import type { ComponentProps } from 'react';
import floating from '../_shared/floating.module.css';
import styles from './Combobox.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export type ComboboxRootProps<Value, Multiple extends boolean | undefined = false, Item = Value> = BaseCombobox.Root.Props<Value, Multiple, Item>;

/**
 * Groups one combobox's parts and holds its chosen value (`value`/`defaultValue`, `onValueChange`),
 * the typed text (`inputValue`/`defaultInputValue`) and the open state. Pass `items` so that the list
 * filters as the user types and `Combobox.Empty` knows when nothing matches; items shaped
 * `{ value, label }` show their label in the field. Renders no element of its own, only the hidden
 * input that carries `name` in a form.
 */
function Root<Value, Multiple extends boolean | undefined = false, Item = Value>(props: ComboboxRootProps<Value, Multiple, Item>) {
  return <BaseCombobox.Root {...props} />;
}

export type ComboboxInputGroupSize = 'sm' | 'md' | 'lg';

export interface ComboboxInputGroupProps extends Omit<ComponentProps<typeof BaseCombobox.InputGroup>, 'className'> {
  /** Height and padding of the field; the text stays body size. */
  size?: ComboboxInputGroupSize;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The field: inset glass with a hairline edge, like `Input`, that holds the `Combobox.Input` and, at
 * its end, the `Combobox.Clear` and `Combobox.Trigger` buttons. The list opens under it, at least as
 * wide as it. It shows the focus ring while the input is focused, and takes a Base UI field's
 * disabled, read-only and invalid states.
 */
function InputGroup({ size = 'md', className, ...props }: ComboboxInputGroupProps) {
  return <BaseCombobox.InputGroup {...props} data-size={size} className={merge(styles.inputGroup, className)} />;
}

export interface ComboboxInputProps extends Omit<ComponentProps<typeof BaseCombobox.Input>, 'className' | 'size'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The text box the user types in to filter the list; it shows the chosen item's label once one is
 * chosen. Put it in a `Combobox.InputGroup`, which draws the field around it. Name it with a
 * `Field.Label` in a `Field.Root`, a `Label` linked with `htmlFor`, or an `aria-label`.
 */
function Input({ className, ...props }: ComboboxInputProps) {
  return <BaseCombobox.Input {...props} className={merge(styles.input, className)} />;
}

export interface ComboboxClearProps extends Omit<ComponentProps<typeof BaseCombobox.Clear>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A small round button at the field's end that empties the text and the choice. It shows only while
 * there is something to clear. It is named "Clear" by default: pass `aria-label` to translate it.
 * A cross by default, or your own glyph as children.
 */
function Clear({ className, children, 'aria-label': ariaLabel = 'Clear', ...props }: ComboboxClearProps) {
  return (
    <BaseCombobox.Clear {...props} aria-label={ariaLabel} className={merge(styles.clear, className)}>
      {children ?? (
        // Cross drawn for fader-ui (clean-room rule 17).
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M4.5 4.5l7 7m0-7l-7 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      )}
    </BaseCombobox.Clear>
  );
}

export interface ComboboxTriggerProps extends Omit<ComponentProps<typeof BaseCombobox.Trigger>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A small round button at the field's end that opens or closes the full list. In a field, the
 * field's label names it; otherwise it is named "Show options": pass `aria-label` to translate it.
 * A chevron by default, or your own glyph as children.
 */
function Trigger({ className, children, 'aria-label': ariaLabel = 'Show options', ...props }: ComboboxTriggerProps) {
  return (
    <BaseCombobox.Trigger {...props} aria-label={ariaLabel} className={merge(styles.trigger, className)}>
      {children ?? (
        // Chevron drawn for fader-ui (clean-room rule 17), the same mark as Select's.
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </BaseCombobox.Trigger>
  );
}

type PositionerProps = ComponentProps<typeof BaseCombobox.Positioner>;
type PortalProps = ComponentProps<typeof BaseCombobox.Portal>;

/** The positioner's placement props, forwarded as they are (its element, class and style stay ours; there is no arrow). */
type ComboboxPlacementProps = Pick<
  PositionerProps,
  | 'disableAnchorTracking'
  | 'side'
  | 'align'
  | 'sideOffset'
  | 'alignOffset'
  | 'anchor'
  | 'collisionAvoidance'
  | 'collisionBoundary'
  | 'collisionPadding'
  | 'sticky'
  | 'positionMethod'
>;

export interface ComboboxPopupProps
  extends Omit<ComponentProps<typeof BaseCombobox.Popup>, 'className'>,
    ComboboxPlacementProps,
    Pick<PortalProps, 'container'> {
  /** How the list lines up with the field along its side (default `start`). */
  align?: PositionerProps['align'];
  /** Extra class names, appended after the popup's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The floating glass that holds the list. It moves to the end of `<body>` (or into `container`),
 * opens below the field at least as wide as it, on the floating layer (`--fader-z-floating`) with
 * `--fader-floating-gap` between them, and never grows past the room left in the viewport. It fades
 * and grows in, and fades out faster; under reduced motion it appears at once.
 * Put a `Combobox.Empty` and a `Combobox.List` in it: without `Combobox.Empty`, a search with no
 * match leaves an empty strip of glass open.
 * It takes Base UI's positioner props (`side`, `align`, `sideOffset`, `collisionPadding`, `anchor`…;
 * `sideOffset` adds to the gap) and the portal's `container`; the rest go to the popup.
 * In a right-to-left app, wrap it in Base UI's `DirectionProvider` so that `inline-start` and
 * `inline-end` sides and `start`/`end` alignment follow the reading direction.
 */
function Popup({
  disableAnchorTracking,
  side,
  align = 'start',
  sideOffset,
  alignOffset,
  anchor,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding,
  sticky,
  positionMethod,
  container,
  className,
  ...props
}: ComboboxPopupProps) {
  // As in Select: Base UI resolves logical sides with its direction context, so `data-direction`
  // tells the CSS which way it did, and a right-to-left context is carried over as `dir` in <body>.
  const direction = useDirection();
  return (
    <BaseCombobox.Portal container={container}>
      <BaseCombobox.Positioner
        dir={direction === 'rtl' ? 'rtl' : undefined}
        data-direction={direction}
        disableAnchorTracking={disableAnchorTracking}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionAvoidance={collisionAvoidance}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        sticky={sticky}
        positionMethod={positionMethod}
        className={floating.positioner}
      >
        <BaseCombobox.Popup {...props} className={merge(`${floating.popup} ${styles.popup}`, className)} />
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
}

export interface ComboboxEmptyProps extends Omit<ComponentProps<typeof BaseCombobox.Empty>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The message shown, in muted text, when no item matches what was typed (it needs `items` on the
 * root). It stays in the page while the list has matches, empty and without room, so that screen
 * readers announce the message when it appears.
 */
function Empty({ className, ...props }: ComboboxEmptyProps) {
  return <BaseCombobox.Empty {...props} className={merge(styles.empty, className)} />;
}

export interface ComboboxListProps extends Omit<ComponentProps<typeof BaseCombobox.List>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The list of items, which scrolls inside the glass when it is taller than the room left. With
 * `items` on the root, pass a function child that renders one item (or group) and Base UI calls it
 * for each match; otherwise, write the items as children.
 */
function List({ className, ...props }: ComboboxListProps) {
  return <BaseCombobox.List {...props} className={merge(styles.list, className)} />;
}

export interface ComboboxItemProps extends Omit<ComponentProps<typeof BaseCombobox.Item>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * One item. Its children are its text; the chosen item shows a check at its end. The highlighted item
 * (keyboard or pointer) sits on a raised glass plate with a short marker at its leading edge.
 * `disabled` fades it and keeps it from being chosen.
 */
function Item({ className, children, ...props }: ComboboxItemProps) {
  return (
    <BaseCombobox.Item {...props} className={merge(styles.item, className)}>
      <span className={styles.itemText}>{children}</span>
      <BaseCombobox.ItemIndicator keepMounted className={styles.itemIndicator}>
        {/* Check drawn for fader-ui (clean-room rule 17), the same mark as Select's and Checkbox's. */}
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </BaseCombobox.ItemIndicator>
    </BaseCombobox.Item>
  );
}

export interface ComboboxGroupProps extends Omit<ComponentProps<typeof BaseCombobox.Group>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A set of related items under a `Combobox.GroupLabel`, which names the group for screen readers.
 * With grouped `items` on the root, pass the group's own `items` and render them with a
 * `Combobox.Collection`.
 */
function Group({ className, ...props }: ComboboxGroupProps) {
  return <BaseCombobox.Group {...props} className={merge(styles.group, className)} />;
}

export interface ComboboxGroupLabelProps extends Omit<ComponentProps<typeof BaseCombobox.GroupLabel>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** The heading of a group, in muted caption type. It cannot be highlighted or chosen. */
function GroupLabel({ className, ...props }: ComboboxGroupLabelProps) {
  return <BaseCombobox.GroupLabel {...props} className={merge(styles.groupLabel, className)} />;
}

export type ComboboxCollectionProps = ComponentProps<typeof BaseCombobox.Collection>;

/** Renders the matching items of the `Combobox.Group` it sits in, one function call per item. It draws no element of its own. */
function Collection(props: ComboboxCollectionProps) {
  return <BaseCombobox.Collection {...props} />;
}

export interface ComboboxSeparatorProps extends Omit<ComponentProps<typeof BaseCombobox.Separator>, 'className' | 'orientation'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** A hairline between items or groups. */
function Separator({ className, ...props }: ComboboxSeparatorProps) {
  return <BaseCombobox.Separator {...props} className={merge(styles.separator, className)} />;
}

/**
 * A text field with a list that narrows as the user types, to choose one item: an inset glass field
 * and a list on floating glass. Built on Base UI's Combobox. Compose its parts:
 * `Combobox.Root` > (`Combobox.InputGroup` > (`Combobox.Input`, `Combobox.Clear`, `Combobox.Trigger`),
 * `Combobox.Popup` > (`Combobox.Empty`, `Combobox.List` > (`Combobox.Item`, `Combobox.Group` >
 * (`Combobox.GroupLabel`, `Combobox.Collection`), `Combobox.Separator`))).
 * In a form field, put it in a `Field.Root` and name it with `Field.Label`; `Field.Description` and
 * `Field.Error` link to the input.
 */
export const Combobox = { Root, InputGroup, Input, Clear, Trigger, Popup, Empty, List, Item, Group, GroupLabel, Collection, Separator };
