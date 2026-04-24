import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { EndNodeData } from '@/types/workflow';

export function EndNode({ data, selected }: NodeProps) {
  const nodeData = data as unknown as EndNodeData;
  return (
    <div
      className={`rounded-lg border-2 bg-white shadow-md min-w-[180px] ${
        selected ? 'border-gray-600 ring-2 ring-gray-300' : 'border-gray-400'
      }`}
    >
      <Handle type="target" position={Position.Top} className="!bg-gray-500 !w-3 !h-3" />
      <div className="bg-gray-600 text-white px-3 py-1.5 rounded-t-md text-xs font-semibold uppercase tracking-wide">
        ⏹ End
      </div>
      <div className="px-3 py-2">
        <div className="text-sm font-medium text-gray-800">{nodeData.endMessage || 'End'}</div>
        {nodeData.showSummary && (
          <div className="text-xs text-gray-500 mt-1">📊 Summary enabled</div>
        )}
      </div>
    </div>
  );
}
