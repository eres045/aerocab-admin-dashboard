import { Calendar } from 'lucide-react';
import { CardHeader } from '../../components/ui/CardHeader';
import { Booking } from '../../types/ride';
import { RecentBookingRow } from './RecentBookingRow';

interface RecentBookingsCardProps {
  bookings: Booking[];
  onViewAll: () => void;
}

export function RecentBookingsCard({
  bookings,
  onViewAll,
}: RecentBookingsCardProps) {
  return (
    <div className="glass-card flex h-full flex-col p-5">
      <CardHeader
        title="Recent Bookings"
        icon={
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
            <Calendar className="h-3.5 w-3.5" />
          </span>
        }
        actionLabel="View All"
        onAction={onViewAll}
      />

      <div className="space-y-2">
        {bookings.slice(0, 4).map((booking) => (
          <RecentBookingRow key={booking.id} booking={booking} />
        ))}
      </div>
    </div>
  );
}
