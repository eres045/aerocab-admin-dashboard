import { CreditCard, MapPin, User } from 'lucide-react';
import { Drawer } from '../../components/ui/Drawer';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useToast } from '../../context/ToastContext';
import { Booking } from '../../types/ride';

interface BookingDetailDrawerProps {
  booking: Booking | null;
  onClose: () => void;
}

const TIMELINE_STEPS = ['Requested', 'Driver Assigned', 'Picked Up', 'Completed'];

export function BookingDetailDrawer({
  booking,
  onClose,
}: BookingDetailDrawerProps) {
  const { showToast } = useToast();

  return (
    <Drawer
      isOpen={Boolean(booking)}
      onClose={onClose}
      title={booking ? `Booking ${booking.id}` : 'Booking Details'}
      subtitle={booking ? `${booking.date} • ${booking.timeAgo}` : undefined}
    >
      {booking && (
        <div className="space-y-5">
          <div className="flex items-center justify-between rounded-xl border border-subtle bg-white/[0.03] px-4 py-3">
            <div>
              <div className="text-[11px] text-slate-400">Vehicle Tier</div>
              <div className="text-sm font-semibold text-white">
                Aero {booking.vehicleType}
              </div>
            </div>
            <StatusBadge status={booking.status} />
          </div>

          <div className="space-y-2.5 rounded-xl border border-subtle p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <MapPin className="h-3.5 w-3.5 text-violet-300" />
              Route Summary
            </div>
            <div className="text-xs text-slate-300">
              <span className="text-slate-400">Pickup:</span> {booking.pickup}
            </div>
            <div className="text-xs text-slate-300">
              <span className="text-slate-400">Drop:</span> {booking.drop}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-subtle p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <User className="h-3 w-3" /> Rider
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                {booking.riderName}
              </div>
            </div>
            <div className="rounded-xl border border-subtle p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <User className="h-3 w-3" /> Driver
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                {booking.driverName}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-subtle p-4">
            <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-white">
              <CreditCard className="h-3.5 w-3.5 text-emerald-400" />
              Payment & Fare
            </div>
            <div className="flex justify-between text-xs text-slate-400">
              <span>Method</span>
              <span className="font-medium text-white">
                {booking.paymentMethod}
              </span>
            </div>
            <div className="mt-2 flex justify-between border-t border-subtle pt-2 text-sm font-bold text-white">
              <span>Total Fare</span>
              <span>₹{booking.fare}</span>
            </div>
          </div>

          <div>
            <h4 className="mb-2.5 text-xs font-semibold text-white">
              Ride Timeline
            </h4>
            <div className="space-y-2">
              {TIMELINE_STEPS.map((step, i) => (
                <div key={step} className="flex items-center gap-2.5 text-xs">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      i < 3 || booking.status === 'Completed'
                        ? 'bg-emerald-400'
                        : 'bg-slate-400/40'
                    }`}
                  />
                  <span className="text-slate-300">{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2.5 border-t border-subtle pt-4">
            <button
              type="button"
              onClick={() =>
                showToast(`Cancellation queued for ${booking.id}`, 'info')
              }
              className="flex-1 rounded-xl border border-rose-500/30 bg-rose-500/15 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/25"
            >
              Cancel Ride
            </button>
            <button
              type="button"
              onClick={() =>
                showToast(`Refund initiated for ${booking.id}`, 'info')
              }
              className="flex-1 rounded-xl border border-subtle bg-white/[0.05] py-2 text-xs font-semibold text-white hover:border-violet-500/40"
            >
              Issue Refund
            </button>
          </div>
        </div>
      )}
    </Drawer>
  );
}
