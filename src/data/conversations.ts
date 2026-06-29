import { demoCompanies, Company } from "./companies";
import { demoUsers, User } from "./users";

export interface Message {
  id: string;
  sender: 'customer' | 'agent' | 'system';
  text: string;
  timestamp: Date;
}

export interface TimelineEvent {
  id: string;
  action: string;
  timestamp: Date;
  details?: string;
}

export interface Conversation {
  id: string;
  channel: 'email' | 'whatsapp' | 'instagram' | 'website' | 'messenger';
  priority: 'low' | 'medium' | 'high';
  status: 'new' | 'qualified' | 'proposal' | 'won' | 'lost';
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAvatar: string;
  aiSummary: string;
  notes: string[];
  company: Company | null;
  owner: User | null;
  messages: Message[];
  timeline: TimelineEvent[];
  createdAt: Date;
}

// Hand-crafted high-fidelity detailed conversations for top-level interactions
const detailedConversations: Conversation[] = [
  {
    id: "conv_1",
    channel: "whatsapp",
    priority: "high",
    status: "qualified",
    customerName: "Aarav Sharma",
    customerEmail: "aarav.sharma@apexproperties.co",
    customerPhone: "+91 98765 43210",
    customerAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    aiSummary: "Prospect is looking to list 12 premium luxury villas in North Goa. Budget is high. Interested in standard SaaS pricing packages and API integrations for automated property syndication. Assigned to Sneha Reddy.",
    notes: [
      "Met at the Real Estate Expo last week. Very interested in our WhatsApp bulk broadcast feature.",
      "Sent pricing brochure for Elite package."
    ],
    company: demoCompanies[0], // Apex Properties
    owner: demoUsers[1], // Sneha
    createdAt: new Date(Date.now() - 1000 * 60 * 5), // 5m ago
    messages: [
      {
        id: "msg_1_1",
        sender: "customer",
        text: "Hi, I'm Aarav from Apex Properties. We have 12 luxury villas in Goa that we want to manage communications for. Can we set up a automated funnel for incoming queries on WhatsApp?",
        timestamp: new Date(Date.now() - 1000 * 60 * 30)
      },
      {
        id: "msg_1_2",
        sender: "system",
        text: "LeadNexus AI identified this contact as a High-Priority Lead in Real Estate industry. Category: Buying/Listing inquiry.",
        timestamp: new Date(Date.now() - 1000 * 60 * 29)
      },
      {
        id: "msg_1_3",
        sender: "agent",
        text: "Hello Aarav! Welcome to LeadNexus. Yes, we absolutely support WhatsApp automated workflows. We can hook your WhatsApp Business account up, automatically summarize customer requirements using our AI engine, and assign them to your sales reps. Would you like a quick video demo?",
        timestamp: new Date(Date.now() - 1000 * 60 * 20)
      },
      {
        id: "msg_1_4",
        sender: "customer",
        text: "That sounds perfect. How is the pricing structured? We get about 500 inquiries a day. Also, does it support CRM sync?",
        timestamp: new Date(Date.now() - 1000 * 60 * 5)
      }
    ],
    timeline: [
      { id: "t1_1", action: "Conversation Started", timestamp: new Date(Date.now() - 1000 * 60 * 30), details: "Inquiry received via WhatsApp Business channel" },
      { id: "t1_2", action: "AI Enrichment", timestamp: new Date(Date.now() - 1000 * 60 * 29), details: "Verified company details for Apex Properties" },
      { id: "t1_3", action: "Owner Assigned", timestamp: new Date(Date.now() - 1000 * 60 * 25), details: "Assigned to Sneha Reddy automatically based on Real Estate routing rule" },
      { id: "t1_4", action: "Lead Stage Updated", timestamp: new Date(Date.now() - 1000 * 60 * 24), details: "Moved from New to Qualified" }
    ]
  },
  {
    id: "conv_2",
    channel: "email",
    priority: "medium",
    status: "proposal",
    customerName: "Rohan Nanda",
    customerEmail: "rohan@brightminds.edu",
    customerPhone: "+91 91234 56789",
    customerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    aiSummary: "Director of Brightminds Academy seeking unified inbox for Student admissions support. Requires integrations across website widget and email channels. Reviewing proposal for Enterprise setup (50 seats).",
    notes: [
      "Discussed custom onboarding service for 15 administrators.",
      "Awaiting legal review of agreement draft sent on June 28th."
    ],
    company: demoCompanies[1], // Brightminds
    owner: demoUsers[2], // Aarav Mehta
    createdAt: new Date(Date.now() - 1000 * 60 * 20), // 20m ago
    messages: [
      {
        id: "msg_2_1",
        sender: "customer",
        text: "Dear Support Team, we are planning to migrate our student helpdesk to LeadNexus starting next semester. We need to confirm if historical email archives can be uploaded. We have around 10,000 previous correspondence emails in PST format.",
        timestamp: new Date(Date.now() - 1000 * 60 * 120)
      },
      {
        id: "msg_2_2",
        sender: "agent",
        text: "Hi Rohan, thanks for reaching out. Yes, we support importing email archives via IMAP sync or CSV upload. Our engineering team can assist you with the migration free of cost under the Enterprise Plan. I've attached the data migration datasheet for your reference.",
        timestamp: new Date(Date.now() - 1000 * 60 * 90)
      },
      {
        id: "msg_2_3",
        sender: "customer",
        text: "Excellent. I have shared the contract proposal with our legal counsel. Will get back to you with the signed copy by Wednesday.",
        timestamp: new Date(Date.now() - 1000 * 60 * 20)
      }
    ],
    timeline: [
      { id: "t2_1", action: "Email Received", timestamp: new Date(Date.now() - 1000 * 60 * 120), details: "Inquiry on migration capabilities" },
      { id: "t2_2", action: "Proposal Generated", timestamp: new Date(Date.now() - 1000 * 60 * 95), details: "Enterprise Plan quote of $1,200/mo sent to rohan@brightminds.edu" },
      { id: "t2_3", action: "Lead Stage Updated", timestamp: new Date(Date.now() - 1000 * 60 * 90), details: "Moved from Qualified to Proposal" }
    ]
  },
  {
    id: "conv_3",
    channel: "instagram",
    priority: "high",
    status: "new",
    customerName: "Kriti Sen",
    customerEmail: "kriti@vogue.in",
    customerPhone: "+91 99887 76655",
    customerAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    aiSummary: "Influencer coordinator at Vogue Retail. Wants to unify direct messages from Instagram Business handle into the support workspace. High brand value target.",
    notes: [
      "Inquired about handling multi-agent access for a single Instagram handle.",
      "Stressed the need for fast response time to DMs during seasonal collection drops."
    ],
    company: demoCompanies[5], // Vogue Retail
    owner: demoUsers[1], // Sneha Reddy
    createdAt: new Date(Date.now() - 1000 * 60 * 45), // 45m ago
    messages: [
      {
        id: "msg_3_1",
        sender: "customer",
        text: "Hi, love your app interface. We run a retail brand on IG with 500k followers and get flooded with DMs about order statuses. Can we route these DMs to multiple support agents in LeadNexus?",
        timestamp: new Date(Date.now() - 1000 * 60 * 45)
      }
    ],
    timeline: [
      { id: "t3_1", action: "Instagram DM Received", timestamp: new Date(Date.now() - 1000 * 60 * 45), details: "Inquiry regarding multi-agent support for IG Direct" },
      { id: "t3_2", action: "Lead Created", timestamp: new Date(Date.now() - 1000 * 60 * 44), details: "Automatically captured contact Kriti Sen from profile data" }
    ]
  },
  {
    id: "conv_4",
    channel: "website",
    priority: "medium",
    status: "won",
    customerName: "Aditya Roy",
    customerEmail: "aditya@wanderlust.com",
    customerPhone: "+91 92233 44556",
    customerAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    aiSummary: "Operation Lead for Wanderlust Travels. Successfully signed up for Pro Package ($249/mo) after a successful trial. Workspace is active and WhatsApp Business API is fully synchronized.",
    notes: [
      "Trial converted on Day 6.",
      "Assigned onboarding team to set up automation triggers for ticket updates."
    ],
    company: demoCompanies[2], // Wanderlust
    owner: demoUsers[3], // Vikram Support
    createdAt: new Date(Date.now() - 1000 * 60 * 90), // 90m ago
    messages: [
      {
        id: "msg_4_1",
        sender: "customer",
        text: "Hello! We finished our integration testing on our sandbox workspace and everything works well. We'd like to activate our paid plan.",
        timestamp: new Date(Date.now() - 1000 * 60 * 180)
      },
      {
        id: "msg_4_2",
        sender: "agent",
        text: "Hi Aditya, that's awesome news. I've sent you the checkout link. Once you input the payment details, your subscription will be live and your message limits will be lifted.",
        timestamp: new Date(Date.now() - 1000 * 60 * 120)
      },
      {
        id: "msg_4_3",
        sender: "customer",
        text: "All done! Plan activated and working perfectly. Thank you guys for the excellent support during onboarding.",
        timestamp: new Date(Date.now() - 1000 * 60 * 90)
      }
    ],
    timeline: [
      { id: "t4_1", action: "Trial Signup", timestamp: new Date(Date.now() - 1000 * 60 * 600), details: "Initiated trial workspace from website form" },
      { id: "t4_2", action: "Payment Successful", timestamp: new Date(Date.now() - 1000 * 60 * 92), details: "Pro Plan subscription activated" },
      { id: "t4_3", action: "Lead Stage Updated", timestamp: new Date(Date.now() - 1000 * 60 * 90), details: "Moved status to WON" }
    ]
  },
  {
    id: "conv_5",
    channel: "messenger",
    priority: "low",
    status: "lost",
    customerName: "Vikram Malhotra",
    customerEmail: "vikram.malhotra@nova.com",
    customerPhone: "+91 88776 65544",
    customerAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    aiSummary: "Purchasing agent at Nova Manufacturing. Investigated custom automated workflows for floor workers. Leads marked as lost due to budget limitations and lack of mobile app offline mode.",
    notes: [
      "Prospect was looking for a completely offline on-premise system.",
      "Nurture campaign active for future cloud migration."
    ],
    company: demoCompanies[6], // Nova Mfg
    owner: demoUsers[4], // Neha Patel
    createdAt: new Date(Date.now() - 1000 * 60 * 180), // 3h ago
    messages: [
      {
        id: "msg_5_1",
        sender: "customer",
        text: "Hi, does your chatbot workflow work without internet connectivity on local tablets? We run a steel mill and connectivity is poor on the floor.",
        timestamp: new Date(Date.now() - 1000 * 60 * 300)
      },
      {
        id: "msg_5_2",
        sender: "agent",
        text: "Hi Vikram, LeadNexus is a cloud-based platform and requires an active internet connection to synchronize messages, run AI summaries, and distribute queries. We do not support a local offline deployment.",
        timestamp: new Date(Date.now() - 1000 * 60 * 240)
      },
      {
        id: "msg_5_3",
        sender: "customer",
        text: "Ah, I see. In that case, this won't fit our current operational requirements. Thanks for clarifying.",
        timestamp: new Date(Date.now() - 1000 * 60 * 180)
      }
    ],
    timeline: [
      { id: "t5_1", action: "Messenger Inquiry", timestamp: new Date(Date.now() - 1000 * 60 * 300), details: "Inquiry on offline support" },
      { id: "t5_2", action: "Lead Stage Updated", timestamp: new Date(Date.now() - 1000 * 60 * 180), details: "Marked as LOST - Feature mismatch" }
    ]
  }
];

// Programmatic Generator for the remaining 145 items to reach a total of 150 items.
const firstNames = [
  "Amit", "Priya", "Rahul", "Anjali", "Kabir", "Neha", "Arjun", "Divya", "Siddharth", "Ishita",
  "Raj", "Simran", "Vijay", "Meera", "Kunal", "Tanvi", "Abhishek", "Kavita", "Rohan", "Pooja",
  "Samir", "Ritu", "Deepak", "Asha", "Sanjay", "Geeta", "Vikrant", "Komal", "Dev", "Swati",
  "John", "Sarah", "David", "Emily", "Michael", "Jessica", "James", "Amanda", "Robert", "Ashley"
];

const lastNames = [
  "Sharma", "Verma", "Patel", "Reddy", "Mehta", "Singh", "Nair", "Bose", "Joshi", "Kapoor",
  "Sen", "Gupta", "Rao", "Chawla", "Bhardwaj", "Deshmukh", "Pillai", "Das", "Roy", "Malhotra",
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Miller", "Davis", "Garcia", "Rodriguez", "Wilson"
];

const industries = ["Digital Marketing", "Real Estate", "Education", "Travel", "Events", "Manufacturing", "Healthcare", "Retail"];
const channels = ["email", "whatsapp", "instagram", "website", "messenger"] as const;
const priorities = ["low", "medium", "high"] as const;
const statuses = ["new", "qualified", "proposal", "won", "lost"] as const;

const customerMessageTemplates = [
  "Hi, I saw your product online. Can you share more details about your pricing plans?",
  "Hello, we are looking for a customer conversation solution for our sales team of 25. Can we schedule a demo call?",
  "Greetings, does LeadNexus integrate with Salesforce or HubSpot directly? We need automatic sync.",
  "Hi team, we're having trouble setting up our custom domain for email sending. Any docs on this?",
  "Hey, is there a mobile app available for LeadNexus? We have reps on the move all day.",
  "Our marketing team wants to run WhatsApp bulk broadcasts. What is the WhatsApp template approval process like?",
  "We are launching a new marketing campaign next week and expect a surge in inquiries. Can we handle 5000+ chats?",
  "Can you clarify if the AI summary feature supports languages other than English, specifically Hindi and Spanish?",
  "I have activated the trial account, but I don't see any analytics dashboard widgets. Can you check my setup?",
  "Is it possible to assign custom lead stages in the conversation sidebar or is it locked to default status?",
  "Hi! Do you offer discounts for non-profit educational institutions? We need 5 admin seats.",
  "Can we setup automatic notifications to our WhatsApp group whenever a lead is qualified?",
  "We have a custom database on Postgres. Can we export lead details via webhook in real-time?",
  "What is the average response time SLA for your Enterprise support tier? We need 24/7 coverage.",
  "The dashboard loading speed is fantastic. Quick question: is there a limit on internal notes per lead?"
];

const agentMessageTemplates = [
  "Hello! Thank you for reaching out. Yes, we support custom integrations and have a fully documented REST API. I can send over the link to our developer portal.",
  "Hi there. I would love to schedule a demo call for your team. You can pick a convenient time on my calendar here: calendly.com/leadnexus-demo",
  "Thanks for the inquiry. Regarding pricing, our Pro tier is $249/mo, billed annually. It includes up to 30 custom agent seats.",
  "Understood. The WhatsApp template approval usually takes about 2 to 24 hours directly from Meta. We guide you through the submission process in our dashboard.",
  "Yes! LeadNexus supports translation in over 40 languages, including Hindi and Spanish. The AI summaries are generated in your workspace language.",
  "Great to hear! I've checked your trial workspace, and everything looks active. I am assigning our onboarding specialist to walk you through the analytics setup.",
  "Sure, we do offer a 20% discount for educational and non-profit organizations. I can apply this coupon code to your billing profile.",
  "Webhooks are fully supported on our Platform plan. You can trigger payload dispatches on stage updates, notes added, or new DMs received.",
  "Our Enterprise SLA guarantees a response within 30 minutes for critical issues. We assign a dedicated account engineer to your workspace.",
  "Excellent question. There is no limit on internal notes. You can write as many comments, log call summaries, or add attachments as needed."
];

export const generateConversations = (): Conversation[] => {
  const list = [...detailedConversations];

  for (let i = 6; i <= 150; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const customerName = `${firstName} ${lastName}`;
    const cleanName = customerName.toLowerCase().replace(/\s+/g, '.');
    const customerEmail = `${cleanName}@gmail.com`;
    const customerPhone = `+91 ${90000 + Math.floor(Math.random() * 9999)} ${10000 + Math.floor(Math.random() * 89999)}`;
    const gender = Math.random() > 0.5 ? "men" : "women";
    const imageId = Math.floor(Math.random() * 50) + 1;
    const customerAvatar = `https://randomuser.me/api/portraits/${gender}/${imageId}.jpg`;

    const channel = channels[Math.floor(Math.random() * channels.length)];
    const priority = priorities[Math.floor(Math.random() * priorities.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    const companyIndex = Math.floor(Math.random() * demoCompanies.length);
    const company = Math.random() > 0.3 ? demoCompanies[companyIndex] : null;

    const ownerIndex = Math.floor(Math.random() * demoUsers.length);
    const owner = Math.random() > 0.2 ? demoUsers[ownerIndex] : null;

    const industry = company ? company.industry : industries[Math.floor(Math.random() * industries.length)];

    // Time generation: distribute over the last 7 days
    const timeOffsetHours = Math.floor(Math.random() * 168) + 1; // up to 7 days
    const createdAt = new Date(Date.now() - 1000 * 60 * 60 * timeOffsetHours);

    // Messages
    const customerMsg = customerMessageTemplates[Math.floor(Math.random() * customerMessageTemplates.length)];
    const messages: Message[] = [
      {
        id: `msg_${i}_1`,
        sender: "customer",
        text: customerMsg,
        timestamp: new Date(createdAt.getTime())
      }
    ];

    if (status !== "new" && Math.random() > 0.4) {
      const agentMsg = agentMessageTemplates[Math.floor(Math.random() * agentMessageTemplates.length)];
      messages.push({
        id: `msg_${i}_2`,
        sender: "agent",
        text: agentMsg,
        timestamp: new Date(createdAt.getTime() + 1000 * 60 * 15) // 15 mins later
      });
      
      if (Math.random() > 0.5) {
        messages.push({
          id: `msg_${i}_3`,
          sender: "customer",
          text: "Thanks, that makes sense. I will speak with my team and get back to you.",
          timestamp: new Date(createdAt.getTime() + 1000 * 60 * 60 * 2) // 2 hours later
        });
      }
    }

    // AI Summary
    const aiSummary = `Prospect is asking from ${company?.name || 'Self-Employed'} (Sector: ${industry}). Main inquiry is regarding: "${customerMsg.substring(0, 50)}...". Channels prioritized: ${channel.toUpperCase()}. Lead priority is marked as ${priority.toUpperCase()} and stage is currently ${status.toUpperCase()}.`;

    // Notes
    const notesCount = Math.floor(Math.random() * 3);
    const notes: string[] = [];
    for (let n = 0; n < notesCount; n++) {
      notes.push(`Simulated CRM note: Customer indicated strong interest in ${industry} customized dashboards.`);
    }

    // Timeline
    const timeline: TimelineEvent[] = [
      { id: `t_${i}_1`, action: "Conversation Created", timestamp: createdAt, details: `Received query via ${channel}` }
    ];
    if (owner) {
      timeline.push({ id: `t_${i}_2`, action: "Assigned Owner", timestamp: new Date(createdAt.getTime() + 1000 * 60 * 2), details: `Assigned to ${owner.name}` });
    }
    if (status === "qualified" || status === "proposal" || status === "won") {
      timeline.push({ id: `t_${i}_3`, action: "Stage Promoted", timestamp: new Date(createdAt.getTime() + 1000 * 60 * 60), details: `Moved to ${status}` });
    }

    list.push({
      id: `conv_${i}`,
      channel,
      priority,
      status,
      customerName,
      customerEmail,
      customerPhone,
      customerAvatar,
      aiSummary,
      notes,
      company,
      owner,
      messages,
      timeline,
      createdAt
    });
  }

  // Sort by createdAt descending so newest are first
  return list.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
};

export const demoConversations: Conversation[] = generateConversations();
export type { Conversation as DemoConversation };
export { detailedConversations };
