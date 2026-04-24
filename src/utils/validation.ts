import { NodeType, getNodeTitle } from '@/types/workflow';
import type { WorkflowNode, WorkflowEdge, ValidationError } from '@/types/workflow';

export function validateWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[]): ValidationError[] {
  const errors: ValidationError[] = [];

  if (nodes.length === 0) {
    errors.push({ message: 'Workflow is empty. Add at least a Start and End node.' });
    return errors;
  }

  // Check for exactly one Start node
  const startNodes = nodes.filter((n) => n.data.type === NodeType.Start);
  if (startNodes.length === 0) {
    errors.push({ message: 'Workflow must have exactly one Start node.' });
  } else if (startNodes.length > 1) {
    startNodes.slice(1).forEach((n) =>
      errors.push({ nodeId: n.id, message: `Duplicate Start node: "${getNodeTitle(n.data)}". Only one is allowed.` }),
    );
  }

  // Check for at least one End node
  const endNodes = nodes.filter((n) => n.data.type === NodeType.End);
  if (endNodes.length === 0) {
    errors.push({ message: 'Workflow must have at least one End node.' });
  }

  // Start node should have no incoming edges
  for (const startNode of startNodes) {
    const incoming = edges.filter((e) => e.target === startNode.id);
    if (incoming.length > 0) {
      errors.push({ nodeId: startNode.id, message: 'Start node must not have incoming connections.' });
    }
  }

  // End nodes should have no outgoing edges
  for (const endNode of endNodes) {
    const outgoing = edges.filter((e) => e.source === endNode.id);
    if (outgoing.length > 0) {
      errors.push({ nodeId: endNode.id, message: `End node "${getNodeTitle(endNode.data)}" must not have outgoing connections.` });
    }
  }

  // Check for orphan nodes (no connections at all, except if only node)
  if (nodes.length > 1) {
    for (const node of nodes) {
      const hasEdge = edges.some((e) => e.source === node.id || e.target === node.id);
      if (!hasEdge) {
        errors.push({ nodeId: node.id, message: `Node "${getNodeTitle(node.data)}" is not connected to any other node.` });
      }
    }
  }

  // Check for cycles using DFS
  const cycleErrors = detectCycles(nodes, edges);
  errors.push(...cycleErrors);

  // Check that non-start/end nodes have both incoming and outgoing edges
  for (const node of nodes) {
    if (node.data.type === NodeType.Start || node.data.type === NodeType.End) continue;
    const hasIncoming = edges.some((e) => e.target === node.id);
    const hasOutgoing = edges.some((e) => e.source === node.id);
    if (!hasIncoming) {
      errors.push({ nodeId: node.id, message: `Node "${getNodeTitle(node.data)}" has no incoming connection.` });
    }
    if (!hasOutgoing) {
      errors.push({ nodeId: node.id, message: `Node "${getNodeTitle(node.data)}" has no outgoing connection.` });
    }
  }

  return errors;
}

function detectCycles(nodes: WorkflowNode[], edges: WorkflowEdge[]): ValidationError[] {
  const errors: ValidationError[] = [];
  const adjacency = new Map<string, string[]>();

  for (const node of nodes) {
    adjacency.set(node.id, []);
  }
  for (const edge of edges) {
    adjacency.get(edge.source)?.push(edge.target);
  }

  const visited = new Set<string>();
  const inStack = new Set<string>();

  function dfs(nodeId: string): boolean {
    visited.add(nodeId);
    inStack.add(nodeId);

    for (const neighbor of adjacency.get(nodeId) ?? []) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) return true;
      } else if (inStack.has(neighbor)) {
        errors.push({ nodeId: neighbor, message: 'Cycle detected in workflow. Workflows must be acyclic (DAG).' });
        return true;
      }
    }

    inStack.delete(nodeId);
    return false;
  }

  for (const node of nodes) {
    if (!visited.has(node.id)) {
      dfs(node.id);
    }
  }

  return errors;
}
