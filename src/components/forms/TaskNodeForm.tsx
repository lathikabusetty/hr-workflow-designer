import type { TaskNodeData, KeyValuePair, WorkflowNodeData } from '@/types/workflow';

interface Props {
  data: TaskNodeData;
  onUpdate: (updates: Partial<WorkflowNodeData>) => void;
}

export function TaskNodeForm({ data, onUpdate }: Props) {
  const addCustomField = () => {
    onUpdate({ customFields: [...data.customFields, { key: '', value: '' }] });
  };

  const removeCustomField = (index: number) => {
    onUpdate({ customFields: data.customFields.filter((_, i) => i !== index) });
  };

  const updateCustomField = (index: number, field: keyof KeyValuePair, value: string) => {
    const updated = data.customFields.map((f, i) =>
      i === index ? { ...f, [field]: value } : f,
    );
    onUpdate({ customFields: updated });
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onUpdate({ title: e.target.value })}
          className={`w-full px-3 py-1.5 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent ${
            !data.title.trim() ? 'border-red-300 bg-red-50' : 'border-gray-300'
          }`}
          placeholder="Task title (required)"
        />
        {!data.title.trim() && (
          <p className="text-xs text-red-500 mt-0.5">Title is required</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
        <textarea
          value={data.description}
          onChange={(e) => onUpdate({ description: e.target.value })}
          rows={3}
          className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent resize-none"
          placeholder="Task description"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Assignee</label>
        <input
          type="text"
          value={data.assignee}
          onChange={(e) => onUpdate({ assignee: e.target.value })}
          className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          placeholder="e.g., John Doe"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Due Date</label>
        <input
          type="date"
          value={data.dueDate}
          onChange={(e) => onUpdate({ dueDate: e.target.value })}
          className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-xs font-medium text-gray-600">Custom Fields</label>
          <button
            onClick={addCustomField}
            className="text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            + Add
          </button>
        </div>
        {data.customFields.length === 0 && (
          <p className="text-xs text-gray-400 italic">No custom fields</p>
        )}
        {data.customFields.map((field, i) => (
          <div key={i} className="flex gap-1 mb-1.5">
            <input
              type="text"
              value={field.key}
              onChange={(e) => updateCustomField(i, 'key', e.target.value)}
              className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
              placeholder="Key"
            />
            <input
              type="text"
              value={field.value}
              onChange={(e) => updateCustomField(i, 'value', e.target.value)}
              className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
              placeholder="Value"
            />
            <button
              onClick={() => removeCustomField(i)}
              className="text-red-400 hover:text-red-600 text-xs px-1"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
