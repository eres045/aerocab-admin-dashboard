import { BarChart3 } from 'lucide-react';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CardHeader } from '../../components/ui/CardHeader';
import { useTheme } from '../../context/ThemeContext';
import { RevenuePoint } from '../../types/ride';

interface RevenueOverviewCardProps {
  data: RevenuePoint[];
  onViewDetails: () => void;
}

export function RevenueOverviewCard({
  data,
  onViewDetails,
}: RevenueOverviewCardProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <div className="glass-card flex h-full flex-col p-5">
      <CardHeader
        title="Revenue Overview"
        icon={
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
            <BarChart3 className="h-3.5 w-3.5" />
          </span>
        }
        actionLabel="View Details"
        onAction={onViewDetails}
      />

      <div className="mb-3 flex flex-wrap items-baseline gap-2.5">
        <span className="text-2xl font-bold tracking-tight text-white">
          ₹0
        </span>
        <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-slate-400">
          0.0%
          <span className="ml-1 font-normal text-slate-400">vs yesterday</span>
        </span>
      </div>

      {data.length === 0 ? (
        <div className="flex h-[205px] w-full flex-col items-center justify-center rounded-xl border border-dashed border-subtle text-center">
          <p className="text-sm font-medium text-white">No revenue data yet</p>
          <p className="mt-1 text-xs text-slate-400">
            Revenue chart will render once ride transactions arrive.
          </p>
        </div>
      ) : (
      <div className="h-[205px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 20, left: -24, bottom: 0 }}>
            <defs>
              <linearGradient id="revAreaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7c5cff" stopOpacity={0.42} />
                <stop offset="100%" stopColor="#7c5cff" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              stroke="#64748b"
              fontSize={10.5}
              tickLine={false}
              axisLine={false}
              interval={2}
            />
            <YAxis
              stroke="#64748b"
              fontSize={10.5}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${Math.round(v / 1000)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? '#131320' : '#ffffff',
                borderColor: isDark ? 'rgba(255,255,255,0.12)' : '#e2e5ef',
                borderRadius: '12px',
                fontSize: '12px',
                color: isDark ? '#fff' : '#0f172a',
                boxShadow: '0 8px 24px rgba(15,23,42,0.12)',
              }}
              formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, 'Revenue']}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#8b5cf6"
              strokeWidth={2.5}
              fill="url(#revAreaFill)"
              activeDot={{ r: 5, fill: '#fff', stroke: '#7c5cff', strokeWidth: 2.5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      )}
    </div>
  );
}
