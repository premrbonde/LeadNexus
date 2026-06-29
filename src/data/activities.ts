export interface WorkspaceActivity {
  id: string;
  type: 'whatsapp' | 'email' | 'instagram' | 'website' | 'messenger' | 'system';
  title: string;
  description: string;
  timeAgo: string;
  timestamp: Date;
}

export const demoActivities: WorkspaceActivity[] = [
  {
    id: "act_1",
    type: "whatsapp",
    title: "New message on WhatsApp",
    description: "Pricing inquiry from Aarav Sharma for 12 luxury Goan villas",
    timeAgo: "2m ago",
    timestamp: new Date(Date.now() - 1000 * 60 * 2)
  },
  {
    id: "act_2",
    type: "instagram",
    title: "New lead from Instagram",
    description: "Kriti Sen from Vogue Retail wants order status routing details",
    timeAgo: "5m ago",
    timestamp: new Date(Date.now() - 1000 * 60 * 5)
  },
  {
    id: "act_3",
    type: "email",
    title: "Email proposal response",
    description: "Rohan Nanda from Brightminds Academy sent draft contract comments",
    timeAgo: "10m ago",
    timestamp: new Date(Date.now() - 1000 * 60 * 10)
  },
  {
    id: "act_4",
    type: "website",
    title: "New form submission",
    description: "Aditya Roy from Wanderlust Travels requested onboarding checklist",
    timeAgo: "15m ago",
    timestamp: new Date(Date.now() - 1000 * 60 * 15)
  },
  {
    id: "act_5",
    type: "messenger",
    title: "New message on Messenger",
    description: "Vikram Malhotra from Nova Mfg asked about cloud sync settings",
    timeAgo: "20m ago",
    timestamp: new Date(Date.now() - 1000 * 60 * 20)
  },
  {
    id: "act_6",
    type: "system",
    title: "Automation Triggered",
    description: "Rule 'Auto-Assign Real Estate' executed for Aarav Sharma",
    timeAgo: "25m ago",
    timestamp: new Date(Date.now() - 1000 * 60 * 25)
  },
  {
    id: "act_7",
    type: "system",
    title: "Lead Qualified",
    description: "Lead Kriti Sen status upgraded to 'Qualified' by LeadNexus AI",
    timeAgo: "30m ago",
    timestamp: new Date(Date.now() - 1000 * 60 * 30)
  }
];
