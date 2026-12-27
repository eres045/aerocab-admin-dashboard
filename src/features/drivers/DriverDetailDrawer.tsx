import { CheckCircle2, ExternalLink, FileText, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Avatar } from '../../components/ui/Avatar';
import { Drawer } from '../../components/ui/Drawer';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useToast } from '../../context/ToastContext';
import { adminApi } from '../../services/adminApi';
import { Driver } from '../../types/driver';

interface DriverDetailDrawerProps {
  driver: Driver | null;
  onClose: () => void;
}

const KYC_DOCS = [
  'Driving License',
  'RC Book (Vehicle Registration)',
  'Aadhaar / Government ID',
  'Commercial Insurance',
];

export function DriverDetailDrawer({
  driver,
  onClose,
}: DriverDetailDrawerProps) {
  const { showToast } = useToast();
  const [rejectReason, setRejectReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [docsMap, setDocsMap] = useState<
    Record<string, { fileName: string; signedUrl: string | null }>
  >({});

  useEffect(() => {
    if (!driver) {
      setDocsMap({});
      return;
    }
    adminApi
      .getDriverKycDocuments(driver.id)
      .then((res) => setDocsMap(res.documents))
      .catch(() => setDocsMap({}));
  }, [driver]);

  const handleDecision = async (decision: 'approved' | 'rejected') => {
    if (!driver) return;
    setBusy(true);
    try {
      await adminApi.reviewDriverKyc(driver.id, decision, rejectReason || undefined);
      showToast(
        `KYC ${decision} for ${driver.name}`,
        decision === 'approved' ? 'success' : 'error'
      );
      setRejectReason('');
      onClose();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'KYC update failed', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Drawer
      isOpen={Boolean(driver)}
      onClose={onClose}
      title={driver ? driver.name : 'Driver Details'}
      subtitle={
        driver
          ? `Aero ${driver.vehicleType} • ${driver.plateNumber}`
          : undefined
      }
    >
      {driver && (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-subtle bg-white/[0.03] p-4">
            <div className="flex items-center gap-3">
              <Avatar
                initials={driver.initials}
                gradient={driver.avatarColor}
                size="lg"
              />
              <div>
                <div className="text-sm font-semibold text-white">
                  {driver.name}
                </div>
                <div className="text-[11px] text-slate-400">{driver.phone}</div>
                <div className="text-[11px] text-slate-400">{driver.email || '—'}</div>
              </div>
            </div>
            <StatusBadge status={driver.status} />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl border border-subtle p-3">
              <div className="text-[10px] text-slate-400">Rating</div>
              <div className="mt-0.5 text-sm font-bold text-amber-400">
                {driver.rating}
              </div>
            </div>
            <div className="rounded-xl border border-subtle p-3">
              <div className="text-[10px] text-slate-400">Trips</div>
              <div className="mt-0.5 text-sm font-bold text-white">
                {driver.totalTrips}
              </div>
            </div>
            <div className="rounded-xl border border-subtle p-3">
              <div className="text-[10px] text-slate-400">Today</div>
              <div className="mt-0.5 text-sm font-bold text-emerald-400">
                ₹{driver.earningsToday}
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-2.5 text-xs font-semibold text-white">
              KYC Document Review
            </h4>
            <div className="space-y-2">
              {KYC_DOCS.map((doc) => {
                const uploaded = docsMap[doc];
                return (
                  <div
                    key={doc}
                    className="flex items-center justify-between gap-2 rounded-xl border border-subtle px-3.5 py-2.5"
                  >
                    <span className="flex min-w-0 items-center gap-2 text-xs text-slate-200">
                      <FileText className="h-3.5 w-3.5 shrink-0 text-violet-300" />
                      <span className="truncate">{doc}</span>
                    </span>
                    {uploaded?.signedUrl ? (
                      <a
                        href={uploaded.signedUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-400 hover:bg-emerald-500/25"
                      >
                        View
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    ) : (
                      <span className="shrink-0 text-[10.5px] font-medium text-slate-400">
                        Pending Upload
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Rejection Note (optional)
            </label>
            <input
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g. License photo is blurry"
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-xs text-white outline-none focus:border-violet-500/60"
            />
          </div>

          <div className="flex gap-2.5 border-t border-subtle pt-4">
            <button
              type="button"
              disabled={busy}
              onClick={() => handleDecision('rejected')}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/15 py-2.5 text-xs font-semibold text-rose-400 hover:bg-rose-500/25 disabled:opacity-60"
            >
              <XCircle className="h-3.5 w-3.5" />
              Reject KYC
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => handleDecision('approved')}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] py-2.5 text-xs font-semibold text-white shadow-glow-purple disabled:opacity-60"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Approve KYC
            </button>
          </div>
        </div>
      )}
    </Drawer>
  );
}
