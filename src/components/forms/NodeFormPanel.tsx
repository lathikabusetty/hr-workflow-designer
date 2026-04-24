import { useWorkflowStore } from '@/store/workflowStore';
import { NodeType } from '@/types/workflow';
import type { WorkflowNodeData } from '@/types/workflow';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedStepNodeForm } from './AutomatedStepNodeForm';
import { EndNodeForm } from './EndNodeForm';

export function NodeFormPanel() {
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId);
  const nodes = useWorkflowStore((s) => s.nodes);
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);
  const deleteNode = useWorkflowStore((s) => s.deleteNode);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <div className="w-72 bg-gray-50 border-l border-gray-200 flex flex-col">
        <div className="px-4 py-3 border-b border-gray-200 bg-white">
          <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Properties</h2>
        </div>
        <div className="flex-1 flex items-center justify-center p-6">
          <p className="text-sm text-gray-400 text-center">
            Select a node on the canvas to edit its properties
          </p>
        </div>
      </div>
    );
  }

  const data = selectedNode.data as unknown as WorkflowNodeData;

  const handleUpdate = (updates: Partial<WorkflowNodeData>) => {
    updateNodeData(selectedNode.id, updates);
  };

  const handleDelete = () => {
    deleteNode(selectedNode.id);
  };

  const renderForm = () => {
    switch (data.type) {
      case NodeType.Start:
        return <StartNodeForm data={data} onUpdate={handleUpdate} />;
      case NodeType.Task:
        return <TaskNodeForm data={data} onUpdate={handleUpdate} />;
      case NodeType.Approval:
        return <ApprovalNodeForm data={data} onUpdate={handleUpdate} />;
      case NodeType.AutomatedStep:
        return <AutomatedStepNodeForm data={data} onUpdate={handleUpdate} />;
      case NodeType.End:
        return <EndNodeForm data={data} onUpdate={handleUpdate} />;
    }
  };

  const typeLabels: Record<NodeType, string> = {
    [NodeType.Start]: '▶ Start Node',
    [NodeType.Task]: '📋 Task Node',
    [NodeType.Approval]: '✅ Approval Node',
    [NodeType.AutomatedStep]: '⚡ Automated Step',
    [NodeType.End]: '⏹ End Node',
  };

  return (
    <div className="w-72 bg-gray-50 border-l border-gray-200 flex flex-col h-full">
      <div className="px-4 py-3 border-b border-gray-200 bg-white">
        <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Properties</h2>
        <p className="text-xs text-gray-400 mt-0.5">{typeLabels[data.type]}</p>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {renderForm()}
      </div>
      <div className="p-4 border-t border-gray-200 bg-white">
        <button
          onClick={handleDelete}
          className="w-full px-3 py-2 text-sm bg-red-50 text-red-600 border border-red-200 rounded-md hover:bg-red-100 transition-colors"
        >
          Delete Node
        </button>
      </div>
    </div>
  );
}
