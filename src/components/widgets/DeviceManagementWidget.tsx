import { useState } from 'react';
import { Monitor } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import SectionHeader from '../shared/SectionHeader';
import { deviceStats } from '../../data';
import type { TrendDirection } from '../../types';

interface Props {
  dragHandleProps?: Record<string, unknown>;
}

interface MiniStatProps {
  label: string;
  value: string;
  change: number;
  trend: TrendDirection;
  sparkline: number[];
}

function MiniStat({ label, value, change, trend, sparkline }: MiniStatProps) {
  const isUp = trend === 'up';
  const color = isUp ? '#22c55e' : '#ef4444';
  const data = sparkline.map((v) => ({ v }));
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

export default function DeviceManagementWidget({ dragHandleProps }: Props) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="card">
      <SectionHeader
        icon={<Monitor size={16} />}
        title="Device Management Dashboard"
        showUpgrade
        dragHandleProps={dragHandleProps}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      {!collapsed && (
        <div className="p-5 space-y-4">
          {/* Top 4 stats */}
          <div className="grid grid-cols-4 gap-4">
            <MiniStat label="Number Of Devices" value={deviceStats.numberOfDevices.value} change={deviceStats.numberOfDevices.change} trend={deviceStats.numberOfDevices.trend} sparkline={deviceStats.numberOfDevices.sparkline} />
            <MiniStat label="Users" value={deviceStats.users.value} change={deviceStats.users.change} trend={deviceStats.users.trend} sparkline={deviceStats.users.sparkline} />
            <MiniStat label="Emails" value={deviceStats.emails.value} change={deviceStats.emails.change} trend={deviceStats.emails.trend} sparkline={deviceStats.emails.sparkline} />
            <MiniStat label="Number of Apps" value={deviceStats.numberOfApps.value} change={deviceStats.numberOfApps.change} trend={deviceStats.numberOfApps.trend} sparkline={deviceStats.numberOfApps.sparkline} />
          </div>

          {/* Sub stats row */}
          <div className="grid grid-cols-3 gap-4">
            {/* Plugged / Unplugged */}
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
              <div className="flex justify-around mb-2">
                <div className="text-center">
                  <p className="text-xs text-[var(--color-text-muted)]">🔌 Plugged</p>
                  <p className="text-lg font-semibold">{deviceStats.plugged.toLocaleString()}</p>
                </div>
                <div className="w-px bg-[var(--color-border)]" />
                <div className="text-center">
                  <p className="text-xs text-[var(--color-text-muted)]">🔋 Unplugged</p>
                  <p className="text-lg font-semibold">{deviceStats.unplugged.toLocaleString()}</p>
                </div>
              </div>
              <div className="flex justify-around pt-2 border-t border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">
                <span>🪟 {deviceStats.windows.toLocaleString()} Windows</span>
                <span>🍎 {deviceStats.mac.toLocaleString()} Mac</span>
                <span>🐧 {deviceStats.linux.toLocaleString()} Linux</span>
              </div>
            </div>

            {/* Active / Offline */}
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
              <div className="flex justify-around mb-2">
                <div className="text-center">
                  <p className="text-xs text-[var(--color-text-muted)]">🟢 Active</p>
                  <p className="text-lg font-semibold">{deviceStats.active.toLocaleString()}</p>
                </div>
                <div className="w-px bg-[var(--color-border)]" />
                <div className="text-center">
                  <p className="text-xs text-[var(--color-text-muted)]">🔴 Offline</p>
                  <p className="text-lg font-semibold">{deviceStats.offline.toLocaleString()}</p>
                </div>
              </div>
              <div className="flex justify-around pt-2 border-t border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">
                <span>🏢 {deviceStats.orgUsers.toLocaleString()} Orgs</span>
                <span>🏬 {deviceStats.deptUsers.toLocaleString()} Depts</span>
                <span>👥 {deviceStats.groupUsers.toLocaleString()} Groups</span>
              </div>
            </div>

            {/* Sent / Received + Downloads */}
            <div className="space-y-2">
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
                <div className="flex justify-around mb-2">
                  <div className="text-center">
                    <p className="text-xs text-[var(--color-text-muted)]">↗ Sent</p>
                    <p className="text-lg font-semibold">{deviceStats.sent.toLocaleString()}</p>
                  </div>
                  <div className="w-px bg-[var(--color-border)]" />
                  <div className="text-center">
                    <p className="text-xs text-[var(--color-text-muted)]">↙ Received</p>
                    <p className="text-lg font-semibold">{deviceStats.received.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex justify-around pt-2 border-t border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">
                  <span>📧 {deviceStats.readEmails.toLocaleString()} Read</span>
                  <span>📬 {deviceStats.unreadEmails.toLocaleString()} Unread</span>
                </div>
              </div>
              <MiniStat label="Number of Downloads" value={deviceStats.numberOfDownloads.value} change={deviceStats.numberOfDownloads.change} trend={deviceStats.numberOfDownloads.trend} sparkline={deviceStats.numberOfDownloads.sparkline} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
