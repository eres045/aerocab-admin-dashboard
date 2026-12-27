import { LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Avatar } from '../ui/Avatar';

export function SidebarFooter() {
  const { admin, logout } = useAuth();
  const { showToast } = useToast();

  const handleLogout = () => {
    logout();
    showToast('Signed out', 'info');
  };

  return (
    <div className="flex items-center justify-between gap-2.5 border-t border-subtle px-2 pt-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <Avatar initials="A" gradient="from-slate-600 to-slate-700" size="md" />
        <div className="min-w-0">
          <div className="truncate text-xs font-semibold text-white">
            {admin.name}
          </div>
          <div className="whitespace-nowrap text-[10.5px] text-slate-400">
            {admin.email}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={handleLogout}
        title="Sign out"
        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-500/15 hover:text-rose-400"
      >
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  );
}
