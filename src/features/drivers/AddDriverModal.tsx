import { useState } from 'react';
import { Modal } from '../../components/ui/Modal';

interface AddDriverModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddDriverModal({ isOpen, onClose }: AddDriverModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleType, setVehicleType] = useState('Cab');
  const [plate, setPlate] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setName('');
      setPhone('');
      setPlate('');
      onClose();
    }, 850);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Driver"
      subtitle="Onboard a partner driver into Aero Rider (UI preview)"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Full Name
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rajesh Kumar"
            className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Mobile Number
            </label>
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98450 00000"
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Vehicle Category
            </label>
            <select
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
            >
              <option value="Cab">Aero Cab</option>
              <option value="Auto">Aero Auto</option>
              <option value="Bike">Aero Bike</option>
            </select>
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Plate Number
          </label>
          <input
            required
            value={plate}
            onChange={(e) => setPlate(e.target.value.toUpperCase())}
            placeholder="KA01XY1234"
            className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
          />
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
            className="rounded-xl bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] px-4 py-2 text-xs font-semibold text-white shadow-glow-purple"
          >
            {saved ? 'Driver Added ✓' : 'Add Driver'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
