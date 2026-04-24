import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { AutomatedStepNodeData } from '@/types/workflow';

export function AutomatedStepNode({ data, selected }: NodeProps) {
  const nodeData = data as unknown as AutomatedStepNodeData;
  return (
    <div
      className={`rounded-lg border-2 bg-white shadow-md min-w-[200px] ${
        selected ? 'border-purple-500 ring-2 ring-purple-200' : 'border-purple-400'
      }`}
    >
      <Handle type="target" position={Position.Top} className="!bg-purple-500 !w-3 !h-3" />
      <div className="bg-purple-500 text-white px-3 py-1.5 rounded-t-md text-xs font-semibold uppercase tracking-wide">
        ⚡ Automated
      </div>
      <div className="px-3 py-2">
        <div className="text-sm font-medium text-gray-800">{nodeData.title || 'Automated Step'}</div>
        {nodeData.actionId && (
          <div className="text-xs text-gray-500 mt-1">🔧 {nodeData.actionId}</div>
        )}
        {Object.keys(nodeData.actionParams).length > 0 && (
          <div className="text-xs text-gray-400">
            {Object.keys(nodeData.actionParams).length} param(s) configured
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-purple-500 !w-3 !h-3" />
    </div>
  );
}
