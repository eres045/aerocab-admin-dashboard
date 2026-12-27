import { Bell, ChevronDown, Menu } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { SearchInput } from '../ui/SearchInput';
import { ThemeToggle } from '../ui/ThemeToggle';

interface TopHeaderProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onOpenMobileMenu: () => void;
  onOpenNotifications: () => void;
}

export function TopHeader({
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  onOpenNotifications,
}: TopHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between gap-3 border-b border-subtle bg-obsidian-950/75 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-subtle bg-obsidian-800 text-slate-300 transition-colors hover:bg-obsidian-750 hover:text-white lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <SearchInput
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Search bookings, drivers, users..."
          shortcut="⌘K"
          className="w-full max-w-md"
        />
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <ThemeToggle />

        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-subtle bg-obsidian-800/80 text-slate-300 transition-colors hover:border-white/15 hover:text-white"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-obsidian-800" />
        </button>

        <div className="hidden items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 sm:inline-flex">
          <span className="relative flex h-2 w-2">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-xs font-semibold text-emerald-400">Live</span>
        </div>

        <button
          type="button"
          className="flex items-center gap-1.5 rounded-full border border-subtle bg-obsidian-800/80 p-1 pr-2 transition-colors hover:border-white/15"
        >
          <Avatar initials="A" gradient="from-slate-600 to-slate-700" size="sm" />
          <ChevronDown className="hidden h-3.5 w-3.5 text-slate-400 sm:block" />
        </button>
      </div>
    </header>
  );
}
