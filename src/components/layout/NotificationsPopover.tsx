import { Bell, CheckCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface NotificationItem {
  id: string;
  title: string;
  time: string;
  read: boolean;
}

export function NotificationsPopover() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<NotificationItem[]>([]);
  const ref = useRef<HTMLDivElement | null>(null);

  const unreadCount = items.filter((i) => !i.read).length;

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) {
      document.addEventListener('mousedown', onOutside);
      document.addEventListener('keydown', onEsc);
    }
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  const markAllRead = () => {
    setItems((prev) => prev.map((i) => ({ ...i, read: true })));
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
        aria-expanded={open}
        className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-subtle bg-obsidian-800/80 text-slate-300 transition-colors hover:border-violet-500/40 hover:text-white"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-obsidian-800" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-subtle bg-obsidian-800 shadow-2xl backdrop-blur-xl sm:w-80">
          <div className="flex items-center justify-between border-b border-subtle px-4 py-3">
            <h3 className="text-xs font-semibold text-white">
              Notifications {unreadCount > 0 ? `(${unreadCount})` : ''}
            </h3>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-violet-300 hover:underline"
              >
                <CheckCheck className="h-3 w-3" />
                Mark all read
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                <Bell className="h-4 w-4" />
              </div>
              <p className="text-xs font-semibold text-white">
                You&apos;re all caught up
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Ride alerts, KYC updates, and SOS notifications will appear here.
              </p>
            </div>
          ) : (
            <div className="max-h-64 divide-y divide-white/[0.05] overflow-y-auto">
              {items.map((item) => (
                <div key={item.id} className="px-4 py-3 text-xs">
                  <div className="font-medium text-white">{item.title}</div>
                  <div className="mt-0.5 text-[10.5px] text-slate-400">
                    {item.time}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
