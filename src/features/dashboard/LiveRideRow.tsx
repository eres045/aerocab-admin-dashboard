import { Car, Navigation, Phone } from 'lucide-react';
import { Avatar } from '../../components/ui/Avatar';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { LiveRide } from '../../types/ride';

interface LiveRideRowProps {
  ride: LiveRide;
  isSelected: boolean;
  onSelect: (ride: LiveRide) => void;
}

export function LiveRideRow({ ride, isSelected, onSelect }: LiveRideRowProps) {
  return (
    <div
      onClick={() => onSelect(ride)}
      className={`group flex cursor-pointer flex-wrap items-center justify-between gap-3 rounded-xl border px-3 py-2.5 transition-all sm:flex-nowrap ${
        isSelected
          ? 'border-violet-500/40 bg-violet-500/[0.08]'
          : 'border-transparent bg-white/[0.02] hover:border-white/[0.08] hover:bg-white/[0.04]'
      }`}
    >
      <div className="flex min-w-[165px] items-center gap-3">
        <Avatar initials={ride.riderInitials} gradient={ride.riderAvatar} size="md" />
        <div className="min-w-0">
          <div className="truncate text-[13px] font-semibold text-white">
            {ride.riderName}
          </div>
          <div className="truncate text-[11px] text-slate-400">
            {ride.pickup} → {ride.drop}
          </div>
        </div>
      </div>

      <div className="w-[78px] shrink-0">
        <StatusBadge status={ride.status} />
      </div>

      <div className="hidden items-center gap-2.5 md:flex">
        <div className="flex h-8 w-10 items-center justify-center rounded-lg bg-white/[0.04] text-slate-300">
          <Car className="h-4 w-4" />
        </div>
        <div className="leading-tight">
          <div className="text-xs font-semibold text-white">
            {ride.plateNumber}
          </div>
          <div className="text-[11px] text-slate-400">{ride.driverName}</div>
        </div>
      </div>

      <div className="hidden w-12 text-right leading-tight sm:block">
        <div className="text-[10px] font-medium uppercase text-slate-500">ETA</div>
        <div className="text-xs font-semibold text-white">{ride.eta}</div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={(e) => e.stopPropagation()}
          title={`Call ${ride.driverName}`}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-subtle bg-white/[0.04] text-slate-300 transition-colors hover:border-white/20 hover:text-white"
        >
          <Phone className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(ride);
          }}
          title="Locate on live map"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-violet-500/30 bg-violet-500/15 text-violet-300 transition-colors hover:bg-violet-500 hover:text-white"
        >
          <Navigation className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
