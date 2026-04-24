import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { ApprovalNodeData } from '@/types/workflow';

export function ApprovalNode({ data, selected }: NodeProps) {
  const nodeData = data as unknown as ApprovalNodeData;
  return (
    <div
      className={`rounded-lg border-2 bg-white shadow-md min-w-[200px] ${
        selected ? 'border-orange-500 ring-2 ring-orange-200' : 'border-orange-400'
      }`}
    >
      <Handle type="target" position={Position.Top} className="!bg-orange-500 !w-3 !h-3" />
      <div className="bg-orange-500 text-white px-3 py-1.5 rounded-t-md text-xs font-semibold uppercase tracking-wide">
        ✅ Approval
      </div>
      <div className="px-3 py-2">
        <div className="text-sm font-medium text-gray-800">{nodeData.title || 'Approval'}</div>
        <div className="text-xs text-gray-500 mt-1">👤 {nodeData.approverRole}</div>
        {nodeData.autoApproveThreshold > 0 && (
          <div className="text-xs text-gray-400">Auto-approve ≤ {nodeData.autoApproveThreshold}</div>
        )}
      </div>
      <div className="flex justify-between px-4 pb-1">
        <div className="text-[10px] text-green-600 font-medium">Approved</div>
        <div className="text-[10px] text-red-500 font-medium">Rejected</div>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        id="approved"
        className="!bg-green-500 !w-3 !h-3 !left-[30%]"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="rejected"
        className="!bg-red-500 !w-3 !h-3 !left-[70%]"
      />
    </div>
  );
}
