import type { StartNodeData, KeyValuePair, WorkflowNodeData } from '@/types/workflow';

interface Props {
  data: StartNodeData;
  onUpdate: (updates: Partial<WorkflowNodeData>) => void;
}

export function StartNodeForm({ data, onUpdate }: Props) {
  const addMetadata = () => {
    onUpdate({ metadata: [...data.metadata, { key: '', value: '' }] });
  };

  const removeMetadata = (index: number) => {
    onUpdate({ metadata: data.metadata.filter((_, i) => i !== index) });
  };

  const updateMetadata = (index: number, field: keyof KeyValuePair, value: string) => {
    const updated = data.metadata.map((m, i) =>
      i === index ? { ...m, [field]: value } : m,
    );
    onUpdate({ metadata: updated });
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Title</label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onUpdate({ title: e.target.value })}
          className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
          placeholder="Start title"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-xs font-medium text-gray-600">Metadata</label>
          <button
            onClick={addMetadata}
            className="text-xs text-green-600 hover:text-green-700 font-medium"
          >
            + Add
          </button>
        </div>
        {data.metadata.length === 0 && (
          <p className="text-xs text-gray-400 italic">No metadata fields</p>
        )}
        {data.metadata.map((meta, i) => (
          <div key={i} className="flex gap-1 mb-1.5">
            <input
              type="text"
              value={meta.key}
              onChange={(e) => updateMetadata(i, 'key', e.target.value)}
              className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-400"
              placeholder="Key"
            />
            <input
              type="text"
              value={meta.value}
              onChange={(e) => updateMetadata(i, 'value', e.target.value)}
              className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-400"
              placeholder="Value"
            />
            <button
              onClick={() => removeMetadata(i)}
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
