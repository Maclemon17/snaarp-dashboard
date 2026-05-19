import { useState } from 'react';
import {
  Globe, Users, UsersRound, Upload, Building2,
  Zap, TrendingUp, TrendingDown,
  HardDrive,
} from 'lucide-react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  AreaChart, Area,
} from 'recharts';
import {
  DndContext, closestCenter, PointerSensor, useSensor, useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext, useSortable, arrayMove,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import SectionHeader from '../shared/SectionHeader';

interface Props {
  dragHandleProps?: Record<string, unknown>;
}

interface StatItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  value: string;
  change: number;
  trend: 'up' | 'down';
  sparkline: number[];
}

const INITIAL_STATS: StatItem[] = [
  { id: 'users', label: 'Users', icon: <Users size={14} />, value: '3,836', change: 15, trend: 'down', sparkline: [80, 72, 68, 74, 60, 52, 44] },
  { id: 'groups', label: 'Groups', icon: <UsersRound size={14} />, value: '316', change: 23, trend: 'up', sparkline: [30, 38, 34, 46, 50, 58, 64] },
  { id: 'uploads', label: 'Uploads', icon: <Upload size={14} />, value: '316', change: 23, trend: 'up', sparkline: [28, 34, 32, 44, 48, 56, 62] },
  { id: 'departments', label: 'Departments', icon: <Building2 size={14} />, value: '316', change: 23, trend: 'down', sparkline: [70, 66, 62, 55, 50, 44, 38] },
];

const STORAGE_LEGEND = [
  { name: 'Files', color: '#a855f7' },
  { name: 'Folders', color: '#f59e0b' },
  { name: 'Videos', color: '#22c55e' },
  { name: 'Apps', color: '#38bdf8' },
  { name: 'Audios', color: '#ef4444' },
  { name: 'Miscellaneous', color: '#6366f1' },
  { name: 'Available Space', color: '#e5e7eb' },
];

/* ── single sortable stat card ── */
function StatCard({ item }: { item: StatItem }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: item.id });

  const isUp = item.trend === 'up';
  const trendColor = isUp ? '#22c55e' : '#ef4444';
  const sparkData = item.sparkline.map((v) => ({ v }));

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
        zIndex: isDragging ? 20 : 'auto',
      }}
      {...attributes}
      {...listeners}
      className="bg-white rounded-2xl relative overflow-hidden border border-gray-100 shadow-sm p-4 flex flex-row gap-3 cursor-grab active:cursor-grabbing select-none"
    >

      {/* LEFT COL */}
      <div className="flex flex-col justify-between gap-2 flex-1 min-w-0">
        <div className="flex items-center gap-1.5 text-gray-400 text-xs font-medium">
          <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
            {item.icon}
          </button>
          <span className="text-gray-500">{item.label}</span>
        </div>

        <div className='flex gap-3'>
          <div className="text-[22px] font-bold text-gray-900 leading-none">{item.value}</div>
          <div className="flex items-center gap-1 text-xs font-semibold mt-1.5" style={{ color: trendColor }}>
            {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {item.change}%
          </div>
        </div>

        <span className="text-xs text-gray-400">Compared to last week</span>
      </div>

      <div className="flex items-end  w-50 self-stretch">

        {/* <div className="absolute right- bottom-0 w-24 h-14"> */}
        <ResponsiveContainer width="100%" height={56}>
          <AreaChart data={sparkData} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id={`g-${item.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={trendColor} stopOpacity={0.25} />
                <stop offset="100%" stopColor={trendColor} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="v" stroke={trendColor} strokeWidth={1.5} fill={`url(#g-${item.id})`} dot={false} isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
        {/* </div> */}
      </div>


    </div>
  );
}

/* ── dashed donut ── */
function StorageDonut() {
  const DONUT_DATA = [
    { value: 18, color: '#a855f7' },
    { value: 14, color: '#f59e0b' },
    { value: 12, color: '#22c55e' },
    { value: 10, color: '#38bdf8' },
    { value: 8, color: '#ef4444' },
    { value: 6, color: '#6366f1' },
    { value: 32, color: '#e5e7eb' },
  ];

  return (
    <div className="relative flex-shrink-0" style={{ width: 148, height: 148 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={DONUT_DATA} cx="50%" cy="50%" innerRadius={48} outerRadius={66} dataKey="value" strokeWidth={0} paddingAngle={1}>
            {DONUT_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
          </Pie>
          <Tooltip formatter={(v) => `${v}%`} />
        </PieChart>
      </ResponsiveContainer>
      {/* Dashed inner ring overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 148 148">
        <circle cx="74" cy="74" r="44" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3.5 3" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-xl font-bold text-gray-800">80%</span>
        <span className="text-xs text-gray-400">Used</span>
      </div>
    </div>
  );
}

/* ── sortable column shell ── */
function SortableCol({ id, children }: { id: string; children: React.ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id });
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1, zIndex: isDragging ? 30 : 'auto' }}
      {...attributes}
      {...listeners}
      className="flex flex-col"
    >
      {children}
    </div>
  );
}

/* ── main widget ── */
export default function CloudNetworkWidget({ dragHandleProps }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [colOrder, setColOrder] = useState(['stat-cards', 'storage']);
  const [statIds, setStatIds] = useState(INITIAL_STATS.map((s) => s.id));
  const statsMap = Object.fromEntries(INITIAL_STATS.map((s) => [s.id, s]));

  const colSensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 10 } }));
  const cardSensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const handleColEnd = (e: DragEndEvent) => { const { active, over } = e; if (over && active.id !== over.id) setColOrder(o => arrayMove(o, o.indexOf(String(active.id)), o.indexOf(String(over.id)))); };
  const handleCardEnd = (e: DragEndEvent) => { const { active, over } = e; if (over && active.id !== over.id) setStatIds(o => arrayMove(o, o.indexOf(String(active.id)), o.indexOf(String(over.id)))); };

  const panels: Record<string, React.ReactNode> = {
    'stat-cards': (
      <DndContext sensors={cardSensors} collisionDetection={closestCenter} onDragEnd={handleCardEnd}>
        <SortableContext items={statIds} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-2 gap-3 h-full">
            {statIds.map((id) => <StatCard key={id} item={statsMap[id]} />)}
          </div>
        </SortableContext>
      </DndContext>
    ),
    'storage': (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex gap-10 h-full">

        {/* Left — header + donut */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
              <HardDrive size={16} className="text-gray-400" />
            </button>
            Storage
          </div>
          <div className="flex items-center justify-center flex-1">
            <StorageDonut />
          </div>
        </div>

        {/* Right — note, legend, upgrade */}
        <div className="flex flex-col gap-3 flex- min-w-0">

          {/* Note banner */}
          <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 border-x-4 border-x-amber-400 rounded-xl p-3">
            <div className="w-4 h-4 rounded-full bg-amber-400 flex items-center justify-center flex-shrink-0 mt-px">
              <span className="text-white font-bold" style={{ fontSize: 9 }}>!</span>
            </div>
            <div>
              <p className="text-xs font-bold text-amber-700 mb-0.5">Note</p>
              <p className="text-xs text-amber-600 leading-relaxed">
                You've almost reached your limit. You have used 80% of your available storage. Upgrade plan to access more space.
              </p>
            </div>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-3 gap-x-4 gap-y-2 flex-1 content-center">
            {STORAGE_LEGEND.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5 min-w-0">
                <span className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: item.color }} />
                <span className="text-xs text-gray-500 truncate">{item.name}</span>
              </div>
            ))}
          </div>

          {/* Upgrade button */}
          <div className="flex justify-end">
            <button className="flex items-center gap-1.5 border border-[var(--color-accent)] text-[var(--color-accent)] text-xs font-semibold px-4 py-2 rounded-xl hover:bg-[var(--color-accent-light)] transition-colors">
              <Zap size={12} />
              Upgrade Plan
            </button>
          </div>

        </div>
      </div>
    ),
  };

  return (
    <div className="car">
      <SectionHeader
        icon={<Globe size={16} />}
        title="Cloud Network"
        dragHandleProps={dragHandleProps}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      {!collapsed && (
        <div className="pt-4 bg-[var(--color-bg)]">
          <DndContext sensors={colSensors} collisionDetection={closestCenter} onDragEnd={handleColEnd}>
            <SortableContext items={colOrder} strategy={rectSortingStrategy}>
              <div className="grid grid-cols-2 gap-5">
                {colOrder.map((panelId) => (
                  <SortableCol key={panelId} id={panelId}>
                    {panels[panelId]}
                  </SortableCol>
                ))}
              </div>
            </SortableContext>
          </DndContext>
        </div>
      )}
    </div>
  );
}