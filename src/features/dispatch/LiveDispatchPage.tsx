import { Plus } from 'lucide-react';
import { useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { LIVE_RIDES } from '../../data/liveRides';
import { LiveRide } from '../../types/ride';
import { LiveMapCard } from '../dashboard/LiveMapCard';
import { DispatchQueueList } from './DispatchQueueList';

interface LiveDispatchPageProps {
  onOpenAssignRide: () => void;
}

export function LiveDispatchPage({ onOpenAssignRide }: LiveDispatchPageProps) {
  const [selectedRide, setSelectedRide] = useState<LiveRide | null>(
    LIVE_RIDES[0] ?? null
  );

  return (
    <div>
      <PageHeader
        title="Live Dispatch"
        subtitle="Monitor active trips in real time and assign pending rides instantly."
        action={
          <button
            type="button"
            onClick={onOpenAssignRide}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] px-4 py-2.5 text-xs font-semibold text-white shadow-glow-purple transition-opacity hover:opacity-95"
          >
            <Plus className="h-4 w-4" />
            Assign Ride
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <DispatchQueueList
            rides={LIVE_RIDES}
            selectedRideId={selectedRide?.id ?? null}
            onSelectRide={setSelectedRide}
          />
        </div>
        <div className="xl:col-span-7">
          <LiveMapCard
            rides={LIVE_RIDES}
            selectedRide={selectedRide}
            onSelectRide={setSelectedRide}
            className="min-h-[480px]"
          />
        </div>
      </div>
    </div>
  );
}
