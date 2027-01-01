import { Avatar, Badge, Button, Kbd, Led, ScrollArea, Tabs, Toast } from 'fader-ui';
import { useCallback, useEffect, useEffectEvent, useRef, useState, useSyncExternalStore, type ComponentType } from 'react';
import type { DemoMeta } from '../registry.ts';
import { AudioIcon, BellIcon, BrandMark, DangerIcon, KeysIcon, PaletteIcon, ProfileIcon } from './icons.tsx';
import { countChanges, defaults, initials, validate, type Errors, type ProfileField, type Settings } from './model.ts';
import { AppearanceSection, AudioSection, DangerSection, NotificationsSection, ProfileSection, ShortcutsSection, type SetSetting } from './sections.tsx';
import './settings.css';

export const meta: DemoMeta = {
  title: 'Settings',
  description: 'The settings of a fictional music workstation: profile, audio devices, notifications, appearance, shortcuts and a danger zone.',
  order: 4,
};

/** Whether a media query matches, kept up to date. */
function useMedia(query: string): boolean {
  const subscribe = useCallback(
    (listener: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
}

type Section = 'profile' | 'audio' | 'notifications' | 'appearance' | 'shortcuts' | 'danger';

const sections: { value: Section; label: string; Icon: ComponentType }[] = [
  { value: 'profile', label: 'Profile', Icon: ProfileIcon },
  { value: 'audio', label: 'Audio', Icon: AudioIcon },
  { value: 'notifications', label: 'Notifications', Icon: BellIcon },
  { value: 'appearance', label: 'Appearance', Icon: PaletteIcon },
  { value: 'shortcuts', label: 'Shortcuts', Icon: KeysIcon },
  { value: 'danger', label: 'Danger zone', Icon: DangerIcon },
];

const fieldIds: Record<ProfileField, string> = {
  name: 'tm-field-name',
  handle: 'tm-field-handle',
  email: 'tm-field-email',
  bio: 'tm-field-bio',
};

function Toasts() {
  const { toasts } = Toast.useManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Title />
      <Toast.Description />
      <Toast.Close />
    </Toast.Root>
  ));
}

function SettingsPage() {
  const { add } = Toast.useManager();
  const [saved, setSaved] = useState<Settings>(defaults);
  const [draft, setDraft] = useState<Settings>(defaults);
  const [section, setSection] = useState<Section>('profile');
  const [left, setLeft] = useState<Partial<Record<ProfileField, boolean>>>({});
  const [tried, setTried] = useState(false);
  const wide = useMedia('(min-width: 60rem)');
  const reducedMotion = useMedia('(prefers-reduced-motion: reduce)');
  const [deletion, setDeletion] = useState<string | null>(null);

  const set: SetSetting = useCallback((key, value) => setDraft((current) => ({ ...current, [key]: value })), []);
  const changes = countChanges(draft, saved);
  const errors = validate(draft);
  const shown: Errors = Object.fromEntries(Object.entries(errors).filter(([field]) => tried || left[field as ProfileField]));
  const focusAfterSwitch = useRef<string | null>(null);

  const save = () => {
    const invalid = (Object.keys(fieldIds) as ProfileField[]).filter((field) => errors[field]);
    if (invalid.length > 0) {
      setTried(true);
      setSection('profile');
      focusAfterSwitch.current = fieldIds[invalid[0] as ProfileField];
      add({
        type: 'danger',
        title: invalid.length === 1 ? 'One profile field needs a fix' : `${invalid.length} profile fields need a fix`,
        description: 'Nothing was saved. The first one is selected for you.',
      });
      return;
    }
    if (changes === 0) return;
    setSaved(draft);
    setTried(false);
    setLeft({});
    add({
      type: 'success',
      title: 'Settings saved',
      description: changes === 1 ? '1 change is now in effect.' : `${changes} changes are now in effect.`,
    });
  };

  const discard = () => {
    setDraft(saved);
    setTried(false);
    setLeft({});
  };

  // After a failed save switches to the profile, move the focus to the first field to fix.
  useEffect(() => {
    const id = focusAfterSwitch.current;
    if (section !== 'profile' || !id) return undefined;
    // A frame later, once the tabs have settled their own focus handling.
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.focus();
      focusAfterSwitch.current = null;
    });
    return () => cancelAnimationFrame(frame);
  });

  // ⌘S / Ctrl+S saves, as listed under Shortcuts.
  const onSaveKey = useEffectEvent(save);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 's') {
        // The browser's own "Save page" never opens here; inside an open dialog the page behind is inert, so nothing saves.
        event.preventDefault();
        if (event.target instanceof Element && event.target.closest('[role="dialog"], [role="alertdialog"]')) return;
        onSaveKey();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const list = (
    <Tabs.List aria-label="Settings sections" className="tm-tabs">
      {sections.map(({ value, label, Icon }) => (
        <Tabs.Tab key={value} value={value} data-section={value}>
          <Icon />
          {label}
          {value === 'profile' && Object.keys(shown).length > 0 && <span className="tm-tab-flag">needs a fix</span>}
        </Tabs.Tab>
      ))}
    </Tabs.List>
  );

  const props = { settings: draft, set };

  return (
    <div className="tm-settings" data-accent={draft.accent}>
      <header className="tm-appbar">
        <span className="tm-brand">
          <BrandMark />
          Tinmoth
        </span>
        <span className="tm-user">
          <Avatar.Root size="sm" tone={saved.accent}>
            <Avatar.Fallback aria-hidden="true">{initials(saved.name)}</Avatar.Fallback>
          </Avatar.Root>
          <span className="tm-user-name">{saved.name || 'Your account'}</span>
        </span>
      </header>

      <main id="main" tabIndex={-1} className="tm-main">
        <div className="tm-intro">
          <h1>Settings</h1>
          <p>Changes wait in the bar at the bottom until you save them.</p>
        </div>

        <Tabs.Root value={section} onValueChange={(value) => setSection(value as Section)} orientation={wide ? 'vertical' : 'horizontal'} className="tm-layout">
          {wide ? (
            <div className="tm-nav">{list}</div>
          ) : (
            <ScrollArea.Root className="tm-nav">
              <ScrollArea.Viewport aria-label="Settings sections, scroll sideways for more">
                <ScrollArea.Content>{list}</ScrollArea.Content>
              </ScrollArea.Viewport>
              <ScrollArea.Scrollbar orientation="horizontal">
                <ScrollArea.Thumb />
              </ScrollArea.Scrollbar>
            </ScrollArea.Root>
          )}

          <Tabs.Panel value="profile" className="tm-panel" aria-labelledby="tm-profile-title">
            <ProfileSection {...props} errors={shown} onLeave={(field) => setLeft((current) => ({ ...current, [field]: true }))} />
          </Tabs.Panel>
          <Tabs.Panel value="audio" className="tm-panel" aria-labelledby="tm-audio-title">
            <AudioSection {...props} reducedMotion={reducedMotion} />
          </Tabs.Panel>
          <Tabs.Panel value="notifications" className="tm-panel" aria-labelledby="tm-notifications-title">
            <NotificationsSection {...props} />
          </Tabs.Panel>
          <Tabs.Panel value="appearance" className="tm-panel" aria-labelledby="tm-appearance-title">
            <AppearanceSection {...props} />
          </Tabs.Panel>
          <Tabs.Panel value="shortcuts" className="tm-panel" aria-labelledby="tm-shortcuts-title">
            <ShortcutsSection {...props} />
          </Tabs.Panel>
          <Tabs.Panel value="danger" className="tm-panel" aria-labelledby="tm-danger-title">
            <DangerSection handle={saved.handle} deletion={deletion} setDeletion={setDeletion} onReset={() => setDraft(defaults)} />
          </Tabs.Panel>
        </Tabs.Root>

        <section className="tm-savebar" aria-label="Unsaved changes" data-dirty={changes > 0 ? '' : undefined}>
          <p className="tm-savebar-status" role="status">
            <Led lit tone={changes > 0 ? 'warning' : 'success'} />
            {changes > 0 ? (
              <>
                <span>Unsaved changes</span>
                <Badge tone="warning">
                  {changes}
                  <span className="docs-sr-only">{changes === 1 ? ' change' : ' changes'}</span>
                </Badge>
              </>
            ) : (
              <span>All changes saved</span>
            )}
          </p>
          <div className="tm-savebar-actions">
            <span className="tm-savebar-hint" aria-hidden="true">
              <Kbd>{draft.keymap === 'mac' ? '⌘' : 'Ctrl'}</Kbd>
              <Kbd>S</Kbd>
            </span>
            <Button variant="ghost" onClick={discard} disabled={changes === 0}>
              Discard
            </Button>
            <Button variant="primary" onClick={save} disabled={changes === 0}>
              Save changes
            </Button>
          </div>
        </section>
      </main>

      <footer className="tm-footer">
        <p>Tinmoth 4.2 is made up for this fader-ui demo: nothing on this page leaves your browser.</p>
      </footer>

      {/* Inside the page (not portalled), so the page's styles can place it under the demo bar. */}
      <Toast.Viewport placement="top-end" className="tm-toasts">
        <Toasts />
      </Toast.Viewport>
    </div>
  );
}

export default function SettingsDemo() {
  return (
    <Toast.Provider>
      <SettingsPage />
    </Toast.Provider>
  );
}
