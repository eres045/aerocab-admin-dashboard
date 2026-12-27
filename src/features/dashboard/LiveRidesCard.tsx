import { Car } from 'lucide-react';
import { CardHeader } from '../../components/ui/CardHeader';
import { LiveRide } from '../../types/ride';
import { LiveRideRow } from './LiveRideRow';

interface LiveRidesCardProps {
  rides: LiveRide[];
  selectedRideId: string | null;
  onSelectRide: (ride: LiveRide) => void;
  onViewAll: () => void;
}

export function LiveRidesCard({
  rides,
  selectedRideId,
  onSelectRide,
  onViewAll,
}: LiveRidesCardProps) {
  return (
    <div className="glass-card flex h-full flex-col p-5">
      <CardHeader
        title="Live Rides"
        icon={<span className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-glow-purple" />}
        actionLabel="View All"
        onAction={onViewAll}
      />

      {rides.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-subtle py-12 text-center">
          <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
            <Car className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium text-white">No live rides right now</p>
          <p className="mt-1 text-xs text-slate-400">
            Active trips will appear here once connected to the backend.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {rides.map((ride) => (
            <LiveRideRow
              key={ride.id}
              ride={ride}
              isSelected={ride.id === selectedRideId}
              onSelect={onSelectRide}
            />
          ))}
        </div>
      )}
    </div>
  );
}
