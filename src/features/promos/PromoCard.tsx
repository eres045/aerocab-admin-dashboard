import { Tag } from 'lucide-react';
import { PromoCode } from '../../types/promo';

interface PromoCardProps {
  promo: PromoCode;
  onToggle: (id: string) => void;
}

export function PromoCard({ promo, onToggle }: PromoCardProps) {
  return (
    <div className="glass-card-hover p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
            <Tag className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-wide text-white">
              {promo.code}
            </div>
            <div className="text-xs text-slate-400">
              {promo.discountType === 'percent'
                ? `${promo.value}% off (up to ₹${promo.maxCap})`
                : `Flat ₹${promo.value} off`}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onToggle(promo.id)}
          aria-pressed={promo.active}
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
            promo.active ? 'bg-violet-500' : 'bg-slate-400/30'
          }`}
        >
          <span
            className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
              promo.active ? 'left-6' : 'left-1'
            }`}
          />
        </button>
      </div>
      <div className="mt-3 border-t border-subtle pt-2.5 text-[11px] text-slate-400">
        Expires: <span className="font-medium text-slate-200">{promo.expiresAt}</span>
      </div>
    </div>
  );
}
