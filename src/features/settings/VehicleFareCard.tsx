import { useState } from 'react';
import { useToast } from '../../context/ToastContext';

interface VehicleFareConfig {
  id: 'bike' | 'auto' | 'cab';
  label: string;
  baseFare: string;
  perKm: string;
  perMin: string;
  cancelFee: string;
}

const INITIAL_FARES: VehicleFareConfig[] = [
  { id: 'bike', label: 'Aero Bike', baseFare: '20', perKm: '6', perMin: '1', cancelFee: '15' },
  { id: 'auto', label: 'Aero Auto', baseFare: '30', perKm: '11', perMin: '1.5', cancelFee: '25' },
  { id: 'cab', label: 'Aero Cab', baseFare: '60', perKm: '15', perMin: '2', cancelFee: '40' },
];

export function VehicleFareCard() {
  const { showToast } = useToast();
  const [fares, setFares] = useState<VehicleFareConfig[]>(INITIAL_FARES);

  const updateField = (
    id: VehicleFareConfig['id'],
    field: keyof Omit<VehicleFareConfig, 'id' | 'label'>,
    value: string
  ) => {
    setFares((prev) =>
      prev.map((f) => (f.id === id ? { ...f, [field]: value } : f))
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Per-vehicle fare rules saved (UI preview)');
  };

  return (
    <form onSubmit={handleSave} className="glass-card p-5">
      <h2 className="mb-1 text-[15px] font-semibold text-white">
        Per-Vehicle Fare Structure
      </h2>
      <p className="mb-4 text-xs text-slate-400">
        Configure base fare, per-km rate, waiting charge, and cancellation fee by vehicle tier.
      </p>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {fares.map((f) => (
          <div
            key={f.id}
            className="rounded-xl border border-subtle bg-white/[0.02] p-4"
          >
            <h3 className="mb-3 text-sm font-semibold text-violet-300">
              {f.label}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-[11px] text-slate-400">
                  Base Fare (₹)
                </label>
                <input
                  type="number"
                  value={f.baseFare}
                  onChange={(e) => updateField(f.id, 'baseFare', e.target.value)}
                  className="h-9 w-full rounded-lg border border-subtle bg-obsidian-900 px-2.5 text-xs text-white outline-none focus:border-violet-500/60"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-slate-400">
                  Per km (₹)
                </label>
                <input
                  type="number"
                  value={f.perKm}
                  onChange={(e) => updateField(f.id, 'perKm', e.target.value)}
                  className="h-9 w-full rounded-lg border border-subtle bg-obsidian-900 px-2.5 text-xs text-white outline-none focus:border-violet-500/60"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-slate-400">
                  Wait / min (₹)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={f.perMin}
                  onChange={(e) => updateField(f.id, 'perMin', e.target.value)}
                  className="h-9 w-full rounded-lg border border-subtle bg-obsidian-900 px-2.5 text-xs text-white outline-none focus:border-violet-500/60"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-slate-400">
                  Cancel Fee (₹)
                </label>
                <input
                  type="number"
                  value={f.cancelFee}
                  onChange={(e) => updateField(f.id, 'cancelFee', e.target.value)}
                  className="h-9 w-full rounded-lg border border-subtle bg-obsidian-900 px-2.5 text-xs text-white outline-none focus:border-violet-500/60"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="mt-4 rounded-xl bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] px-4 py-2 text-xs font-semibold text-white shadow-glow-purple"
      >
        Save Vehicle Fares
      </button>
    </form>
  );
}
