import { useEffect, useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../context/ToastContext';
import { adminApi } from '../../services/adminApi';
import { Driver } from '../../types/driver';

interface AssignRideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AssignRideModal({ isOpen, onClose }: AssignRideModalProps) {
  const { showToast } = useToast();
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [rider, setRider] = useState('');
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [driverId, setDriverId] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    adminApi
      .getDrivers()
      .then((res) => {
        setDrivers(res.drivers);
        if (res.drivers[0]) setDriverId(res.drivers[0].id);
      })
      .catch(() => {});
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!driverId) {
      showToast('Add a driver first before assigning a ride', 'error');
      return;
    }
    setLoading(true);
    try {
      const res = await adminApi.assignRide({
        riderName: rider,
        pickup,
        drop,
        driverId,
      });
      showToast(`Ride ${res.ride.id} assigned!`);
      setRider('');
      setPickup('');
      setDrop('');
      onClose();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to assign ride', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Assign Ride Manually"
      subtitle="Dispatch an available driver directly via live API"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Rider Name
          </label>
          <input
            required
            value={rider}
            onChange={(e) => setRider(e.target.value)}
            placeholder="e.g. Ananya Verma"
            className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Pickup Location
            </label>
            <input
              required
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder="MG Road"
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Drop Location
            </label>
            <input
              required
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
              placeholder="Koramangala"
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
            />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Assign Driver
          </label>
          <select
            value={driverId}
            onChange={(e) => setDriverId(e.target.value)}
            className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
          >
            {drivers.length === 0 ? (
              <option value="">No drivers available yet</option>
            ) : (
              drivers.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} — {d.vehicleType} ({d.plateNumber})
                </option>
              ))
            )}
          </select>
        </div>

        <div className="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-subtle bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] px-4 py-2 text-xs font-semibold text-white shadow-glow-purple transition-opacity hover:opacity-95 disabled:opacity-60"
          >
            {loading ? 'Dispatching...' : 'Confirm Dispatch'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
