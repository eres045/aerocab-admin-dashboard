import { useState } from 'react';

export function FareSettingsCard() {
  const [commission, setCommission] = useState('15');
  const [surgeCap, setSurgeCap] = useState('1.8');
  const [baseCab, setBaseCab] = useState('60');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <form onSubmit={handleSave} className="glass-card p-5">
      <h2 className="mb-1 text-[15px] font-semibold text-white">
        Fare & Commission Rules
      </h2>
      <p className="mb-4 text-xs text-slate-400">
        Default pricing parameters before backend integration.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Commission (%)
          </label>
          <input
            type="number"
            value={commission}
            onChange={(e) => setCommission(e.target.value)}
            className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Max Surge (×)
          </label>
          <input
            type="number"
            step="0.1"
            value={surgeCap}
            onChange={(e) => setSurgeCap(e.target.value)}
            className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Cab Base Fare (₹)
          </label>
          <input
            type="number"
            value={baseCab}
            onChange={(e) => setBaseCab(e.target.value)}
            className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-4 rounded-xl bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] px-4 py-2 text-xs font-semibold text-white shadow-glow-purple"
      >
        {saved ? 'Updated ✓' : 'Update Pricing'}
      </button>
    </form>
  );
}
