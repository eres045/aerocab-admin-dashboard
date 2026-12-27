import { CardHeader } from '../../components/ui/CardHeader';
import { LiveRide } from '../../types/ride';
import { LiveRideRow } from './LiveRideRow';

interface LiveRidesCardProps {
  rides: LiveRide[];
  selectedRideId: string;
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
    <div className="glass-card p-5">
      <CardHeader
        title="Live Rides"
        icon={<span className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-glow-purple" />}
        actionLabel="View All"
        onAction={onViewAll}
      />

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
    </div>
  );
}
