import { ArrowDown, ArrowUp, Car, Clock, IndianRupee, Users } from 'lucide-react';
import { KpiMetric } from '../../types/ride';
import { KpiSparkline } from './KpiSparkline';

interface KpiCardProps {
  metric: KpiMetric;
}

const ACCENT_MAP = {
  purple: {
    iconBg: 'bg-violet-500/18 text-violet-300 border-violet-500/25',
    stroke: '#8b5cf6',
  },
  blue: {
    iconBg: 'bg-blue-500/18 text-blue-300 border-blue-500/25',
    stroke: '#3b82f6',
  },
  green: {
    iconBg: 'bg-emerald-500/18 text-emerald-300 border-emerald-500/25',
    stroke: '#10b981',
  },
  amber: {
    iconBg: 'bg-amber-500/18 text-amber-300 border-amber-500/25',
    stroke: '#f59e0b',
  },
};

const ICON_MAP = {
  bookings: Car,
  users: Users,
  revenue: IndianRupee,
  time: Clock,
};

export function KpiCard({ metric }: KpiCardProps) {
  const accent = ACCENT_MAP[metric.accent];
  const Icon = ICON_MAP[metric.icon];

  return (
    <div className="glass-card-hover flex items-center justify-between gap-2 p-4 sm:p-5">
      <div className="flex min-w-0 items-center gap-3.5">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.iconBg}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-slate-400">
            {metric.title}
          </p>
          <p className="mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
            {metric.value}
          </p>
          <div
            className={`mt-1 inline-flex items-center gap-0.5 text-[11px] font-semibold ${
              metric.isPositive ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {metric.isPositive ? (
              <ArrowUp className="h-3 w-3" />
            ) : (
              <ArrowDown className="h-3 w-3" />
            )}
            <span>{metric.delta}</span>
          </div>
        </div>
      </div>

      <KpiSparkline
        data={metric.sparkline}
        color={accent.stroke}
        gradientId={`spark-${metric.id}`}
      />
    </div>
  );
}
