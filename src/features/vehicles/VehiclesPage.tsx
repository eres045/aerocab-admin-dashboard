import { Plus } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { adminApi } from '../../services/adminApi';
import { Vehicle } from '../../types/vehicle';
import { VehicleCard } from './VehicleCard';

interface VehiclesPageProps {
  searchQuery: string;
  onOpenAddVehicle: () => void;
}

export function VehiclesPage({
  searchQuery,
  onOpenAddVehicle,
}: VehiclesPageProps) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  useEffect(() => {
    adminApi
      .getVehicles()
      .then((res) => setVehicles(res.vehicles))
      .catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return vehicles;
    return vehicles.filter(
      (v) =>
        v.brand.toLowerCase().includes(q) ||
        v.model.toLowerCase().includes(q) ||
        v.plateNumber.toLowerCase().includes(q) ||
        v.driverName.toLowerCase().includes(q)
    );
  }, [vehicles, searchQuery]);

  return (
    <div>
      <PageHeader
        title="Vehicles"
        subtitle="Manage registered cabs, autos, and bikes along with service status."
        action={
          <button
            type="button"
            onClick={onOpenAddVehicle}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] px-4 py-2.5 text-xs font-semibold text-white shadow-glow-purple"
          >
            <Plus className="h-4 w-4" />
            Add Vehicle
          </button>
        }
      />

      {filtered.length === 0 ? (
        <div className="glass-card flex flex-col items-center justify-center py-14 text-center">
          <p className="text-sm font-semibold text-white">No vehicles registered yet</p>
          <p className="mt-1 text-xs text-slate-400">
            Click &quot;Add Vehicle&quot; to register a vehicle directly in the backend.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      )}
    </div>
  );
}
