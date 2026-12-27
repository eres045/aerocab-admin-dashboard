import { useMemo } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { USERS_DATA } from '../../data/users';
import { UsersTable } from './UsersTable';

interface UsersPageProps {
  searchQuery: string;
}

export function UsersPage({ searchQuery }: UsersPageProps) {
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return USERS_DATA;
    return USERS_DATA.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.phone.includes(q)
    );
  }, [searchQuery]);

  return (
    <div>
      <PageHeader
        title="Users"
        subtitle="View passenger accounts, ride activity, spending, and account status."
      />
      <UsersTable users={filtered} />
    </div>
  );
}
