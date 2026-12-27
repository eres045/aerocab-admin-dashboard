import { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { DRIVERS_DATA } from '../../data/drivers';

interface AssignRideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AssignRideModal({ isOpen, onClose }: AssignRideModalProps) {
  const [rider, setRider] = useState('');
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [driverId, setDriverId] = useState(DRIVERS_DATA[0]?.id ?? '');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setRider('');
      setPickup('');
      setDrop('');
      onClose();
    }, 900);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Assign Ride Manually"
      subtitle="Dispatch an available driver directly to a rider (UI preview)"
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
            {DRIVERS_DATA.length === 0 ? (
              <option value="">No drivers available yet</option>
            ) : (
              DRIVERS_DATA.map((d) => (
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
            className="rounded-xl bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] px-4 py-2 text-xs font-semibold text-white shadow-glow-purple transition-opacity hover:opacity-95"
          >
            {submitted ? 'Ride Assigned ✓' : 'Confirm Dispatch'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
