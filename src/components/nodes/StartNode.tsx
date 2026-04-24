import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { StartNodeData } from '@/types/workflow';

export function StartNode({ data, selected }: NodeProps) {
  const nodeData = data as unknown as StartNodeData;
  return (
    <div
      className={`rounded-lg border-2 bg-white shadow-md min-w-[180px] ${
        selected ? 'border-green-500 ring-2 ring-green-200' : 'border-green-400'
      }`}
    >
      <div className="bg-green-500 text-white px-3 py-1.5 rounded-t-md text-xs font-semibold uppercase tracking-wide">
        ▶ Start
      </div>
      <div className="px-3 py-2">
        <div className="text-sm font-medium text-gray-800">{nodeData.title || 'Start'}</div>
        {nodeData.metadata.length > 0 && (
          <div className="text-xs text-gray-500 mt-1">
            {nodeData.metadata.length} metadata field(s)
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-green-500 !w-3 !h-3" />
    </div>
  );
}
