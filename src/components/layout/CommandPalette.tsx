import {
  ArrowRight,
  Car,
  Moon,
  Navigation,
  Search,
  Sun,
  UserPlus,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { NAV_ITEMS } from '../../data/navigation';
import { NavPageId } from '../../types/navigation';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: NavPageId) => void;
  onOpenAssignRide: () => void;
  onOpenAddDriver: () => void;
  onOpenAddVehicle: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onOpenAssignRide,
  onOpenAddDriver,
  onOpenAddVehicle,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  const actions = useMemo(
    () => [
      {
        label: 'Assign Ride',
        group: 'Quick Actions',
        icon: Navigation,
        run: () => onOpenAssignRide(),
      },
      {
        label: 'Add Driver',
        group: 'Quick Actions',
        icon: UserPlus,
        run: () => onOpenAddDriver(),
      },
      {
        label: 'Add Vehicle',
        group: 'Quick Actions',
        icon: Car,
        run: () => onOpenAddVehicle(),
      },
      {
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        group: 'Quick Actions',
        icon: isDark ? Sun : Moon,
        run: () => toggleTheme(),
      },
    ],
    [isDark, onOpenAddDriver, onOpenAddVehicle, onOpenAssignRide, toggleTheme]
  );

  const q = query.trim().toLowerCase();
  const filteredPages = NAV_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(q)
  );
  const filteredActions = actions.filter((a) =>
    a.label.toLowerCase().includes(q)
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[14vh]">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-subtle bg-obsidian-800 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-subtle px-4 py-3">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page or run an action..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-400 outline-none"
          />
          <kbd className="rounded-md border border-subtle px-1.5 py-0.5 text-[10px] text-slate-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filteredActions.length > 0 && (
            <div className="mb-2">
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Quick Actions
              </div>
              {filteredActions.map((a) => {
                const Icon = a.icon;
                return (
                  <button
                    key={a.label}
                    type="button"
                    onClick={() => {
                      a.run();
                      onClose();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-violet-500/15 hover:text-violet-300"
                  >
                    <Icon className="h-4 w-4 text-slate-400" />
                    <span>{a.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {filteredPages.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Pages
              </div>
              {filteredPages.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onNavigate(p.id);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <span>{p.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                </button>
              ))}
            </div>
          )}

          {filteredPages.length === 0 && filteredActions.length === 0 && (
            <p className="py-8 text-center text-xs text-slate-400">
              No matching pages or actions.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
