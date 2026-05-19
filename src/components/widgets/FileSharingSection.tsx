import { useState } from 'react';
import { Users, BarChart2, LineChart as LineIcon, Files } from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from 'recharts';
import {
  DndContext, closestCenter, PointerSensor, useSensor, useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext, useSortable, arrayMove, rectSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import MonthSelector from '../shared/MonthSelector';
// import WorldMap from '../shared/WorldMap';
import { fileShareData, countryActivity } from '../../data';
import map from '../../assets/map.png'



function SortableCol({ id, children }: { id: string; children: React.ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id });
  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        zIndex: isDragging ? 30 : 'auto',
      }}
      {...attributes}
      {...listeners}
      className="flex flex-col"
    >
      {children}
    </div>
  );
}


function FileSharingCard() {
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');
  const [month, setMonth] = useState('Month');

  const LEGENDS = [
    { label: 'Public', color: '#4f6ef7' },
    { label: 'Anyone with link', color: '#6366f1' },
    { label: 'Within Organisation', color: '#93c5fd' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col h-full">
      <div className="flex items-start justify-between mb-1">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-0.5">
            <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
              <Files size={15} className="text-gray-400" />
            </button>
            File Sharing
          </div>
          <p className="text-xs text-gray-400">Keep track of files and how they're shared</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setChartType('bar')}
            className={`p-1.5 rounded-lg transition-colors ${chartType === 'bar' ? 'bg-indigo-50 text-indigo-500' : 'text-gray-300 hover:text-gray-400'}`}
          >
            <BarChart2 size={15} />
          </button>
          <button
            onClick={() => setChartType('line')}
            className={`p-1.5 rounded-lg transition-colors ${chartType === 'line' ? 'bg-indigo-50 text-indigo-500' : 'text-gray-300 hover:text-gray-400'}`}
          >
            <LineIcon size={15} />
          </button>
          <MonthSelector value={month} onChange={setMonth} />
        </div>
      </div>

      <div className="flex-1 mt-3">
        <ResponsiveContainer width="100%" height={220}>
          {chartType === 'bar' ? (
            <BarChart data={fileShareData} barSize={7} barGap={1} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} domain={[0, 100]} ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                labelStyle={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}
              />
              <Bar dataKey="public" name="Public" fill="#4f6ef7" radius={[4, 4, 0, 0]} />
              <Bar dataKey="anyoneWithLink" name="Anyone with link" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="withinOrg" name="Within Organisation" fill="#93c5fd" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : (
            <LineChart data={fileShareData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <Line type="monotone" dataKey="public" name="Public" stroke="#4f6ef7" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="anyoneWithLink" name="Anyone with link" stroke="#6366f1" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="withinOrg" name="Within Organisation" stroke="#93c5fd" strokeWidth={2} dot={false} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Chart Legends */}
      <div className="flex items-center justify-center gap-6 mt-3">
        {LEGENDS.map((l) => (
          <div key={l.label} className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: l.color }} />
            <span className="text-xs text-gray-500">{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ActiveUsersCard() {
  const [month, setMonth] = useState('Month');

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col h-full">

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
          <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
            <Users size={15} className="text-gray-400" />
          </button>
          Active Users
        </div>
        <MonthSelector value={month} onChange={setMonth} />
      </div>


      <div className="flex items-stretch justify-between gap-4">
        <div className="flex- rounded-xl overflow-hidden">
          {/* <WorldMap /> */}
          <img src={map} alt="map" className='w- h-auto object-cover' />
        </div>


        <div className="flex flex-1 flex-col gap-5 w-100">
          {countryActivity.map((item) => (
            <div key={item.country} className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3">
              <span className={`fi fi-${item.code}`} style={{ width: 30, height: 23, borderRadius: 4, flexShrink: 0 }} />
              <div className="flex flex-col gap-1.5 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-700">{item.country}</span>
                  <span className="text-xs font-semibold text-gray-700">{item.percentage}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-gray-100">
                  <div
                    className="h-1.5 rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%`, background: '#22c55e' }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FileSharingSection({ dragHandleProps }: { dragHandleProps?: Record<string, unknown> }) {
  const [colOrder, setColOrder] = useState(['file-sharing', 'active-users']);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 12 } }));

  const handleColEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (over && active.id !== over.id)
      setColOrder((o) => arrayMove(o, o.indexOf(String(active.id)), o.indexOf(String(over.id))));
  };

  const panels: Record<string, React.ReactNode> = {
    'file-sharing': <FileSharingCard />,
    'active-users': <ActiveUsersCard />,
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleColEnd}>
      <SortableContext items={colOrder} strategy={rectSortingStrategy}>
        <div className="grid grid-cols-2 gap-5">
          {colOrder.map((id) => (
            <SortableCol key={id} id={id}>
              {panels[id]}
            </SortableCol>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}

// CHANGED: kept as named exports so nothing downstream breaks
export function FileSharingWidget({ dragHandleProps }: { dragHandleProps?: Record<string, unknown> }) {
  return <FileSharingCard />;
}
export function ActiveUsersWidget() {
  return <ActiveUsersCard />;
}