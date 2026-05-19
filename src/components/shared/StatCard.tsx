import { TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import type { TrendDirection } from '../../types';

interface Props {
  label: string;
  value: string | number;
  change: number;
  trend: TrendDirection;
  sparkline?: number[];
  subtitle?: string;
}

export default function StatCard({ label, value, change, trend, sparkline, subtitle }: Props) {
  const isUp = trend === 'up';
  const trendColor = isUp ? '#22c55e' : '#ef4444';
  const sparkData = (sparkline ?? []).map((v) => ({ v }));

  return (
    <div className="flex items-start justify-between p-4">
      <div className="flex flex-col gap-1">
        <span className="text-xs text-secondary flex items-center gap-1.5">
          <span className="text-base">👤</span>
          {label}
        </span>
        <span className="text-2xl font-semibold text-primary">{value}</span>
        <span
          className="flex items-center gap-1 text-xs font-medium"
          style={{ color: trendColor }}
        >
          {isUp ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {change}%
        </span>
        <span className="text-xs text-muted">{subtitle ?? 'Compared to last week'}</span>
      </div>
      {sparkData.length > 0 && (
        <div className="w-20 h-12 mt-1">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparkData}>
              <Line
                type="monotone"
                dataKey="v"
                stroke={trendColor}
                strokeWidth={1.5}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
