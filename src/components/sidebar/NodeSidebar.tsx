import { NodeType } from '@/types/workflow';
import type { DragEvent } from 'react';

const NODE_PALETTE = [
  { type: NodeType.Start, label: 'Start', icon: '▶', color: 'bg-green-500', description: 'Workflow entry point' },
  { type: NodeType.Task, label: 'Task', icon: '📋', color: 'bg-blue-500', description: 'Human task step' },
  { type: NodeType.Approval, label: 'Approval', icon: '✅', color: 'bg-orange-500', description: 'Approval gate' },
  { type: NodeType.AutomatedStep, label: 'Automated', icon: '⚡', color: 'bg-purple-500', description: 'System action' },
  { type: NodeType.End, label: 'End', icon: '⏹', color: 'bg-gray-600', description: 'Workflow completion' },
];

export function NodeSidebar() {
  const onDragStart = (event: DragEvent<HTMLDivElement>, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="w-56 bg-gray-50 border-r border-gray-200 flex flex-col h-full">
      <div className="px-4 py-3 border-b border-gray-200 bg-white">
        <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Node Palette</h2>
        <p className="text-xs text-gray-400 mt-0.5">Drag nodes onto the canvas</p>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {NODE_PALETTE.map((item) => (
          <div
            key={item.type}
            draggable
            onDragStart={(e) => onDragStart(e, item.type)}
            className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 cursor-grab active:cursor-grabbing hover:shadow-md hover:border-gray-300 transition-all select-none"
          >
            <div className={`${item.color} text-white w-8 h-8 rounded-md flex items-center justify-center text-sm`}>
              {item.icon}
            </div>
            <div>
              <div className="text-sm font-medium text-gray-700">{item.label}</div>
              <div className="text-[11px] text-gray-400">{item.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
