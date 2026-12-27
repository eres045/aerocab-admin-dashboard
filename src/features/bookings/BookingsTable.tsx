import { StatusBadge } from '../../components/ui/StatusBadge';
import { Booking } from '../../types/ride';

interface BookingsTableProps {
  bookings: Booking[];
  onSelectBooking?: (booking: Booking) => void;
}

export function BookingsTable({ bookings, onSelectBooking }: BookingsTableProps) {
  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-subtle text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <th className="px-5 py-3.5">Booking ID</th>
              <th className="px-5 py-3.5">Rider</th>
              <th className="px-5 py-3.5">Driver</th>
              <th className="px-5 py-3.5">Route</th>
              <th className="px-5 py-3.5">Vehicle</th>
              <th className="px-5 py-3.5">Payment</th>
              <th className="px-5 py-3.5">Fare</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {bookings.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-5 py-12 text-center text-sm text-slate-400">
                  No bookings found yet. Data will appear here once connected to the backend.
                </td>
              </tr>
            ) : (
            bookings.map((b) => (
              <tr
                key={b.id}
                onClick={() => onSelectBooking?.(b)}
                className="cursor-pointer transition-colors hover:bg-white/[0.03]"
              >
                <td className="px-5 py-3.5">
                  <div className="font-semibold text-white">{b.id}</div>
                  <div className="text-[11px] text-slate-500">{b.timeAgo}</div>
                </td>
                <td className="px-5 py-3.5 text-slate-200">{b.riderName}</td>
                <td className="px-5 py-3.5 text-slate-300">{b.driverName}</td>
                <td className="px-5 py-3.5 text-xs text-slate-300">
                  {b.pickup} → {b.drop}
                </td>
                <td className="px-5 py-3.5 text-xs font-medium text-violet-300">
                  Aero {b.vehicleType}
                </td>
                <td className="px-5 py-3.5 text-xs text-slate-300">
                  {b.paymentMethod}
                </td>
                <td className="px-5 py-3.5 font-semibold text-white">
                  ₹{b.fare}
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={b.status} />
                </td>
              </tr>
            ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
