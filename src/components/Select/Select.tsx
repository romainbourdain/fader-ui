import { useDirection } from '@base-ui/react/direction-provider';
import { Select as BaseSelect } from '@base-ui/react/select';
import type { ComponentProps } from 'react';
import labelStyles from '../Label/Label.module.css';
import floating from '../_shared/floating.module.css';
import styles from './Select.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export type SelectRootProps<Value, Multiple extends boolean | undefined = false> = BaseSelect.Root.Props<Value, Multiple>;

/**
 * Groups one select's parts and holds its value (`value`/`defaultValue`, `onValueChange`) and open
 * state. Pass `items` (a list of `{ value, label }` or a value-to-label map) so that `Select.Value`
 * shows the chosen item's label instead of its raw value. Renders no element of its own, only the
 * hidden input that carries `name` in a form.
 */
function Root<Value, Multiple extends boolean | undefined = false>(props: SelectRootProps<Value, Multiple>) {
  return <BaseSelect.Root {...props} />;
}

export interface SelectLabelProps extends Omit<ComponentProps<typeof BaseSelect.Label>, 'className'> {
  /** Extra class names, appended after the component's own classes. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The select's visible name, drawn like `Label`. It is not a native label: a click focuses the
 * trigger without opening the list, and the trigger is named by it. Use it inside a `Field.Root`
 * too, in place of `Field.Label`, whose native label would open the list on click.
 */
function Label({ className, ...props }: SelectLabelProps) {
  return <BaseSelect.Label {...props} className={merge(`${labelStyles.root} ${styles.label}`, className)} />;
}

export type SelectTriggerSize = 'sm' | 'md' | 'lg';

export interface SelectTriggerProps extends Omit<ComponentProps<typeof BaseSelect.Trigger>, 'className'> {
  /** Height and padding of the field; the text stays body size. */
  size?: SelectTriggerSize;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The field that shows the chosen value and opens the list: inset glass with a hairline edge, like
 * `Input`. Put a `Select.Value` and a `Select.Icon` in it. Inside a Base UI field it takes the
 * field's description, disabled and invalid states.
 */
function Trigger({ size = 'md', className, ...props }: SelectTriggerProps) {
  return <BaseSelect.Trigger {...props} data-size={size} className={merge(styles.trigger, className)} />;
}

export interface SelectValueProps extends Omit<ComponentProps<typeof BaseSelect.Value>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The chosen item's label (with `items` on the root), or `placeholder` in muted text while nothing
 * is chosen. A long label is cut with an ellipsis. A function child formats the value yourself.
 */
function Value({ className, ...props }: SelectValueProps) {
  return <BaseSelect.Value {...props} className={merge(styles.value, className)} />;
}

export interface SelectIconProps extends Omit<ComponentProps<typeof BaseSelect.Icon>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** The mark at the trigger's end that says it opens a list: a chevron by default, or your own glyph as children. */
function Icon({ className, children, ...props }: SelectIconProps) {
  return (
    <BaseSelect.Icon {...props} className={merge(styles.icon, className)}>
      {children ?? (
        // Chevron drawn for fader-ui (clean-room rule 17).
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </BaseSelect.Icon>
  );
}

type PositionerProps = ComponentProps<typeof BaseSelect.Positioner>;
type PortalProps = ComponentProps<typeof BaseSelect.Portal>;

/** The positioner's placement props, forwarded as they are (its element, class and style stay ours; there is no arrow). */
type SelectPlacementProps = Pick<
  PositionerProps,
  | 'alignItemWithTrigger'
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

export interface SelectPopupProps
  extends Omit<ComponentProps<typeof BaseSelect.Popup>, 'className'>,
    SelectPlacementProps,
    Pick<PortalProps, 'container'> {
  /**
   * Whether the list overlaps the trigger so that the chosen item sits over the trigger's value
   * (Base UI's item-aligned mode, mouse only, with a fallback when there is no room). Off by default:
   * the list opens below the trigger, at least as wide as it, and the trigger stays visible.
   */
  alignItemWithTrigger?: PositionerProps['alignItemWithTrigger'];
  /** How the list lines up with the trigger along its side (default `start`). */
  align?: PositionerProps['align'];
  /** Extra class names, appended after the popup's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The list of options on floating glass. It moves to the end of `<body>` (or into `container`),
 * opens below the trigger at least as wide as it, on the floating layer (`--fader-z-floating`) with
 * `--fader-floating-gap` between them, and scrolls when it is taller than the room left in the
 * viewport. It fades and grows in, and fades out faster; under reduced motion it appears at once.
 * Put `Select.Item`, `Select.Group` and `Select.Separator` in it.
 * It takes Base UI's positioner props (`side`, `align`, `sideOffset`, `collisionPadding`, `anchor`…;
 * `sideOffset` adds to the gap) and the portal's `container`; the rest go to the popup.
 * In a right-to-left app, wrap it in Base UI's `DirectionProvider` so that `inline-start` and
 * `inline-end` sides and `start`/`end` alignment follow the reading direction.
 */
function Popup({
  alignItemWithTrigger = false,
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
  children,
  ...props
}: SelectPopupProps) {
  // As in Tooltip: Base UI resolves logical sides with its direction context, so `data-direction`
  // tells the CSS which way it did, and a right-to-left context is carried over as `dir` in <body>.
  const direction = useDirection();
  return (
    <BaseSelect.Portal container={container}>
      <BaseSelect.Positioner
        dir={direction === 'rtl' ? 'rtl' : undefined}
        data-direction={direction}
        alignItemWithTrigger={alignItemWithTrigger}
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
        className={`${floating.positioner} ${styles.positioner}`}
      >
        <BaseSelect.Popup {...props} className={merge(`${floating.popup} ${styles.popup}`, className)}>
          <BaseSelect.List className={styles.list}>{children}</BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

export interface SelectItemProps extends Omit<ComponentProps<typeof BaseSelect.Item>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * One option. Its children are its text; the chosen option shows a check at its end. The highlighted
 * option (keyboard or pointer) sits on a raised glass plate with a short marker at its leading edge.
 * `disabled` fades it and keeps it from being chosen.
 */
function Item({ className, children, ...props }: SelectItemProps) {
  return (
    <BaseSelect.Item {...props} className={merge(styles.item, className)}>
      <BaseSelect.ItemText className={styles.itemText}>{children}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator keepMounted className={styles.itemIndicator}>
        {/* Check drawn for fader-ui (clean-room rule 17), the same mark as Checkbox's. */}
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
}

export interface SelectGroupProps extends Omit<ComponentProps<typeof BaseSelect.Group>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** A set of related options under a `Select.GroupLabel`, which names the group for screen readers. */
function Group({ className, ...props }: SelectGroupProps) {
  return <BaseSelect.Group {...props} className={merge(styles.group, className)} />;
}

export interface SelectGroupLabelProps extends Omit<ComponentProps<typeof BaseSelect.GroupLabel>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** The heading of a group, in muted caption type. It cannot be highlighted or chosen. */
function GroupLabel({ className, ...props }: SelectGroupLabelProps) {
  return <BaseSelect.GroupLabel {...props} className={merge(styles.groupLabel, className)} />;
}

export interface SelectSeparatorProps extends Omit<ComponentProps<typeof BaseSelect.Separator>, 'className' | 'orientation'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** A hairline between options or groups. */
function Separator({ className, ...props }: SelectSeparatorProps) {
  return <BaseSelect.Separator {...props} className={merge(styles.separator, className)} />;
}

/**
 * A field that opens a list of options to choose one from: an inset glass trigger and a list on
 * floating glass. Built on Base UI's Select. Compose its parts:
 * `Select.Root` > (`Select.Label`, `Select.Trigger` > (`Select.Value`, `Select.Icon`),
 * `Select.Popup` > (`Select.Item`, `Select.Group` > (`Select.GroupLabel`, `Select.Item`…), `Select.Separator`)).
 * In a form field, put it in a `Field.Root` and name it with `Select.Label`; `Field.Description` and
 * `Field.Error` link to the trigger.
 */
export const Select = { Root, Label, Trigger, Value, Icon, Popup, Item, Group, GroupLabel, Separator };
