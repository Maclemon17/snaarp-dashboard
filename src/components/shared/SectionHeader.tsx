import { ChevronDown, ChevronUp, Zap, GripVertical } from 'lucide-react';
import type { ReactNode } from 'react';

interface Props {
  icon: ReactNode;
  title: string;
  showUpgrade?: boolean;
  collapsed?: boolean;
  onToggle?: () => void;
  dragHandleProps?: Record<string, unknown>;
}

export default function SectionHeader({
  icon,
  title,
  showUpgrade = false,
  collapsed = false,
  onToggle,
  dragHandleProps,
}: Props) {
  return (
    <div className="card flex items-center justify-between px-5 py-4 ]">
      <div className="flex items-center gap-2.5">
        <span
          className="drag-handle text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] transition-colors"
          {...(dragHandleProps as object)}
          title="Drag to reorder"
        >
          <GripVertical size={16} />
        </span>
        <span className="text-[var(--color-text-secondary)]">{icon}</span>
        <span className="font-semibold text-sm text-[var(--color-text-primary)]">{title}</span>
      </div>
      <div className="flex items-center gap-2">
        {showUpgrade && (
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white"
            style={{ background: 'var(--color-accent)' }}
          >
            <Zap size={12} />
            Upgrade Plan
          </button>
        )}
        <button
          onClick={onToggle}
          className="p-1 rounded-md hover:bg-[var(--color-bg)] transition-colors text-[var(--color-text-muted)]"
        >
          {collapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
        </button>
      </div>
    </div>
  );
}
