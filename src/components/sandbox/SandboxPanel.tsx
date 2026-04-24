import { useState, useCallback } from 'react';
import { useWorkflowStore } from '@/store/workflowStore';
import { validateWorkflow } from '@/utils/validation';
import { serializeWorkflow } from '@/utils/serialization';
import { simulateWorkflow } from '@/api/simulate';
import { NodeType } from '@/types/workflow';
import type { SimulationStep, ValidationError } from '@/types/workflow';

const TYPE_ICONS: Record<NodeType, string> = {
  [NodeType.Start]: '▶',
  [NodeType.Task]: '📋',
  [NodeType.Approval]: '✅',
  [NodeType.AutomatedStep]: '⚡',
  [NodeType.End]: '⏹',
};

const STATUS_STYLES: Record<string, string> = {
  success: 'bg-green-100 text-green-700 border-green-300',
  pending: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  failed: 'bg-red-100 text-red-700 border-red-300',
  skipped: 'bg-gray-100 text-gray-500 border-gray-300',
};

export function SandboxPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [steps, setSteps] = useState<SimulationStep[]>([]);
  const [errors, setErrors] = useState<(ValidationError | string)[]>([]);
  const [simulating, setSimulating] = useState(false);
  const [hasRun, setHasRun] = useState(false);

  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);

  const runSimulation = useCallback(async () => {
    setSimulating(true);
    setSteps([]);
    setErrors([]);
    setHasRun(true);

    // Validate first
    const validationErrors = validateWorkflow(nodes, edges);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setSimulating(false);
      return;
    }

    // Serialize and simulate
    const serialized = serializeWorkflow(nodes, edges);
    const result = await simulateWorkflow(serialized);

    setSteps(result.steps);
    if (result.errors.length > 0) {
      setErrors(result.errors.map((msg) => ({ message: msg })));
    }
    setSimulating(false);
  }, [nodes, edges]);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-indigo-600 text-white px-4 py-2.5 rounded-lg shadow-lg hover:bg-indigo-700 transition-colors text-sm font-medium flex items-center gap-2"
      >
        🧪 Test Workflow
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-white rounded-xl shadow-2xl w-[540px] max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
          <div>
            <h3 className="text-sm font-bold text-gray-800">Workflow Sandbox</h3>
            <p className="text-xs text-gray-400">Validate and simulate your workflow</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-gray-600 text-lg"
          >
            ✕
          </button>
        </div>

        {/* Actions */}
        <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-3">
          <button
            onClick={runSimulation}
            disabled={simulating}
            className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
          >
            {simulating ? '⏳ Simulating...' : '▶ Run Simulation'}
          </button>
          <span className="text-xs text-gray-400">
            {nodes.length} node(s), {edges.length} edge(s)
          </span>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto px-5 py-3">
          {!hasRun && (
            <div className="text-center py-8">
              <p className="text-sm text-gray-400">Click "Run Simulation" to test your workflow</p>
            </div>
          )}

          {/* Validation Errors */}
          {errors.length > 0 && (
            <div className="mb-4">
              <h4 className="text-xs font-semibold text-red-600 uppercase tracking-wide mb-2">
                ⚠ Issues Found
              </h4>
              <div className="space-y-1.5">
                {errors.map((err, i) => {
                  const message = typeof err === 'string' ? err : err.message;
                  return (
                    <div key={i} className="flex items-start gap-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
                      <span className="text-red-400 mt-px">●</span>
                      <span>{message}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Simulation Steps */}
          {steps.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
                Execution Timeline
              </h4>
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />

                <div className="space-y-3">
                  {steps.map((step) => (
                    <div key={step.stepIndex} className="flex items-start gap-3 relative">
                      {/* Timeline dot */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm z-10 border-2 ${STATUS_STYLES[step.status] ?? STATUS_STYLES.pending}`}>
                        {TYPE_ICONS[step.nodeType] ?? '●'}
                      </div>

                      {/* Step content */}
                      <div className="flex-1 pb-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-800">{step.title}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${STATUS_STYLES[step.status] ?? STATUS_STYLES.pending}`}>
                            {step.status}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">{step.message}</p>
                        <p className="text-[10px] text-gray-300 mt-0.5">
                          Step {step.stepIndex + 1} • {step.nodeType}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
