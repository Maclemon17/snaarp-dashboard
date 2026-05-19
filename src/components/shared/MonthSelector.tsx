import { ChevronDown } from 'lucide-react';

interface Props {
  value?: string;
  onChange?: (v: string) => void;
}

const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export default function MonthSelector({ value = 'Month', onChange }: Props) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="appearance-none pl-3 pr-7 py-1.5 rounded-lg text-xs font-medium bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-secondary)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
      >
        <option value="Month">Month</option>
        {months.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>
      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--color-text-muted)]" />
    </div>
  );
}
