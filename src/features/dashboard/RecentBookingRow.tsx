import { Car } from 'lucide-react';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Booking } from '../../types/ride';

interface RecentBookingRowProps {
  booking: Booking;
}

export function RecentBookingRow({ booking }: RecentBookingRowProps) {
  return (
    <div className="flex items-center justify-between gap-2.5 rounded-xl bg-white/[0.02] px-3 py-2.5 transition-colors hover:bg-white/[0.05]">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-slate-300">
          <Car className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="whitespace-nowrap text-xs font-semibold text-white">
              {booking.id}
            </span>
            <span className="text-[10.5px] text-slate-500">{booking.timeAgo}</span>
          </div>
          <div className="truncate text-[11px] text-slate-400">
            {booking.pickup} → {booking.drop}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span className="whitespace-nowrap text-xs font-bold text-white">
          ₹{booking.fare}
        </span>
        <StatusBadge status={booking.status} />
      </div>
    </div>
  );
}
