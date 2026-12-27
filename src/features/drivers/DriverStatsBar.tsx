interface DriverStatsBarProps {
  total: number;
  online: number;
  onTrip: number;
  pendingKyc: number;
}

export function DriverStatsBar({
  total,
  online,
  onTrip,
  pendingKyc,
}: DriverStatsBarProps) {
  const stats = [
    { label: 'Total Drivers', value: total, color: 'text-white' },
    { label: 'Online Ready', value: online, color: 'text-emerald-400' },
    { label: 'On Trip', value: onTrip, color: 'text-violet-300' },
    { label: 'Pending KYC', value: pendingKyc, color: 'text-amber-400' },
  ];

  return (
    <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="glass-card px-4 py-3.5">
          <div className="text-[11px] font-medium text-slate-400">{s.label}</div>
          <div className={`mt-1 text-2xl font-bold ${s.color}`}>{s.value}</div>
        </div>
      ))}
    </div>
  );
}
