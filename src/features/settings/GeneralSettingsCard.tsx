import { useState } from 'react';

export function GeneralSettingsCard() {
  const [platformName, setPlatformName] = useState('AeroCab');
  const [supportEmail, setSupportEmail] = useState('support@aerocab.app');
  const [city, setCity] = useState('Bengaluru');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <form onSubmit={handleSave} className="glass-card p-5">
      <h2 className="mb-1 text-[15px] font-semibold text-white">
        General Platform Settings
      </h2>
      <p className="mb-4 text-xs text-slate-400">
        Core branding and city configuration.
      </p>
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Platform Name
          </label>
          <input
            value={platformName}
            onChange={(e) => setPlatformName(e.target.value)}
            className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Support Email
            </label>
            <input
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Default Operating City
            </label>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
            />
          </div>
        </div>
        <button
          type="submit"
          className="rounded-xl bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] px-4 py-2 text-xs font-semibold text-white shadow-glow-purple"
        >
          {saved ? 'Saved ✓' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}
