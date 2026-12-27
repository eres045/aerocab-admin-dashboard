import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { WEEKLY_RIDES_TREND } from '../../data/analytics';

export function RidesTrendChart() {
  return (
    <div className="glass-card p-5">
      <h2 className="mb-1 text-[15px] font-semibold text-white">
        Weekly Ride Volume
      </h2>
      <p className="mb-4 text-xs text-slate-400">Daily trips across the last 7 days</p>

      {WEEKLY_RIDES_TREND.length === 0 ? (
        <div className="flex h-64 w-full items-center justify-center rounded-xl border border-dashed border-subtle text-center text-xs text-slate-400">
          No weekly ride data yet.
        </div>
      ) : (
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={WEEKLY_RIDES_TREND}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <defs>
              <linearGradient id="weeklyFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="day"
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#131320',
                borderColor: 'rgba(255,255,255,0.12)',
                borderRadius: '12px',
                fontSize: '12px',
                color: '#fff',
              }}
              formatter={(v: number) => [v.toLocaleString('en-IN'), 'Rides']}
            />
            <Area
              type="monotone"
              dataKey="rides"
              stroke="#10b981"
              strokeWidth={2.5}
              fill="url(#weeklyFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      )}
    </div>
  );
}
