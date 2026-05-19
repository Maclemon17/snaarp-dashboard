import { useState } from 'react';
import { TrendingUp, Mail, BarChart2, LineChart as LineIcon } from 'lucide-react';
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid
} from 'recharts';
import SectionHeader from '../shared/SectionHeader';
import MonthSelector from '../shared/MonthSelector';
import { productivityStats, emailChartData, emailMonthData } from '../../data';
import type { TrendDirection } from '../../types';

interface Props {
  dragHandleProps?: Record<string, unknown>;
}

interface ProdStatProps {
  label: string;
  value: string;
  change: number;
  trend: TrendDirection;
  sparkline: number[];
}

function ProdStat({ label, value, change, trend, sparkline }: ProdStatProps) {
  const isUp = trend === 'up';
  const color = isUp ? '#22c55e' : '#ef4444';
  const data = sparkline.map((v) => ({ v: v ?? 0 }));
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3 flex items-start justify-between">
      <div>
        <p className="text-xs text-[var(--color-text-secondary)] mb-1">{label}</p>
        <p className="text-xl font-semibold">{value}</p>
        <p className="text-xs mt-0.5" style={{ color }}>
          {isUp ? '↑' : '↓'} {change}%
        </p>
        <p className="text-xs text-[var(--color-text-muted)]">Compared to last week</p>
      </div>
      <div className="w-16 h-10">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Line type="monotone" dataKey="v" stroke={color} strokeWidth={1.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default function ProductivityReportWidget({ dragHandleProps }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [emailChartType, setEmailChartType] = useState<'bar' | 'line'>('line');
  const [month, setMonth] = useState('Month');
  const totalEmails = emailChartData.reduce((s, d) => s + d.value, 0);

  return (
    <div className="card">
      <SectionHeader
        icon={<TrendingUp size={16} />}
        title="Productivity Report"
        showUpgrade
        dragHandleProps={dragHandleProps}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      {!collapsed && (
        <div className="p-5 space-y-5">
          {/* 4 stats */}
          <div className="grid grid-cols-4 gap-4">
            {Object.values(productivityStats).map((s) => (
              <ProdStat key={s.label} label={s.label} value={s.value} change={s.change} trend={s.trend} sparkline={s.sparkline} />
            ))}
          </div>

          {/* Email charts */}
          <div className="grid grid-cols-2 gap-5">
            {/* Donut */}
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
              <div className="flex items-center gap-2 mb-3">
                <Mail size={14} className="text-[var(--color-text-secondary)]" />
                <span className="text-sm font-semibold">Email Chart</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="relative">
                  <ResponsiveContainer width={140} height={140}>
                    <PieChart>
                      <Pie data={emailChartData} cx="50%" cy="50%" innerRadius={42} outerRadius={60} dataKey="value" strokeWidth={2}>
                        {emailChartData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => (v as number).toLocaleString()} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                      <div className="text-xs text-[var(--color-text-muted)]">Emails</div>
                      <div className="text-xs text-[var(--color-text-muted)]">Chart</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {emailChartData.map((d) => (
                    <div key={d.name} className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />
                      <span className="text-xs text-[var(--color-text-secondary)]">{d.name}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  TOTAL EMAILS SENT <span className="font-bold text-[var(--color-text-primary)]">{totalEmails.toLocaleString()}</span>
                </p>
              </div>
            </div>

            {/* Line / Area chart */}
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Mail size={14} className="text-[var(--color-text-secondary)]" />
                  <span className="text-sm font-semibold">Total Email</span>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setEmailChartType('bar')} className={`p-1 rounded ${emailChartType === 'bar' ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'}`}>
                    <BarChart2 size={13} />
                  </button>
                  <button onClick={() => setEmailChartType('line')} className={`p-1 rounded ${emailChartType === 'line' ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'}`}>
                    <LineIcon size={13} />
                  </button>
                  <MonthSelector value={month} onChange={setMonth} />
                </div>
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={emailMonthData}>
                  <defs>
                    <linearGradient id="sentGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f6ef7" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#4f6ef7" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="recvGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 9, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 9, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                  <Area type="monotone" dataKey="sent" name="Sent" stroke="#4f6ef7" strokeWidth={2} fill="url(#sentGrad)" dot={false} />
                  <Area type="monotone" dataKey="received" name="Received" stroke="#22c55e" strokeWidth={2} fill="url(#recvGrad)" dot={false} />
                  <Line type="monotone" dataKey="unsent" name="Unsent" stroke="#e5e7eb" strokeWidth={1.5} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
