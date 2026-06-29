export interface IntegrationItem {
  id: string;
  name: string;
  tagline: string;
  type: 'email' | 'whatsapp' | 'instagram' | 'website' | 'messenger';
  connected: boolean;
  avatar: string;
  description: string;
  apiDocsUrl: string;
}

export const demoIntegrations: IntegrationItem[] = [
  {
    id: "int_gmail",
    name: "Gmail Business",
    tagline: "Sync customer mail support",
    type: "email",
    connected: true,
    avatar: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=80&auto=format&fit=crop&q=80",
    description: "Monitors your support@company.com inbox. Automatically pulls threads into LeadNexus and links them to customer profiles.",
    apiDocsUrl: "/help/gmail"
  },
  {
    id: "int_whatsapp",
    name: "WhatsApp Business API",
    tagline: "Message clients directly via Meta",
    type: "whatsapp",
    connected: true,
    avatar: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=80&auto=format&fit=crop&q=80",
    description: "Allows sending and receiving bulk templates, documents, and real-time customer support messaging directly over WhatsApp.",
    apiDocsUrl: "/help/whatsapp"
  },
  {
    id: "int_instagram",
    name: "Instagram Direct Messaging",
    tagline: "Interact with brand followers",
    type: "instagram",
    connected: true,
    avatar: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=80&auto=format&fit=crop&q=80",
    description: "Unifies Instagram direct messages, story mentions, and feedback replies into your central conversational hub.",
    apiDocsUrl: "/help/instagram"
  },
  {
    id: "int_website",
    name: "LeadNexus Web Widget",
    tagline: "Capture inbound leads on your site",
    type: "website",
    connected: true,
    avatar: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=80&auto=format&fit=crop&q=80",
    description: "Embedding script for static or dynamic sites. Greets visitors, runs pre-qualification questions, and loads web chat.",
    apiDocsUrl: "/help/widget"
  },
  {
    id: "int_messenger",
    name: "Facebook Messenger Business",
    tagline: "Handle Facebook page chats",
    type: "messenger",
    connected: false,
    avatar: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=80&auto=format&fit=crop&q=80",
    description: "Connects your Facebook Business pages to direct messages, syncing customer profiles with standard page routing rules.",
    apiDocsUrl: "/help/messenger"
  }
];
