import { useState } from 'react';
import { Share2, Users, BarChart2, LineChart as LineIcon } from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from 'recharts';
import SectionHeader from '../shared/SectionHeader';
import MonthSelector from '../shared/MonthSelector';
import WorldMap from '../shared/WorldMap';
import { fileShareData, countryActivity } from '../../data';

interface FileSharingProps {
  dragHandleProps?: Record<string, unknown>;
}

export function FileSharingWidget({ dragHandleProps }: FileSharingProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');
  const [month, setMonth] = useState('Month');

  return (
    <div className="card">
      <SectionHeader
        icon={<Share2 size={16} />}
        title="File Sharing"
        dragHandleProps={dragHandleProps}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      {!collapsed && (
        <div className="p-5">
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs text-[var(--color-text-muted)]">Keep track of files and how they're shared</p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setChartType('bar')}
                className={`p-1.5 rounded transition-colors ${chartType === 'bar' ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'}`}
              >
                <BarChart2 size={14} />
              </button>
              <button
                onClick={() => setChartType('line')}
                className={`p-1.5 rounded transition-colors ${chartType === 'line' ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'}`}
              >
                <LineIcon size={14} />
              </button>
              <MonthSelector value={month} onChange={setMonth} />
            </div>
          </div>

          <ResponsiveContainer width="100%" height={220}>
            {chartType === 'bar' ? (
              <BarChart data={fileShareData} barSize={8} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid var(--color-border)' }} />
                <Bar dataKey="public" name="Public" fill="#4f6ef7" radius={[3, 3, 0, 0]} />
                <Bar dataKey="anyoneWithLink" name="Anyone with link" fill="#a78bfa" radius={[3, 3, 0, 0]} />
                <Bar dataKey="withinOrg" name="Within Organisation" fill="#93c5fd" radius={[3, 3, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart data={fileShareData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid var(--color-border)' }} />
                <Line type="monotone" dataKey="public" name="Public" stroke="#4f6ef7" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="anyoneWithLink" name="Anyone with link" stroke="#a78bfa" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="withinOrg" name="Within Organisation" stroke="#93c5fd" strokeWidth={2} dot={false} />
              </LineChart>
            )}
          </ResponsiveContainer>

          <div className="flex items-center gap-5 mt-2">
            {[
              { label: 'Public', color: '#4f6ef7' },
              { label: 'Anyone with link', color: '#a78bfa' },
              { label: 'Within Organisation', color: '#93c5fd' },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: l.color }} />
                <span className="text-xs text-[var(--color-text-secondary)]">{l.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface ActiveUsersProps {
  dragHandleProps?: Record<string, unknown>;
}

export function ActiveUsersWidget({ dragHandleProps }: ActiveUsersProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [month, setMonth] = useState('Month');

  return (
    <div className="card">
      <SectionHeader
        icon={<Users size={16} />}
        title="Active Users"
        dragHandleProps={dragHandleProps}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      {!collapsed && (
        <div className="p-5">
          <div className="flex justify-end mb-3">
            <MonthSelector value={month} onChange={setMonth} />
          </div>

          {/* SVG world map */}
          <WorldMap />

          {/* Country progress bars */}
          <div className="flex flex-col gap-3">
            {countryActivity.map((item) => (
              <div key={item.country}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{item.flag}</span>
                    <span className="text-xs text-[var(--color-text-primary)]">{item.country}</span>
                  </div>
                  <span className="text-xs font-semibold text-[var(--color-text-primary)]">{item.percentage}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[var(--color-border)]">
                  <div
                    className="h-1.5 rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%`, background: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
