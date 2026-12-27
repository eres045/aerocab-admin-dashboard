import { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../context/ToastContext';
import { PromoCode } from '../../types/promo';

interface CreatePromoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (promo: PromoCode) => void;
}

export function CreatePromoModal({
  isOpen,
  onClose,
  onCreate,
}: CreatePromoModalProps) {
  const { showToast } = useToast();
  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState<'percent' | 'flat'>('percent');
  const [value, setValue] = useState('20');
  const [maxCap, setMaxCap] = useState('100');
  const [expiresAt, setExpiresAt] = useState('2027-01-31');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) return;
    onCreate({
      id: `PRM-${Date.now()}`,
      code: trimmed,
      discountType,
      value: Number(value) || 0,
      maxCap: Number(maxCap) || 0,
      expiresAt,
      active: true,
    });
    showToast(`Promo code ${trimmed} created`);
    setCode('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Promo Code"
      subtitle="Add a rider discount coupon (UI preview)"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Coupon Code
          </label>
          <input
            required
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="AERO50"
            className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Type
            </label>
            <select
              value={discountType}
              onChange={(e) =>
                setDiscountType(e.target.value as 'percent' | 'flat')
              }
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-xs text-white outline-none focus:border-violet-500/60"
            >
              <option value="percent">Percent (%)</option>
              <option value="flat">Flat (₹)</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Value
            </label>
            <input
              type="number"
              required
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Max Cap (₹)
            </label>
            <input
              type="number"
              value={maxCap}
              onChange={(e) => setMaxCap(e.target.value)}
              className="h-10 w-full rounded-xl border border-subtle bg-obsidian-900 px-3 text-sm text-white outline-none focus:border-violet-500/60"
            />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Expiry Date
          </label>
          <input
            type="date"
            value={expiresAt}
            onChange={(e) => setExpiresAt(e.target.value)}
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
            Create Promo
          </button>
        </div>
      </form>
    </Modal>
  );
}
