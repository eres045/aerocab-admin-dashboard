import { useState } from 'react';

export function NotificationSettingsCard() {
  const [toggles, setToggles] = useState({
    newBooking: true,
    driverKyc: true,
    surgeAlert: false,
    payoutSummary: true,
  });

  const items: { key: keyof typeof toggles; label: string; desc: string }[] = [
    {
      key: 'newBooking',
      label: 'High-volume booking alerts',
      desc: 'Notify when bookings spike above 200/hr.',
    },
    {
      key: 'driverKyc',
      label: 'Driver KYC submissions',
      desc: 'Alert ops when a new driver uploads documents.',
    },
    {
      key: 'surgeAlert',
      label: 'Surge multiplier warnings',
      desc: 'Notify when any zone exceeds 1.5x surge.',
    },
    {
      key: 'payoutSummary',
      label: 'Daily payout summary',
      desc: 'Send settlement digest at 11:00 PM IST.',
    },
  ];

  return (
    <div className="glass-card p-5">
      <h2 className="mb-1 text-[15px] font-semibold text-white">
        Admin Notifications
      </h2>
      <p className="mb-4 text-xs text-slate-400">
        Choose which operational alerts appear in the panel.
      </p>
      <div className="space-y-3">
        {items.map((item) => {
          const enabled = toggles[item.key];
          return (
            <div
              key={item.key}
              className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3.5 py-3"
            >
              <div>
                <div className="text-xs font-semibold text-white">
                  {item.label}
                </div>
                <div className="text-[11px] text-slate-400">{item.desc}</div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setToggles((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                }
                aria-pressed={enabled}
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                  enabled ? 'bg-violet-500' : 'bg-white/15'
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                    enabled ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
