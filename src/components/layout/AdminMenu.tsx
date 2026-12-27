import {
  BarChart3,
  ChevronDown,
  LogOut,
  Moon,
  Send,
  Settings,
  Sun,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { NavPageId } from '../../types/navigation';
import { Avatar } from '../ui/Avatar';

interface AdminMenuProps {
  onNavigate: (page: NavPageId) => void;
}

export function AdminMenu({ onNavigate }: AdminMenuProps) {
  const [open, setOpen] = useState(false);
  const { admin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const isDark = theme === 'dark';
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const go = (page: NavPageId) => {
    onNavigate(page);
    setOpen(false);
  };

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-1.5 rounded-full border border-subtle bg-obsidian-800/80 p-1 pr-2 transition-colors hover:border-violet-500/40"
      >
        <Avatar initials="A" gradient="from-slate-600 to-slate-700" size="sm" />
        <ChevronDown
          className={`hidden h-3.5 w-3.5 text-slate-400 transition-transform duration-150 sm:block ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-subtle bg-obsidian-800 p-1.5 shadow-2xl backdrop-blur-xl"
        >
          <div className="border-b border-subtle px-3 py-2.5">
            <div className="text-xs font-semibold text-white">{admin.name}</div>
            <div className="text-[11px] text-slate-400">{admin.email}</div>
            <span className="mt-1.5 inline-flex rounded-full border border-violet-500/25 bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold text-violet-300">
              {admin.role}
            </span>
          </div>

          <div className="py-1">
            <button
              type="button"
              role="menuitem"
              onClick={() => go('dispatch')}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <Send className="h-3.5 w-3.5" />
              Live Dispatch
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => go('analytics')}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <BarChart3 className="h-3.5 w-3.5" />
              Analytics
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => go('settings')}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <Settings className="h-3.5 w-3.5" />
              Settings
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                toggleTheme();
                setOpen(false);
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {isDark ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-violet-300" />
              )}
              {isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            </button>
          </div>

          <div className="border-t border-subtle pt-1">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                logout();
                showToast('Signed out', 'info');
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/15"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
