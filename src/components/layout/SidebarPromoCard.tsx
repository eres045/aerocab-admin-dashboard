import { ArrowRight } from 'lucide-react';

interface SidebarPromoCardProps {
  onViewReports: () => void;
}

export function SidebarPromoCard({ onViewReports }: SidebarPromoCardProps) {
  return (
    <div className="promo-card-keep-dark relative overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-[#231b46] via-[#16132b] to-[#0f0f1a] p-3.5">
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-violet-500/25 blur-2xl" />
      <p className="relative z-10 text-xs font-semibold leading-snug text-white">
        Smarter Rides.
        <br />
        <span className="text-slate-300">A Smoother City.</span>
      </p>
      <div className="relative my-2.5 h-16 overflow-hidden rounded-xl border border-white/5 bg-obsidian-950/60">
        <img
          src="/images/hero-sedan.png"
          alt="AeroCab Fleet"
          className="h-full w-full object-cover object-[50%_74%] opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16132b]/80 via-transparent to-transparent" />
      </div>
      <button
        type="button"
        onClick={onViewReports}
        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white transition-all hover:border-violet-400/50 hover:bg-violet-500/20"
      >
        View Reports
        <ArrowRight className="h-3 w-3" />
      </button>
    </div>
  );
}
