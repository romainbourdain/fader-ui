import type { ReactNode } from 'react';
import { Inline } from '../lib/inline.tsx';

/** Page copy is either JSX or a string where `backticks` mean inline code. */
export function Rich({ children }: { children: ReactNode }) {
  return typeof children === 'string' ? <Inline>{children}</Inline> : children;
}
