import { useState } from 'react';
import { Activity, Globe } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import MonthSelector from '../shared/MonthSelector';
import { appActivities, webActivities } from '../../data';

interface Props {
  dragHandleProps?: Record<string, unknown>;
}

export function AppActivityWidget({ dragHandleProps }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [org, setOrg] = useState('All Organization');
  const [month, setMonth] = useState('Month');

  return (
    <div className="card">
      <SectionHeader
        icon={<Activity size={16} />}
        title="App Activity Report"
        dragHandleProps={dragHandleProps}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      {!collapsed && (
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs text-[var(--color-text-muted)]">View your comprehensive organizational app report</p>
            <div className="flex items-center gap-2">
              <select
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                className="text-xs border border-[var(--color-border)] rounded-lg px-2 py-1.5 bg-[var(--color-bg)] text-[var(--color-text-secondary)] focus:outline-none"
              >
                <option>All Organization</option>
                <option>MSBM, Lagos</option>
              </select>
              <MonthSelector value={month} onChange={setMonth} />
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">
            <table className="w-full">
              <thead className="bg-[var(--color-bg)] border-b border-[var(--color-border)]">
                <tr>
                  {['Application', 'Total Users', 'Total Number of Hours', 'Date'].map((h) => (
                    <th key={h} className="px-3 py-2.5 text-left text-xs font-medium text-[var(--color-text-muted)]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {appActivities.map((app) => (
                  <tr key={app.id} className="hover:bg-[var(--color-bg)] transition-colors">
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-6 h-6 rounded-md flex items-center justify-center text-sm"
                          style={{ background: app.color + '20' }}
                        >
                          {app.icon}
                        </span>
                        <span className="text-xs font-medium text-[var(--color-text-primary)]">{app.app}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-xs text-[var(--color-text-secondary)]">{app.totalUsers}</td>
                    <td className="px-3 py-2.5 text-xs text-[var(--color-text-secondary)]">{app.totalHours}</td>
                    <td className="px-3 py-2.5 text-xs text-[var(--color-text-muted)] font-mono">{app.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export function WebActivityWidget({ dragHandleProps }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [month, setMonth] = useState('Month');

  return (
    <div className="card">
      <SectionHeader
        icon={<Globe size={16} />}
        title="Web Activity"
        dragHandleProps={dragHandleProps}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      {!collapsed && (
        <div className="p-5">
          <div className="flex justify-between items-center mb-3">
            <p className="text-xs text-[var(--color-text-muted)]">View your comprehensive organizational web report</p>
            <MonthSelector value={month} onChange={setMonth} />
          </div>
          <div className="space-y-3">
            {webActivities.map((item) => (
              <div key={item.site}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-6 h-6 rounded-md flex items-center justify-center text-sm"
                      style={{ background: item.color + '20' }}
                    >
                      {item.icon}
                    </span>
                    <span className="text-xs font-medium text-[var(--color-text-primary)]">{item.site}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[var(--color-text-muted)]">{item.timeSpent}</span>
                    <span className="text-xs font-semibold text-[var(--color-text-primary)] w-8 text-right">{item.percentage}%</span>
                  </div>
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
