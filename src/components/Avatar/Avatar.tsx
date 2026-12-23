import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import type { ComponentProps } from 'react';
import styles from './Avatar.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export type AvatarSize = 'sm' | 'md' | 'lg';
export type AvatarTone = 'neutral' | 'teal' | 'coral' | 'orange' | 'lilac';

export interface AvatarRootProps extends Omit<ComponentProps<typeof BaseAvatar.Root>, 'className'> {
  /**
   * The diameter. `sm` and `md` match the heights of small and medium controls, so an avatar lines up
   * with buttons in a row; `lg` is for a profile header.
   */
  size?: AvatarSize;
  /**
   * The surface behind the fallback. `neutral` is inset glass with text in the chrome colour; an accent
   * (`teal`, `coral`, `orange`, `lilac`) is a tinted plate with text in that colour's shade, to tell people
   * apart. The image, once loaded, covers it. The colour is never the only cue: the initials say who it is.
   */
  tone?: AvatarTone;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** The round glass inset that holds the image or, until the image has loaded, the fallback. */
function Root({ size = 'md', tone = 'neutral', className, ...props }: AvatarRootProps) {
  return <BaseAvatar.Root {...props} data-size={size} data-tone={tone} className={merge(styles.root, className)} />;
}

export interface AvatarImageProps extends Omit<ComponentProps<typeof BaseAvatar.Image>, 'className' | 'alt'> {
  /**
   * The person's name, read by screen readers. Use `""` when the name is written next to the avatar,
   * so it is not read twice.
   */
  alt: string;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The picture, cropped to the circle. Base UI loads it first and mounts it only once it has loaded; until
 * then, and if it fails, the fallback shows. With `keepMounted` (for `loading="lazy"` or an image component)
 * the element stays in the page and loads in place, hidden until it has loaded. With server rendering it is
 * hidden only once the page has hydrated, so until then a broken image can show over the fallback.
 */
function Image({ className, ...props }: AvatarImageProps) {
  return <BaseAvatar.Image {...props} className={merge(styles.image, className)} />;
}

export interface AvatarFallbackProps extends Omit<ComponentProps<typeof BaseAvatar.Fallback>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * What shows while there is no image: one or two initials, or a glyph (an `svg`, sized to the circle).
 * It shows while the image loads, when it fails and when there is none; `delay` (ms) holds it back, so a
 * fast image does not flash the initials first.
 *
 * Screen readers read the initials as they are. When the name is not written next to the avatar, give
 * the fallback `role="img"` and an `aria-label` with the full name (the same as the image's `alt`).
 */
function Fallback({ className, ...props }: AvatarFallbackProps) {
  return <BaseAvatar.Fallback {...props} className={merge(styles.fallback, className)} />;
}

/**
 * A person's picture in a round glass inset, or their initials when there is no picture. It is not
 * interactive; wrap it in a link or a button to make it one. Built on Base UI's Avatar, which tracks the
 * image's loading status. Compose its parts: `Avatar.Root` > (`Avatar.Image`, `Avatar.Fallback`).
 */
export const Avatar = { Root, Image, Fallback };
