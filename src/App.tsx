import { ReactFlowProvider } from '@xyflow/react';
import { NodeSidebar } from '@/components/sidebar/NodeSidebar';
import { WorkflowCanvas } from '@/components/canvas/WorkflowCanvas';
import { NodeFormPanel } from '@/components/forms/NodeFormPanel';
import { SandboxPanel } from '@/components/sandbox/SandboxPanel';
import { useWorkflowStore } from '@/store/workflowStore';
import { downloadWorkflowJSON } from '@/utils/serialization';

function AppContent() {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const clearWorkflow = useWorkflowStore((s) => s.clearWorkflow);
  const importWorkflow = useWorkflowStore((s) => s.importWorkflow);

  const handleExport = () => {
    downloadWorkflowJSON(nodes, edges);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const data = JSON.parse(evt.target?.result as string);
          if (data.nodes && data.edges) {
            importWorkflow(data.nodes, data.edges);
          }
        } catch {
          alert('Invalid workflow JSON file');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  return (
    <div className="flex flex-col h-screen w-screen">
      {/* Top Bar */}
      <header className="h-12 bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="text-sm font-bold text-gray-800">
            <span className="text-orange-500">HR</span> Workflow Designer
          </h1>
          <span className="text-xs text-gray-400 border-l border-gray-200 pl-3">
            Visual Workflow Builder
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleImport}
            className="px-3 py-1.5 text-xs text-gray-600 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
          >
            📂 Import
          </button>
          <button
            onClick={handleExport}
            className="px-3 py-1.5 text-xs text-gray-600 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
          >
            💾 Export
          </button>
          <button
            onClick={clearWorkflow}
            className="px-3 py-1.5 text-xs text-red-500 border border-red-200 rounded-md hover:bg-red-50 transition-colors"
          >
            🗑 Clear
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        <NodeSidebar />
        <WorkflowCanvas />
        <NodeFormPanel />
      </div>

      {/* Sandbox / Test Panel */}
      <SandboxPanel />
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <AppContent />
    </ReactFlowProvider>
  );
}
