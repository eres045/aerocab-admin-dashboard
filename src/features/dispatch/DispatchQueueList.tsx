import { Navigation, Phone } from 'lucide-react';
import { Avatar } from '../../components/ui/Avatar';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { LiveRide } from '../../types/ride';

interface DispatchQueueListProps {
  rides: LiveRide[];
  selectedRideId: string | null;
  onSelectRide: (ride: LiveRide) => void;
}

export function DispatchQueueList({
  rides,
  selectedRideId,
  onSelectRide,
}: DispatchQueueListProps) {
  return (
    <div className="glass-card p-5">
      <h2 className="mb-4 text-[15px] font-semibold text-white">
        Active Dispatch Queue ({rides.length})
      </h2>
      {rides.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-subtle py-16 text-center">
          <p className="text-sm font-medium text-white">Queue is empty</p>
          <p className="mt-1 text-xs text-slate-400">
            Live ride requests will appear here once backend dispatch is connected.
          </p>
        </div>
      ) : (
      <div className="space-y-2.5">
        {rides.map((ride) => {
          const active = ride.id === selectedRideId;
          return (
            <div
              key={ride.id}
              onClick={() => onSelectRide(ride)}
              className={`cursor-pointer rounded-xl border p-3.5 transition-all ${
                active
                  ? 'border-violet-500/45 bg-violet-500/10'
                  : 'border-subtle bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Avatar
                    initials={ride.riderInitials}
                    gradient={ride.riderAvatar}
                    size="sm"
                  />
                  <div>
                    <div className="text-xs font-semibold text-white">
                      {ride.riderName}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {ride.pickup} → {ride.drop}
                    </div>
                  </div>
                </div>
                <StatusBadge status={ride.status} />
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/[0.05] pt-2.5 text-[11px]">
                <span className="text-slate-400">
                  {ride.plateNumber} · <span className="text-slate-200">{ride.driverName}</span>
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="mr-1 font-semibold text-violet-300">
                    ETA {ride.eta}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-lg bg-white/[0.06] p-1.5 text-slate-300 hover:text-white"
                  >
                    <Phone className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectRide(ride);
                    }}
                    className="rounded-lg bg-violet-500/20 p-1.5 text-violet-300 hover:bg-violet-500 hover:text-white"
                  >
                    <Navigation className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}
    </div>
  );
}
