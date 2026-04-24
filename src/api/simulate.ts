// ─── Mock API: Simulate Workflow ──────────────────────────────
// Simulates POST /simulate

import { NodeType, getNodeTitle } from '@/types/workflow';
import type { SerializedWorkflow, SimulationResult, SimulationStep } from '@/types/workflow';

export async function simulateWorkflow(workflow: SerializedWorkflow): Promise<SimulationResult> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const { nodes, edges } = workflow;
  const errors: string[] = [];

  // Find start node
  const startNode = nodes.find((n) => n.data.type === NodeType.Start);
  if (!startNode) {
    return { success: false, steps: [], errors: ['No Start node found in workflow.'] };
  }

  // Find end nodes
  const endNodes = nodes.filter((n) => n.data.type === NodeType.End);
  if (endNodes.length === 0) {
    errors.push('Warning: No End node found in workflow.');
  }

  // Build adjacency list
  const adjacency = new Map<string, string[]>();
  for (const node of nodes) {
    adjacency.set(node.id, []);
  }
  for (const edge of edges) {
    const neighbors = adjacency.get(edge.source);
    if (neighbors) {
      neighbors.push(edge.target);
    }
  }

  // BFS traversal from start node
  const visited = new Set<string>();
  const queue: string[] = [startNode.id];
  const steps: SimulationStep[] = [];
  let stepIndex = 0;

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    if (visited.has(currentId)) continue;
    visited.add(currentId);

    const node = nodes.find((n) => n.id === currentId);
    if (!node) continue;

    const step = createSimulationStep(stepIndex++, node.id, node.data.type as NodeType, getNodeTitle(node.data));
    steps.push(step);

    const neighbors = adjacency.get(currentId) ?? [];

    // For approval nodes, simulate approve/reject branching
    if (node.data.type === NodeType.Approval) {
      const approved = Math.random() > 0.3; // 70% chance of approval
      step.message = approved
        ? `Approved by ${(node.data as { approverRole?: string }).approverRole ?? 'Manager'}`
        : `Rejected by ${(node.data as { approverRole?: string }).approverRole ?? 'Manager'}`;
      step.status = approved ? 'success' : 'failed';

      // Still traverse all neighbors in simulation
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          queue.push(neighbor);
        }
      }
    } else {
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          queue.push(neighbor);
        }
      }
    }
  }

  // Check for unvisited nodes
  const unvisited = nodes.filter((n) => !visited.has(n.id));
  if (unvisited.length > 0) {
    errors.push(`${unvisited.length} node(s) are not connected to the workflow: ${unvisited.map((n) => getNodeTitle(n.data)).join(', ')}`);
  }

  return {
    success: errors.length === 0,
    steps,
    errors,
  };
}

function createSimulationStep(
  stepIndex: number,
  nodeId: string,
  nodeType: NodeType,
  title: string,
): SimulationStep {
  const baseTimestamp = Date.now();

  const messages: Record<NodeType, string> = {
    [NodeType.Start]: 'Workflow started',
    [NodeType.Task]: `Task "${title}" assigned and completed`,
    [NodeType.Approval]: `Pending approval for "${title}"`,
    [NodeType.AutomatedStep]: `Automated action "${title}" executed successfully`,
    [NodeType.End]: 'Workflow completed',
  };

  return {
    stepIndex,
    nodeId,
    nodeType,
    title,
    status: 'success',
    message: messages[nodeType] ?? 'Step executed',
    timestamp: baseTimestamp + stepIndex * 1500,
  };
}
