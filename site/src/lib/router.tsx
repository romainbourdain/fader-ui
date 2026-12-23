import { useEffect, useSyncExternalStore, type ComponentProps } from 'react';

/**
 * A hash router: `#/components/button` is the page, and a second `#` names a section on it
 * (`#/components/button#api`). It needs no server rewrite rules, so the docs can be hosted anywhere.
 */
export interface Route {
  path: string;
  anchor: string | undefined;
}

function parse(hash: string): Route {
  const [path = '', anchor] = hash.replace(/^#/, '').split('#');
  return { path: path || '/', anchor: anchor || undefined };
}

let cached: { hash: string; route: Route } | undefined;
function snapshot(): Route {
  const hash = window.location.hash;
  if (cached?.hash !== hash) cached = { hash, route: parse(hash) };
  return cached.route;
}

function subscribe(listener: () => void) {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
}

export function useRoute(): Route {
  return useSyncExternalStore(subscribe, snapshot);
}

export const hrefFor = (path: string, anchor?: string) => `#${path}${anchor ? `#${anchor}` : ''}`;

/** Scrolls to a section of the current page, or to the top when there is none. */
export function scrollToAnchor(anchor: string | undefined) {
  if (!anchor) {
    window.scrollTo({ top: 0 });
    return;
  }
  document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
}

/** After each navigation, moves to the section in the URL (or the top) once the page has rendered. */
export function useScrollOnNavigate(route: Route) {
  useEffect(() => {
    scrollToAnchor(route.anchor);
  }, [route.path, route.anchor]);
}

export interface LinkProps extends Omit<ComponentProps<'a'>, 'href'> {
  to: string;
  anchor?: string;
}

export function Link({ to, anchor, onClick, ...props }: LinkProps) {
  const route = useRoute();
  return (
    <a
      {...props}
      href={hrefFor(to, anchor)}
      onClick={(event) => {
        onClick?.(event);
        // Clicking the link of the section already in the URL fires no hashchange, so scroll by hand.
        if (!event.defaultPrevented && route.path === to && route.anchor === anchor) scrollToAnchor(anchor);
      }}
    />
  );
}
