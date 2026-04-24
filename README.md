# HR Workflow Designer

A visual HR Workflow Designer module built with **React**, **React Flow**, **TypeScript**, **Tailwind CSS**, and **Zustand**. HR admins can visually create, configure, and test internal workflows such as onboarding, leave approval, or document verification.

Built as a case study for **Tredence Studio — AI Agents Engineering Team**.

---

## Screenshots

> Launch the app with `npm run dev` and open `http://localhost:5173` in your browser.

---

## Architecture

```
src/
├── api/                        # Mock API layer (no server needed)
│   ├── automations.ts          # GET /automations – returns available automated actions
│   └── simulate.ts             # POST /simulate – BFS graph traversal simulation
│
├── components/
│   ├── canvas/
│   │   └── WorkflowCanvas.tsx  # React Flow wrapper – drag/drop, selection, edge handling
│   ├── forms/                  # Node configuration forms (one per node type)
│   │   ├── NodeFormPanel.tsx   # Router: renders correct form based on selected node
│   │   ├── StartNodeForm.tsx   # Title + key-value metadata
│   │   ├── TaskNodeForm.tsx    # Title, description, assignee, due date, custom fields
│   │   ├── ApprovalNodeForm.tsx        # Title, approver role dropdown, threshold
│   │   ├── AutomatedStepNodeForm.tsx   # Title, action picker (from API), dynamic params
│   │   └── EndNodeForm.tsx     # End message + summary toggle
│   ├── nodes/                  # Custom React Flow node components
│   │   ├── StartNode.tsx       # Green accent, source handle only
│   │   ├── TaskNode.tsx        # Blue accent, source + target handles
│   │   ├── ApprovalNode.tsx    # Orange accent, target + 2 source handles (approved/rejected)
│   │   ├── AutomatedStepNode.tsx # Purple accent, source + target handles
│   │   ├── EndNode.tsx         # Gray accent, target handle only
│   │   └── index.ts            # nodeTypes registry for React Flow
│   ├── sandbox/
│   │   └── SandboxPanel.tsx    # Workflow simulation panel (validate + run + timeline)
│   └── sidebar/
│       └── NodeSidebar.tsx     # Draggable node palette
│
├── store/
│   └── workflowStore.ts        # Zustand store – single source of truth for nodes/edges
│
├── types/
│   └── workflow.ts             # All TypeScript interfaces, enums, factories
│
├── utils/
│   ├── serialization.ts        # Workflow JSON serialization + export/import
│   └── validation.ts           # Graph validation: connectivity, cycles, constraints
│
├── App.tsx                     # Main layout: Header | Sidebar | Canvas | Form Panel
└── main.tsx                    # Entry point
```

### Key Architectural Decisions

| Decision | Rationale |
|---|---|
| **Vite** over Next.js | React Flow is purely client-side (DOM measurements, drag events). No SSR/SSG benefit. Vite provides faster HMR and zero framework overhead for a single-page canvas app. |
| **Zustand** over Context/Redux | Minimal boilerplate, subscriptions avoid unnecessary re-renders, scales well. The store is the single source of truth for nodes, edges, and selection state. |
| **Local mock functions** over MSW/JSON Server | Zero configuration, no separate process to run, simulates async with `setTimeout`. Sufficient for a prototype and keeps the project self-contained. |
| **Tailwind CSS v4** | Rapid utility-first styling without custom CSS files. Consistent with Tredence's preferred tech stack. |
| **Index signatures** on data interfaces | Required for React Flow v12 compatibility (`Record<string, unknown>` constraint on node data). |
| **Approval Node with 2 output handles** | Demonstrates graph branching complexity — "Approved" and "Rejected" paths, which is realistic for HR workflows. |

---

## How to Run

### Prerequisites
- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd hr-workflow-designer

# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## Features Implemented

### Core Requirements ✅

1. **Workflow Canvas (React Flow)**
   - Drag-and-drop nodes from sidebar onto canvas
   - Connect nodes with animated edges
   - Click to select nodes, Backspace/Delete to remove
   - Auto-validate constraints (Start node first, End node last)
   - 5 custom node types with color-coded visual design

2. **Node Configuration Forms**
   - **Start Node**: Title + dynamic key-value metadata pairs (add/remove)
   - **Task Node**: Title (required + validated), description, assignee, due date, custom fields
   - **Approval Node**: Title, approver role dropdown, auto-approve threshold
   - **Automated Step Node**: Title, action picker from mock API, **dynamic parameter inputs**
   - **End Node**: End message, summary flag toggle
   - All forms use controlled components with real-time canvas updates

3. **Mock API Layer**
   - `GET /automations` — returns 5 mock actions with parameter definitions
   - `POST /simulate` — accepts workflow JSON, traverses graph via BFS, returns step-by-step execution

4. **Workflow Sandbox Panel**
   - Serializes workflow graph
   - Validates structure (missing connections, cycles, orphan nodes)
   - Runs simulation via mock API
   - Displays step-by-step execution timeline with status badges

5. **Clean Architecture**
   - Separation of canvas, node, form, API, and store logic
   - Reusable type system with factory functions
   - Zustand store as single source of truth
   - Form structure extensible to new node types (just add interface + form component)

### Bonus Features ✅

- **Export/Import Workflow as JSON** — download/upload buttons in header
- **MiniMap** — built-in React Flow minimap with color-coded nodes
- **Zoom Controls** — built-in React Flow controls panel
- **Visual Validation** — validation errors displayed before simulation
- **Approval Branching** — two output handles (Approved/Rejected) per approval node

---

## What I Would Add With More Time

- **Undo/Redo** — using Zustand temporal middleware or custom command pattern
- **Auto-layout** — using dagre or elkjs for automatic node positioning
- **Workflow validation errors on nodes** — red borders/badges on invalid nodes directly on canvas
- **Node templates** — pre-built workflow templates (Onboarding, Leave Approval)
- **Drag handle refinement** — custom drag handles and connection validation rules
- **Unit tests** — Jest + React Testing Library for forms and validation logic
- **E2E tests** — Playwright for drag-and-drop and simulation flows
- **Storybook** — component documentation for each node type and form
- **Persistent storage** — localStorage or IndexedDB for saving workflows between sessions
- **Node version history** — track changes to node configurations over time

---

## Assumptions

1. This is a frontend-only prototype — no backend, auth, or database required.
2. Mock API responses are deterministic except for approval simulation (70% approve rate).
3. Workflows are directed acyclic graphs (DAGs) — cycles are flagged as validation errors.
4. Each workflow has exactly one Start node and at least one End node.
5. Node forms update the canvas in real-time (no "save" button needed).
6. The Automated Step Node's dynamic parameters are driven by the mock API response.
7. Tailwind CSS v4 (latest) is used with the Vite plugin — no `tailwind.config.js` file needed.

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 18.3 | UI framework |
| TypeScript | 5.7 | Type safety |
| Vite | 6.3 | Build tool & dev server |
| @xyflow/react | 12.6 | Visual workflow canvas |
| Zustand | 5.0 | State management |
| Tailwind CSS | 4.1 | Utility-first styling |
