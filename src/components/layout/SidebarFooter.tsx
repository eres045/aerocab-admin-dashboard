import { LogOut } from 'lucide-react';
import { Avatar } from '../ui/Avatar';

interface SidebarFooterProps {
  onLogout?: () => void;
}

export function SidebarFooter({ onLogout }: SidebarFooterProps) {
  return (
    <div className="flex items-center justify-between gap-2.5 border-t border-subtle px-2 pt-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <Avatar initials="A" gradient="from-slate-600 to-slate-700" size="md" />
        <div className="min-w-0">
          <div className="truncate text-xs font-semibold text-white">Admin</div>
          <div className="whitespace-nowrap text-[10.5px] text-slate-400">
            admin@aerocab.app
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={onLogout}
        title="Sign out"
        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
      >
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  );
}
