import type { Node, Edge } from '@xyflow/react';

// ─── Node Type Enum ───────────────────────────────────────────
export enum NodeType {
  Start = 'start',
  Task = 'task',
  Approval = 'approval',
  AutomatedStep = 'automatedStep',
  End = 'end',
}

// ─── Key-Value Pair (for metadata / custom fields) ────────────
export interface KeyValuePair {
  key: string;
  value: string;
}

// ─── Per-Node Data Interfaces ─────────────────────────────────
export interface StartNodeData {
  [key: string]: unknown;
  type: NodeType.Start;
  title: string;
  metadata: KeyValuePair[];
}

export interface TaskNodeData {
  [key: string]: unknown;
  type: NodeType.Task;
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: KeyValuePair[];
}

export interface ApprovalNodeData {
  [key: string]: unknown;
  type: NodeType.Approval;
  title: string;
  approverRole: 'Manager' | 'HRBP' | 'Director';
  autoApproveThreshold: number;
}

export interface AutomatedStepNodeData {
  [key: string]: unknown;
  type: NodeType.AutomatedStep;
  title: string;
  actionId: string;
  actionParams: Record<string, string>;
}

export interface EndNodeData {
  [key: string]: unknown;
  type: NodeType.End;
  endMessage: string;
  showSummary: boolean;
}

// ─── Union Type ───────────────────────────────────────────────
export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

// ─── React Flow Node with our data ───────────────────────────
export type WorkflowNode = Node<WorkflowNodeData, string>;
export type WorkflowEdge = Edge;

// ─── Default data factories ──────────────────────────────────
export function createDefaultNodeData(nodeType: NodeType): WorkflowNodeData {
  switch (nodeType) {
    case NodeType.Start:
      return { type: NodeType.Start, title: 'Start', metadata: [] };
    case NodeType.Task:
      return {
        type: NodeType.Task,
        title: 'New Task',
        description: '',
        assignee: '',
        dueDate: '',
        customFields: [],
      };
    case NodeType.Approval:
      return {
        type: NodeType.Approval,
        title: 'Approval',
        approverRole: 'Manager',
        autoApproveThreshold: 0,
      };
    case NodeType.AutomatedStep:
      return {
        type: NodeType.AutomatedStep,
        title: 'Automated Step',
        actionId: '',
        actionParams: {},
      };
    case NodeType.End:
      return { type: NodeType.End, endMessage: 'Workflow Complete', showSummary: false };
  }
}

// ─── Helper to get display title from any node ──────────────
export function getNodeTitle(data: WorkflowNodeData): string {
  if (data.type === NodeType.End) return data.endMessage || 'End';
  return (data as { title: string }).title || 'Untitled';
}

// ─── Serialized Workflow (for API / export) ──────────────────
export interface SerializedWorkflow {
  nodes: Array<{
    id: string;
    type: string;
    data: WorkflowNodeData;
    position: { x: number; y: number };
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
    sourceHandle?: string | null;
  }>;
}

// ─── Simulation Result ───────────────────────────────────────
export interface SimulationStep {
  stepIndex: number;
  nodeId: string;
  nodeType: NodeType;
  title: string;
  status: 'success' | 'pending' | 'failed' | 'skipped';
  message: string;
  timestamp: number;
}

export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors: string[];
}

// ─── Validation Result ───────────────────────────────────────
export interface ValidationError {
  nodeId?: string;
  message: string;
}
