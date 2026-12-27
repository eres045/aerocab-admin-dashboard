import { Menu } from 'lucide-react';
import { NavPageId } from '../../types/navigation';
import { SearchInput } from '../ui/SearchInput';
import { ThemeToggle } from '../ui/ThemeToggle';
import { AdminMenu } from './AdminMenu';
import { NotificationsPopover } from './NotificationsPopover';

interface TopHeaderProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onOpenMobileMenu: () => void;
  onNavigate: (page: NavPageId) => void;
  onOpenPalette: () => void;
}

export function TopHeader({
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  onNavigate,
  onOpenPalette,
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

        <div className="flex w-full max-w-md items-center gap-2">
          <SearchInput
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Search bookings, drivers, users..."
            shortcut="⌘K"
            className="w-full"
          />
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden shrink-0 rounded-xl border border-subtle bg-obsidian-800/80 px-2.5 py-2 text-[11px] font-medium text-slate-400 transition-colors hover:border-violet-500/40 hover:text-white xl:inline-flex"
          >
            Jump
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <ThemeToggle />

        <NotificationsPopover />

        <div className="hidden items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 sm:inline-flex">
          <span className="relative flex h-2 w-2">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-xs font-semibold text-emerald-400">Live</span>
        </div>

        <AdminMenu onNavigate={onNavigate} />
      </div>
    </header>
  );
}
