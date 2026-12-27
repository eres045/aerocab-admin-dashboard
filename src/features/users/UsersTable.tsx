import { Star } from 'lucide-react';
import { Avatar } from '../../components/ui/Avatar';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { PlatformUser } from '../../types/user';

interface UsersTableProps {
  users: PlatformUser[];
  onSelectUser?: (user: PlatformUser) => void;
}

export function UsersTable({ users, onSelectUser }: UsersTableProps) {
  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-subtle text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <th className="px-5 py-3.5">Rider</th>
              <th className="px-5 py-3.5">Contact</th>
              <th className="px-5 py-3.5">City</th>
              <th className="px-5 py-3.5">Rides</th>
              <th className="px-5 py-3.5">Total Spent</th>
              <th className="px-5 py-3.5">Rating</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {users.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-sm text-slate-400">
                  No users found yet. Passenger accounts will appear here once connected to the backend.
                </td>
              </tr>
            ) : (
            users.map((u) => (
              <tr
                key={u.id}
                onClick={() => onSelectUser?.(u)}
                className="cursor-pointer transition-colors hover:bg-white/[0.03]"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar initials={u.initials} gradient={u.avatarColor} size="sm" />
                    <div>
                      <div className="font-semibold text-white">{u.name}</div>
                      <div className="text-[11px] text-slate-500">
                        Joined {u.joinedDate}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="text-xs text-slate-200">{u.phone}</div>
                  <div className="text-[11px] text-slate-400">{u.email}</div>
                </td>
                <td className="px-5 py-3.5 text-xs text-slate-300">{u.city}</td>
                <td className="px-5 py-3.5 font-medium text-white">
                  {u.totalRides}
                </td>
                <td className="px-5 py-3.5 font-semibold text-emerald-400">
                  ₹{u.totalSpent.toLocaleString('en-IN')}
                </td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400">
                    <Star className="h-3 w-3 fill-amber-400" />
                    {u.rating.toFixed(1)}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={u.status} />
                </td>
              </tr>
            ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
