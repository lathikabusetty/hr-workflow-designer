import { useState, useEffect } from 'react';
import type { AutomatedStepNodeData, WorkflowNodeData } from '@/types/workflow';
import { getAutomations, type AutomationAction } from '@/api/automations';

interface Props {
  data: AutomatedStepNodeData;
  onUpdate: (updates: Partial<WorkflowNodeData>) => void;
}

export function AutomatedStepNodeForm({ data, onUpdate }: Props) {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAutomations().then((result) => {
      setAutomations(result);
      setLoading(false);
    });
  }, []);

  const selectedAction = automations.find((a) => a.id === data.actionId);

  const handleActionChange = (actionId: string) => {
    // Reset params when action changes
    const action = automations.find((a) => a.id === actionId);
    const newParams: Record<string, string> = {};
    if (action) {
      for (const param of action.params) {
        newParams[param] = '';
      }
    }
    onUpdate({ actionId, actionParams: newParams });
  };

  const handleParamChange = (paramKey: string, value: string) => {
    onUpdate({
      actionParams: { ...data.actionParams, [paramKey]: value },
    });
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Title</label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onUpdate({ title: e.target.value })}
          className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
          placeholder="Step title"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Action</label>
        {loading ? (
          <div className="text-xs text-gray-400 py-2">Loading actions...</div>
        ) : (
          <select
            value={data.actionId}
            onChange={(e) => handleActionChange(e.target.value)}
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent bg-white"
          >
            <option value="">Select an action</option>
            {automations.map((action) => (
              <option key={action.id} value={action.id}>
                {action.label}
              </option>
            ))}
          </select>
        )}
      </div>

      {selectedAction && selectedAction.params.length > 0 && (
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Parameters
          </label>
          <div className="space-y-2">
            {selectedAction.params.map((param) => (
              <div key={param}>
                <label className="block text-[11px] text-gray-500 mb-0.5 capitalize">
                  {param}
                </label>
                <input
                  type="text"
                  value={data.actionParams[param] ?? ''}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                  className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-purple-400"
                  placeholder={`Enter ${param}`}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
