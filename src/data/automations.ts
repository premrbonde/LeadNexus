export interface WorkflowStep {
  id: string;
  type: 'trigger' | 'action' | 'condition';
  title: string;
  description: string;
  icon: string;
}

export interface AutomationWorkflow {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  steps: WorkflowStep[];
}

export const demoWorkflows: AutomationWorkflow[] = [
  {
    id: "wf_1",
    name: "Auto-Process Incoming Inquiries",
    description: "Triggers on new message, processes via AI, logs lead, assigns to industry expert and schedules reminder.",
    isActive: true,
    steps: [
      {
        id: "step_1",
        type: "trigger",
        title: "Message Received",
        description: "Runs when any message arrives on Email, WhatsApp, or Instagram.",
        icon: "MessageSquare"
      },
      {
        id: "step_2",
        type: "action",
        title: "AI Analysis & Summary",
        description: "LeadNexus AI extracts contact details, industry, and summarizes query.",
        icon: "Cpu"
      },
      {
        id: "step_3",
        type: "action",
        title: "Create Lead Card",
        description: "Creates entry in CRM database under New stage.",
        icon: "UserPlus"
      },
      {
        id: "step_4",
        type: "action",
        title: "Smart Assign Owner",
        description: "Assigns owner based on industry alignment (e.g. Real Estate to Sneha).",
        icon: "UserCheck"
      },
      {
        id: "step_5",
        type: "action",
        title: "Follow-up Reminder",
        description: "Creates calendar item and notifies agent if unresolved in 4 hours.",
        icon: "Bell"
      }
    ]
  },
  {
    id: "wf_2",
    name: "VIP Client Routing",
    description: "Schedules immediate routing and SMS notifications for high-priority enterprises.",
    isActive: false,
    steps: [
      {
        id: "w2_s1",
        type: "trigger",
        title: "Website Form Submitted",
        description: "Triggers when a demo request form is filled.",
        icon: "Layout"
      },
      {
        id: "w2_s2",
        type: "condition",
        title: "Check Company Size",
        description: "Checks if company size is greater than 100 employees.",
        icon: "Filter"
      },
      {
        id: "w2_s3",
        type: "action",
        title: "Flag as High Priority",
        description: "Sets priority field to 'High' and highlights inbox item.",
        icon: "Star"
      },
      {
        id: "w2_s4",
        type: "action",
        title: "Route to Account Director",
        description: "Directly assigns the lead to the Senior Account Director.",
        icon: "ShieldAlert"
      }
    ]
  }
];
