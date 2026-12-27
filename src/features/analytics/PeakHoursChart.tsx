import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PEAK_HOURS_DATA } from '../../data/analytics';

export function PeakHoursChart() {
  return (
    <div className="glass-card p-5">
      <h2 className="mb-1 text-[15px] font-semibold text-white">
        Peak Demand Hours
      </h2>
      <p className="mb-4 text-xs text-slate-400">
        Average ride requests by time of day
      </p>

      {PEAK_HOURS_DATA.length === 0 ? (
        <div className="flex h-64 w-full items-center justify-center rounded-xl border border-dashed border-subtle text-center text-xs text-slate-400">
          No demand hour data yet.
        </div>
      ) : (
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={PEAK_HOURS_DATA}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <XAxis
              dataKey="hour"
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
            />
            <Tooltip
              cursor={{ fill: 'rgba(124, 92, 255, 0.08)' }}
              contentStyle={{
                backgroundColor: '#131320',
                borderColor: 'rgba(255,255,255,0.12)',
                borderRadius: '12px',
                fontSize: '12px',
                color: '#fff',
              }}
              formatter={(v: number) => [v, 'Requests']}
            />
            <Bar dataKey="demand" fill="#7c5cff" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      )}
    </div>
  );
}
