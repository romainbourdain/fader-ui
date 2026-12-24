import { Avatar, HoverCard } from 'fader-ui';

// A portrait drawn for these docs, as a data URL. In an app, this is the URL of the person’s picture.
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#e7c6a1"/><circle cx="32" cy="26" r="12" fill="#f1d2b6"/><path d="M10 64c2-14 11-21 22-21s20 7 22 21z" fill="#2f5d58"/></svg>',
)}`;

export default function HoverCardDefault() {
  return (
    <p style={{ margin: 0 }}>
      The strings were tracked by{' '}
      <HoverCard.Root>
        <HoverCard.Trigger href="#ada">Ada Lindqvist</HoverCard.Trigger>
        <HoverCard.Portal>
          <HoverCard.Positioner>
            <HoverCard.Popup>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Avatar.Root size="lg">
                  {/* The name is written beside the picture, so the image's alt is empty. */}
                  <Avatar.Image src={portrait} alt="" />
                  <Avatar.Fallback aria-hidden="true">AL</Avatar.Fallback>
                </Avatar.Root>
                <div>
                  <strong style={{ display: 'block' }}>Ada Lindqvist</strong>
                  <p style={{ margin: 0, color: 'var(--fader-color-text-muted)' }}>@ada · Stockholm</p>
                </div>
              </div>
              <p style={{ margin: 0 }}>Mix engineer. Records strings in small rooms and keeps the noise of the bows in.</p>
            </HoverCard.Popup>
          </HoverCard.Positioner>
        </HoverCard.Portal>
      </HoverCard.Root>{' '}
      in a single afternoon.
    </p>
  );
}
