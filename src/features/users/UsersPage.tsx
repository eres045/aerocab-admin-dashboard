import { Download } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { useToast } from '../../context/ToastContext';
import { adminApi } from '../../services/adminApi';
import { PlatformUser } from '../../types/user';
import { exportToCsv } from '../../utils/exportCsv';
import { UserDetailDrawer } from './UserDetailDrawer';
import { UsersTable } from './UsersTable';

interface UsersPageProps {
  searchQuery: string;
}

export function UsersPage({ searchQuery }: UsersPageProps) {
  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<PlatformUser | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    adminApi
      .getUsers()
      .then((res) =>
        setUsers(
          res.users.map((u) => ({
            ...u,
            initials: u.name.split(' ').map((s) => s[0]).join('').slice(0, 2).toUpperCase(),
            joinedDate: u.joinedDate || 'Today',
            avatarColor: u.avatarColor || 'from-pink-500 to-rose-500',
          }))
        )
      )
      .catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.phone.includes(q)
    );
  }, [users, searchQuery]);

  const handleExport = () => {
    if (filtered.length === 0) {
      showToast('No users to export yet', 'info');
      return;
    }
    exportToCsv('aerocab-users.csv', filtered);
    showToast('Exported users CSV');
  };

  return (
    <div>
      <PageHeader
        title="Users"
        subtitle="Live passenger accounts, ride activity, spending, and account status."
        action={
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-subtle bg-obsidian-800/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-violet-500/40 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        }
      />
      <UsersTable users={filtered} onSelectUser={setSelectedUser} />
      <UserDetailDrawer
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </div>
  );
}
