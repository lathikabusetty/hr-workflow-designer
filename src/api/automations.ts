// ─── Mock API: Automations ───────────────────────────────────
// Simulates GET /automations

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

const MOCK_AUTOMATIONS: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'send_slack', label: 'Send Slack Message', params: ['channel', 'message'] },
  { id: 'verify_identity', label: 'Verify Identity', params: ['documentType', 'employeeId'] },
  { id: 'create_ticket', label: 'Create Ticket', params: ['title', 'priority', 'assignee'] },
];

export async function getAutomations(): Promise<AutomationAction[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 200));
  return MOCK_AUTOMATIONS;
}

export function getAutomationById(id: string): AutomationAction | undefined {
  return MOCK_AUTOMATIONS.find((a) => a.id === id);
}
