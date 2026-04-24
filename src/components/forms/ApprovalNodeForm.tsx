import type { ApprovalNodeData, WorkflowNodeData } from '@/types/workflow';

interface Props {
  data: ApprovalNodeData;
  onUpdate: (updates: Partial<WorkflowNodeData>) => void;
}

const APPROVER_ROLES = ['Manager', 'HRBP', 'Director'] as const;

export function ApprovalNodeForm({ data, onUpdate }: Props) {
  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Title</label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onUpdate({ title: e.target.value })}
          className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
          placeholder="Approval title"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Approver Role</label>
        <select
          value={data.approverRole}
          onChange={(e) => onUpdate({ approverRole: e.target.value as ApprovalNodeData['approverRole'] })}
          className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent bg-white"
        >
          {APPROVER_ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Auto-Approve Threshold</label>
        <input
          type="number"
          min={0}
          value={data.autoApproveThreshold}
          onChange={(e) => onUpdate({ autoApproveThreshold: parseInt(e.target.value, 10) || 0 })}
          className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
          placeholder="0 = manual approval"
        />
        <p className="text-xs text-gray-400 mt-0.5">
          Set to 0 for manual approval. Higher values auto-approve low-risk requests.
        </p>
      </div>
    </div>
  );
}
