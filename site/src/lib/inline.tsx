import { Fragment, type ReactNode } from 'react';

/** Renders `text` with `backtick` spans as inline code. TSDoc comments use them for values and props. */
export function Inline({ children }: { children: string }): ReactNode {
  return children.split('`').map((part, index) => (index % 2 === 1 ? <code key={index}>{part}</code> : <Fragment key={index}>{part}</Fragment>));
}
