import type { EndNodeData, WorkflowNodeData } from '@/types/workflow';

interface Props {
  data: EndNodeData;
  onUpdate: (updates: Partial<WorkflowNodeData>) => void;
}

export function EndNodeForm({ data, onUpdate }: Props) {
  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">End Message</label>
        <input
          type="text"
          value={data.endMessage}
          onChange={(e) => onUpdate({ endMessage: e.target.value })}
          className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent"
          placeholder="Workflow completion message"
        />
      </div>

      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={data.showSummary}
            onChange={(e) => onUpdate({ showSummary: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300 text-gray-600 focus:ring-gray-400"
          />
          <span className="text-xs font-medium text-gray-600">Show Summary</span>
        </label>
        <p className="text-xs text-gray-400 mt-0.5 ml-6">
          Display a summary of all completed steps when workflow ends
        </p>
      </div>
    </div>
  );
}
