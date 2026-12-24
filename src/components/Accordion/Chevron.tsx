/**
 * The disclosure chevron, pointing down; the trigger's CSS turns it when its panel is open. Shared by
 * Accordion, Collapsible and NavigationMenu, not exported from the package. Drawn for fader-ui (clean-room rule 17,
 * ATTRIBUTION.md). It takes the text colour and is hidden from assistive technology.
 */
export function Chevron({ className }: { className?: string | undefined }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
