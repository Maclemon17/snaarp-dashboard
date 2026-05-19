import { useState } from 'react';
import { Users, ArrowUpDown } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import { onlineUsers } from '../../data';
import type { OnlineUser } from '../../types';

interface Props {
  dragHandleProps?: Record<string, unknown>;
}

type SortKey = keyof OnlineUser;

const deviceIcon: Record<string, string> = {
  Windows: '🪟',
  Mac: '🍎',
  Linux: '🐧',
};

export default function OnlineUsersWidget({ dragHandleProps }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortAsc, setSortAsc] = useState(true);
  const [filter, setFilter] = useState('All Organization');

  const sorted = [...onlineUsers].sort((a, b) => {
    const av = String(a[sortKey]);
    const bv = String(b[sortKey]);
    return sortAsc ? av.localeCompare(bv) : bv.localeCompare(av);
  });

  const handleSort = (key: SortKey) => {
    if (key === sortKey) setSortAsc((v) => !v);
    else { setSortKey(key); setSortAsc(true); }
  };

  const Th = ({ k, label }: { k: SortKey; label: string }) => (
    <th
      className="px-3 py-2.5 text-left text-xs font-medium text-[var(--color-text-muted)] cursor-pointer hover:text-[var(--color-text-secondary)] select-none whitespace-nowrap"
      onClick={() => handleSort(k)}
    >
      <div className="flex items-center gap-1">
        {label}
        <ArrowUpDown size={10} />
      </div>
    </th>
  );

  return (
    <div className="card">
      <SectionHeader
        icon={<Users size={16} />}
        title="Online Users"
        dragHandleProps={dragHandleProps}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      {!collapsed && (
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs text-[var(--color-text-muted)]">View your comprehensive online users</p>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="text-xs border border-[var(--color-border)] rounded-lg px-2 py-1.5 bg-[var(--color-bg)] text-[var(--color-text-secondary)] focus:outline-none"
            >
              <option>All Organization</option>
              <option>MSBM, Lagos</option>
              <option>MSBM, London</option>
            </select>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">
            <table className="w-full min-w-[700px]">
              <thead className="bg-[var(--color-bg)] border-b border-[var(--color-border)]">
                <tr>
                  <Th k="name" label="Name" />
                  <Th k="location" label="Location" />
                  <Th k="organization" label="Organization" />
                  <Th k="device" label="Device" />
                  <Th k="activity" label="Current Activity" />
                  <Th k="timeUsage" label="Time Usage" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {sorted.map((user) => (
                  <tr key={user.id} className="hover:bg-[var(--color-bg)] transition-colors">
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: user.online ? 'var(--color-green)' : 'var(--color-text-muted)' }}
                        />
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold text-white flex-shrink-0"
                          style={{ background: 'var(--color-accent)' }}
                        >
                          {user.avatar}
                        </div>
                        <span className="text-xs font-medium text-[var(--color-text-primary)]">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-xs text-[var(--color-text-secondary)]">{user.location}</td>
                    <td className="px-3 py-2.5 text-xs text-[var(--color-text-secondary)]">{user.organization}</td>
                    <td className="px-3 py-2.5 text-xs text-[var(--color-text-secondary)]">
                      {deviceIcon[user.device]} {user.device}
                    </td>
                    <td className="px-3 py-2.5 text-xs text-[var(--color-text-secondary)]">
                      {user.activityIcon} {user.activity}
                    </td>
                    <td className="px-3 py-2.5 text-xs text-[var(--color-text-secondary)]">{user.timeUsage}</td>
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
