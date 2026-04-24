import type { WorkflowNode, WorkflowEdge, SerializedWorkflow } from '@/types/workflow';

export function serializeWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[]): SerializedWorkflow {
  return {
    nodes: nodes.map((node) => ({
      id: node.id,
      type: node.type ?? 'unknown',
      data: node.data,
      position: node.position,
    })),
    edges: edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      sourceHandle: edge.sourceHandle,
    })),
  };
}

export function exportWorkflowAsJSON(nodes: WorkflowNode[], edges: WorkflowEdge[]): string {
  const serialized = serializeWorkflow(nodes, edges);
  return JSON.stringify(serialized, null, 2);
}

export function downloadWorkflowJSON(nodes: WorkflowNode[], edges: WorkflowEdge[]): void {
  const json = exportWorkflowAsJSON(nodes, edges);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `workflow-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
