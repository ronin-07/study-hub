const icons = {
  success: <><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>,
  error: <><circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4v.1"/></>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/></>,
  warning: <><path d="M12 3 22 20H2L12 3Zm0 6v5m0 3v.1"/></>,
  offline: <><path d="M3 9a15 15 0 0 1 18 0M6 13a10 10 0 0 1 12 0m-9 4a5 5 0 0 1 6 0M12 21v.1M3 3l18 18"/></>,
  sync: <><path d="M4 10a8 8 0 0 1 14-4l2 2m0-5v5h-5M20 14a8 8 0 0 1-14 4l-2-2m0 5v-5h5"/></>,
  file: <><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/></>,
  achievement: <><path d="M8 3h8v8a4 4 0 0 1-8 0Zm0 2H4v3a5 5 0 0 0 4 5m8-8h4v3a5 5 0 0 1-4 5m-4 2v5m-4 0h8"/></>,
};

export type NotificationIconName = keyof typeof icons;

export function NotificationIcon({ name }: { name: NotificationIconName }) {
  return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{icons[name]}</svg>;
}
