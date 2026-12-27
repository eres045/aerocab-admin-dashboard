import { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../context/ToastContext';
import { adminApi } from '../../services/adminApi';

interface AddVehicleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddVehicleModal({ isOpen, onClose }: AddVehicleModalProps) {
  const { showToast } = useToast();
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [plate, setPlate] = useState('');
  const [type, setType] = useState<'Cab' | 'Auto' | 'Bike'>('Cab');
  const [fuel, setFuel] = useState<'EV' | 'CNG' | 'Petrol'>('EV');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await adminApi.createVehicle({
        brand,
        model,
        type,
        plateNumber: plate,
        fuelType: fuel,
      });
      showToast(`Vehicle ${res.vehicle.plateNumber} added to backend`);
      setBrand('');
      setModel('');
      setPlate('');
      onClose();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to add vehicle', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Fleet Vehicle"
      subtitle="Register a cab, auto, or bike to the AeroCab fleet (live API)"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Brand
            </label>
            <input
              required
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Tata / Bajaj / Ather"
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Model
            </label>
            <input
              required
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="Tigor EV"
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Plate
            </label>
            <input
              required
              value={plate}
              onChange={(e) => setPlate(e.target.value.toUpperCase())}
              placeholder="KA01AB9999"
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as 'Cab' | 'Auto' | 'Bike')}
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
            >
              <option value="Cab">Cab</option>
              <option value="Auto">Auto</option>
              <option value="Bike">Bike</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Fuel
            </label>
            <select
              value={fuel}
              onChange={(e) => setFuel(e.target.value as 'EV' | 'CNG' | 'Petrol')}
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
            >
              <option value="EV">EV</option>
              <option value="CNG">CNG</option>
              <option value="Petrol">Petrol</option>
            </select>
          </div>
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
            className="rounded-xl bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] px-4 py-2 text-xs font-semibold text-white shadow-glow-purple disabled:opacity-60"
          >
            {loading ? 'Saving...' : 'Add Vehicle'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
