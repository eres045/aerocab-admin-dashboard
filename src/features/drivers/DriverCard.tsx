import { Car, Phone, Star } from 'lucide-react';
import { Avatar } from '../../components/ui/Avatar';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Driver } from '../../types/driver';

interface DriverCardProps {
  driver: Driver;
  onSelect?: (driver: Driver) => void;
}

export function DriverCard({ driver, onSelect }: DriverCardProps) {
  return (
    <div
      onClick={() => onSelect?.(driver)}
      className="glass-card-hover cursor-pointer p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar initials={driver.initials} gradient={driver.avatarColor} size="lg" />
          <div>
            <h3 className="text-sm font-semibold text-white">{driver.name}</h3>
            <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">
              <Phone className="h-3 w-3" />
              {driver.phone}
            </p>
          </div>
        </div>
        <StatusBadge status={driver.status} />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/[0.05] bg-white/[0.02] p-3 text-center">
        <div>
          <div className="text-[10px] text-slate-400">Rating</div>
          <div className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-amber-400">
            <Star className="h-3 w-3 fill-amber-400" />
            {driver.rating}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-slate-400">Trips</div>
          <div className="mt-0.5 text-xs font-semibold text-white">
            {driver.totalTrips.toLocaleString('en-IN')}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-slate-400">Today</div>
          <div className="mt-0.5 text-xs font-semibold text-emerald-400">
            ₹{driver.earningsToday.toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      <div className="mt-3.5 flex items-center justify-between text-xs text-slate-400">
        <span className="inline-flex items-center gap-1.5 text-slate-300">
          <Car className="h-3.5 w-3.5 text-violet-300" />
          Aero {driver.vehicleType} · {driver.plateNumber}
        </span>
        <span>{driver.city}</span>
      </div>
    </div>
  );
}
