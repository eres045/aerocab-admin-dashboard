import { Area, AreaChart, ResponsiveContainer } from 'recharts';

interface KpiSparklineProps {
  data: number[];
  color: string;
  gradientId: string;
}

export function KpiSparkline({ data, color, gradientId }: KpiSparklineProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-11 w-20 shrink-0 items-end sm:w-[86px]">
        <div className="h-0.5 w-full rounded-full bg-slate-400/25" />
      </div>
    );
  }
  const chartData = data.map((value, idx) => ({ idx, value }));

  return (
    <div className="h-11 w-20 shrink-0 sm:w-[86px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.38} />
              <stop offset="100%" stopColor={color} stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            fill={`url(#${gradientId})`}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
