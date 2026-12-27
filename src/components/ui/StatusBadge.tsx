interface StatusBadgeProps {
  status: string;
}

const STATUS_STYLES: Record<string, string> = {
  'On Trip': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  Completed: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  Online: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  Active: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  Paid: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  'En Route': 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  Idle: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  Pending: 'bg-violet-500/15 text-violet-300 border-violet-500/25',
  'Pending KYC': 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  Maintenance: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  Inactive: 'bg-white/[0.06] text-slate-400 border-white/[0.1]',
  Offline: 'bg-white/[0.06] text-slate-400 border-white/[0.1]',
  Cancelled: 'bg-rose-500/15 text-rose-400 border-rose-500/25',
  Flagged: 'bg-rose-500/15 text-rose-400 border-rose-500/25',
  Refunded: 'bg-rose-500/15 text-rose-400 border-rose-500/25',
  SOS: 'bg-rose-500/20 text-rose-400 border-rose-500/35',
  High: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  Medium: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  Low: 'bg-white/[0.06] text-slate-400 border-white/[0.1]',
  Open: 'bg-violet-500/15 text-violet-300 border-violet-500/25',
  'In Progress': 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  Resolved: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const style =
    STATUS_STYLES[status] ?? 'bg-white/[0.06] text-slate-300 border-white/[0.1]';
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${style}`}
    >
      {status}
    </span>
  );
}
