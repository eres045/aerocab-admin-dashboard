import { Car, Fuel, Wrench } from 'lucide-react';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Vehicle } from '../../types/vehicle';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <div className="glass-card-hover p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/15 text-violet-300">
            <Car className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">
              {vehicle.brand} {vehicle.model}
            </h3>
            <p className="text-xs font-medium text-violet-300">
              {vehicle.plateNumber}
            </p>
          </div>
        </div>
        <StatusBadge status={vehicle.status} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/[0.06] pt-3.5 text-xs">
        <div>
          <span className="text-slate-500">Category</span>
          <div className="mt-0.5 font-medium text-slate-200">
            Aero {vehicle.type} ({vehicle.year})
          </div>
        </div>
        <div>
          <span className="text-slate-500">Assigned Driver</span>
          <div className="mt-0.5 font-medium text-slate-200">
            {vehicle.driverName}
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-slate-300">
          <Fuel className="h-3.5 w-3.5 text-emerald-400" />
          {vehicle.fuelType}
        </div>
        <div className="flex items-center gap-1.5 text-slate-400">
          <Wrench className="h-3.5 w-3.5" />
          {vehicle.lastService}
        </div>
      </div>
    </div>
  );
}
