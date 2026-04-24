import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { TaskNodeData } from '@/types/workflow';

export function TaskNode({ data, selected }: NodeProps) {
  const nodeData = data as unknown as TaskNodeData;
  return (
    <div
      className={`rounded-lg border-2 bg-white shadow-md min-w-[200px] ${
        selected ? 'border-blue-500 ring-2 ring-blue-200' : 'border-blue-400'
      }`}
    >
      <Handle type="target" position={Position.Top} className="!bg-blue-500 !w-3 !h-3" />
      <div className="bg-blue-500 text-white px-3 py-1.5 rounded-t-md text-xs font-semibold uppercase tracking-wide">
        📋 Task
      </div>
      <div className="px-3 py-2">
        <div className="text-sm font-medium text-gray-800">{nodeData.title || 'Untitled Task'}</div>
        {nodeData.assignee && (
          <div className="text-xs text-gray-500 mt-1">👤 {nodeData.assignee}</div>
        )}
        {nodeData.dueDate && (
          <div className="text-xs text-gray-500">📅 {nodeData.dueDate}</div>
        )}
        {nodeData.description && (
          <div className="text-xs text-gray-400 mt-1 truncate max-w-[180px]">{nodeData.description}</div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-blue-500 !w-3 !h-3" />
    </div>
  );
}
