import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  DragOverlay,
  type DragStartEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';

import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import SortableWidget from './components/shared/SortableWidget';

import CloudNetworkWidget from './components/widgets/CloudNetworkWidget';
import { FileSharingWidget, ActiveUsersWidget } from './components/widgets/FileSharingWidget';
import DeviceManagementWidget from './components/widgets/DeviceManagementWidget';
import ProductivityReportWidget from './components/widgets/ProductivityReportWidget';
import OnlineUsersWidget from './components/widgets/OnlineUsersWidget';
import { AppActivityWidget, WebActivityWidget } from './components/widgets/AppActivityWidget';
import { defaultWidgetOrder } from './data';

const WIDGET_META: Record<string, { label: string }> = {
  'cloud-network': { label: 'Cloud Network' },
  'file-sharing': { label: 'File Sharing & Active Users' },
  'device-management': { label: 'Device Management' },
  'productivity-report': { label: 'Productivity Report' },
  'online-users': { label: 'Online Users' },
  'app-activity': { label: 'App Activity & Web Activity' },
};

function renderWidget(id: string, dragHandleProps: Record<string, unknown>) {
  switch (id) {
    case 'cloud-network':
      return <CloudNetworkWidget dragHandleProps={dragHandleProps} />;
    case 'file-sharing':
      return (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <FileSharingWidget dragHandleProps={dragHandleProps} />
          <ActiveUsersWidget />
        </div>
      );
    case 'device-management':
      return <DeviceManagementWidget dragHandleProps={dragHandleProps} />;
    case 'productivity-report':
      return <ProductivityReportWidget dragHandleProps={dragHandleProps} />;
    case 'online-users':
      return <OnlineUsersWidget dragHandleProps={dragHandleProps} />;
    case 'app-activity':
      return (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <AppActivityWidget dragHandleProps={dragHandleProps} />
          <WebActivityWidget />
        </div>
      );
    default:
      return null;
  }
}

function DragPreview({ id }: { id: string }) {
  return (
    <div
      className="card px-5 py-4 flex items-center gap-3 shadow-2xl rounded-xl border border-gray-200"
      style={{ background: 'var(--color-surface)', minWidth: 280, transform: 'rotate(1deg)' }}
    >
      <div className="w-2 h-2 rounded-full" style={{ background: 'var(--color-accent)' }} />
      <span className="text-sm font-medium text-gray-700">{WIDGET_META[id]?.label ?? id}</span>
    </div>
  );
}

export default function App() {
  const [widgetOrder, setWidgetOrder] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('snaarp-widget-order');
      return saved ? JSON.parse(saved) : defaultWidgetOrder;
    } catch {
      return defaultWidgetOrder;
    }
  });
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    if (over && active.id !== over.id) {
      setWidgetOrder((items) => {
        const oldIndex = items.indexOf(String(active.id));
        const newIndex = items.indexOf(String(over.id));
        const next = arrayMove(items, oldIndex, newIndex);
        localStorage.setItem('snaarp-widget-order', JSON.stringify(next));
        return next;
      });
    }
  };

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Sidebar />
      <Topbar />
      <main className="ml-64 pt-16">
        <div className="p-6 space-y-6 max-w-screen">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <SortableContext items={widgetOrder} strategy={verticalListSortingStrategy}>
              {widgetOrder.map((id) => (
                <SortableWidget key={id} id={id}>
                  {(dragHandleProps) => renderWidget(id, dragHandleProps)}
                </SortableWidget>
              ))}
            </SortableContext>
            <DragOverlay>
              {activeId ? <DragPreview id={activeId} /> : null}
            </DragOverlay>
          </DndContext>
        </div>
      </main>
    </div>
  );
}