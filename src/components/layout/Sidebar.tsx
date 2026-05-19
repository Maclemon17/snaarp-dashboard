import {
  LayoutDashboard, Building2, BarChart2, CreditCard,
  User, HardDrive, Settings, Monitor, FileText,
  Users, HelpCircle
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Building2, label: 'Organization & Reg.' },
  { icon: BarChart2, label: 'Reporting' },
  { icon: CreditCard, label: 'Billing' },
  { icon: User, label: 'Account' },
  { icon: HardDrive, label: 'Storage' },
  { icon: Settings, label: 'Settings' },
  { icon: Monitor, label: 'Device Management' },
  { icon: FileText, label: 'Productivity Report' },
];

const bottomItems = [
  { icon: Users, label: 'User Panel' },
  { icon: HelpCircle, label: 'Support' },
];

export default function Sidebar() {
  return (
    <aside
      className="fixed top-0 left-0 h-full w-64 flex flex-col rounded z-40"
      style={{ background: 'var(--color-surface)' }}
    >
      {/* Logo */}
      <div className="px-5 py-5  borde-[var(--color-border)]">
        <span className="text-xl font-bold tracking-tight text-(--color-text-primary)">
          Snaarp
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors rounded-none ${
              active
                ? 'bg-[var(--color-accent-light)] text-[var(--color-accent)] font-medium border-r-2 border-[var(--color-accent)]'
                : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            <Icon size={16} />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div className="border-t border-[var(--color-border)] py-3">
        {bottomItems.map(({ icon: Icon, label }) => (
          <button
            key={label}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <Icon size={16} />
            {label}
          </button>
        ))}

        {/* Profile */}
        <div className="flex items-center gap-3 px-4 py-3 mt-1">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white flex-shrink-0"
            style={{ background: 'var(--color-accent)' }}
          >
            CS
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-medium text-[var(--color-text-primary)] truncate">Chidinma Snaarp</p>
            <p className="text-xs text-[var(--color-text-muted)] truncate">chidinma@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}