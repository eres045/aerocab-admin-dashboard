import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { VEHICLE_MIX_DATA } from '../../data/analytics';

export function VehicleMixChart() {
  return (
    <div className="glass-card p-5">
      <h2 className="mb-1 text-[15px] font-semibold text-white">
        Vehicle Category Mix
      </h2>
      <p className="mb-4 text-xs text-slate-400">Share of completed rides today</p>

      {VEHICLE_MIX_DATA.length === 0 ? (
        <div className="flex h-56 w-full items-center justify-center rounded-xl border border-dashed border-subtle text-center text-xs text-slate-400">
          No vehicle mix data yet.
        </div>
      ) : (
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={VEHICLE_MIX_DATA}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={56}
              outerRadius={84}
              paddingAngle={4}
              stroke="none"
            >
              {VEHICLE_MIX_DATA.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#131320',
                borderColor: 'rgba(255,255,255,0.12)',
                borderRadius: '12px',
                fontSize: '12px',
                color: '#fff',
              }}
              formatter={(v: number) => [`${v}%`, 'Share']}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      )}

      <div className="mt-2 flex flex-wrap justify-center gap-4">
        {VEHICLE_MIX_DATA.map((item) => (
          <div key={item.name} className="flex items-center gap-2 text-xs">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-slate-300">{item.name}</span>
            <span className="font-semibold text-white">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
