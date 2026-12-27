interface BookingFiltersProps {
  activeStatus: string;
  onSelectStatus: (status: string) => void;
}

const FILTERS = ['All', 'Completed', 'On Trip', 'En Route', 'Pending', 'Cancelled'];

export function BookingFilters({
  activeStatus,
  onSelectStatus,
}: BookingFiltersProps) {
  return (
    <div className="mb-5 flex flex-wrap gap-2">
      {FILTERS.map((status) => {
        const isActive = status === activeStatus;
        return (
          <button
            key={status}
            type="button"
            onClick={() => onSelectStatus(status)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
              isActive
                ? 'border-violet-500/50 bg-violet-500/20 text-violet-200'
                : 'border-subtle bg-obsidian-800/70 text-slate-400 hover:border-white/15 hover:text-white'
            }`}
          >
            {status}
          </button>
        );
      })}
    </div>
  );
}
