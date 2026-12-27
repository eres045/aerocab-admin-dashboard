import { UserPlus } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { adminApi } from '../../services/adminApi';
import { Driver } from '../../types/driver';
import { DriverCard } from './DriverCard';
import { DriverDetailDrawer } from './DriverDetailDrawer';
import { DriverStatsBar } from './DriverStatsBar';

interface DriversPageProps {
  searchQuery: string;
  onOpenAddDriver: () => void;
}

export function DriversPage({ searchQuery, onOpenAddDriver }: DriversPageProps) {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);

  const load = useCallback(() => {
    adminApi
      .getDrivers()
      .then((res) =>
        setDrivers(
          res.drivers.map((d) => ({
            ...d,
            initials: d.name.split(' ').map((s) => s[0]).join('').slice(0, 2).toUpperCase(),
            avatarColor: d.avatarColor || 'from-violet-500 to-indigo-600',
          }))
        )
      )
      .catch(() => {});
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return drivers;
    return drivers.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.plateNumber.toLowerCase().includes(q) ||
        d.phone.includes(q)
    );
  }, [drivers, searchQuery]);

  return (
    <div>
      <PageHeader
        title="Drivers"
        subtitle="Manage Aero Rider partners, live availability, and KYC approvals."
        action={
          <button
            type="button"
            onClick={onOpenAddDriver}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] px-4 py-2.5 text-xs font-semibold text-white shadow-glow-purple"
          >
            <UserPlus className="h-4 w-4" />
            Add Driver
          </button>
        }
      />

      <DriverStatsBar
        total={drivers.length}
        online={drivers.filter((d) => d.status === 'Online').length}
        onTrip={drivers.filter((d) => d.status === 'On Trip').length}
        pendingKyc={drivers.filter((d) => d.status === 'Pending KYC').length}
      />

      {filtered.length === 0 ? (
        <div className="glass-card flex flex-col items-center justify-center py-14 text-center">
          <p className="text-sm font-semibold text-white">No drivers onboarded yet</p>
          <p className="mt-1 text-xs text-slate-400">
            Click &quot;Add Driver&quot; to onboard a partner directly to the live backend.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((driver) => (
            <DriverCard
              key={driver.id}
              driver={driver}
              onSelect={setSelectedDriver}
            />
          ))}
        </div>
      )}

      <DriverDetailDrawer
        driver={selectedDriver}
        onClose={() => {
          setSelectedDriver(null);
          load();
        }}
      />
    </div>
  );
}
