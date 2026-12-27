import { ShieldAlert, Star } from 'lucide-react';
import { Avatar } from '../../components/ui/Avatar';
import { Drawer } from '../../components/ui/Drawer';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useToast } from '../../context/ToastContext';
import { PlatformUser } from '../../types/user';

interface UserDetailDrawerProps {
  user: PlatformUser | null;
  onClose: () => void;
}

export function UserDetailDrawer({ user, onClose }: UserDetailDrawerProps) {
  const { showToast } = useToast();

  return (
    <Drawer
      isOpen={Boolean(user)}
      onClose={onClose}
      title={user ? user.name : 'User Details'}
      subtitle={user ? `Joined ${user.joinedDate} • ${user.city}` : undefined}
    >
      {user && (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-subtle bg-white/[0.03] p-4">
            <div className="flex items-center gap-3">
              <Avatar
                initials={user.initials}
                gradient={user.avatarColor}
                size="lg"
              />
              <div>
                <div className="text-sm font-semibold text-white">
                  {user.name}
                </div>
                <div className="text-[11px] text-slate-400">{user.phone}</div>
                <div className="text-[11px] text-slate-400">{user.email}</div>
              </div>
            </div>
            <StatusBadge status={user.status} />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl border border-subtle p-3">
              <div className="text-[10px] text-slate-400">Rides</div>
              <div className="mt-0.5 text-sm font-bold text-white">
                {user.totalRides}
              </div>
            </div>
            <div className="rounded-xl border border-subtle p-3">
              <div className="text-[10px] text-slate-400">Spent</div>
              <div className="mt-0.5 text-sm font-bold text-emerald-400">
                ₹{user.totalSpent.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="rounded-xl border border-subtle p-3">
              <div className="text-[10px] text-slate-400">Rating</div>
              <div className="mt-0.5 inline-flex items-center gap-1 text-sm font-bold text-amber-400">
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                {user.rating.toFixed(1)}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-dashed border-subtle p-6 text-center">
            <p className="text-xs font-medium text-white">Recent Ride History</p>
            <p className="mt-1 text-[11px] text-slate-400">
              Trip records will load here once connected to the backend API.
            </p>
          </div>

          <div className="border-t border-subtle pt-4">
            <button
              type="button"
              onClick={() =>
                showToast(`Account flagged for review: ${user.name}`, 'info')
              }
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/15 py-2.5 text-xs font-semibold text-rose-400 hover:bg-rose-500/25"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              Flag / Suspend Account
            </button>
          </div>
        </div>
      )}
    </Drawer>
  );
}
