export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'Admin' | 'Sales' | 'Support' | 'Manager';
  status: 'Online' | 'Offline' | 'Busy';
  performance: {
    leadsClosed: number;
    avgResponseTimeMin: number;
    conversationsHandled: number;
  };
}

export const demoUsers: User[] = [
  {
    id: "user_rohit",
    name: "Rohit Sharma",
    email: "rohit@leadnexus.ai",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    role: "Admin",
    status: "Online",
    performance: {
      leadsClosed: 142,
      avgResponseTimeMin: 4.2,
      conversationsHandled: 852
    }
  },
  {
    id: "user_sneha",
    name: "Sneha Reddy",
    email: "sneha@leadnexus.ai",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    role: "Sales",
    status: "Online",
    performance: {
      leadsClosed: 98,
      avgResponseTimeMin: 6.5,
      conversationsHandled: 642
    }
  },
  {
    id: "user_aarav",
    name: "Aarav Mehta",
    email: "aarav@leadnexus.ai",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    role: "Manager",
    status: "Busy",
    performance: {
      leadsClosed: 120,
      avgResponseTimeMin: 5.1,
      conversationsHandled: 712
    }
  },
  {
    id: "user_vikram",
    name: "Vikram Singh",
    email: "vikram@leadnexus.ai",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    role: "Support",
    status: "Online",
    performance: {
      leadsClosed: 45,
      avgResponseTimeMin: 2.8,
      conversationsHandled: 1205
    }
  },
  {
    id: "user_neha",
    name: "Neha Patel",
    email: "neha@leadnexus.ai",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80",
    role: "Sales",
    status: "Offline",
    performance: {
      leadsClosed: 74,
      avgResponseTimeMin: 8.2,
      conversationsHandled: 498
    }
  }
];

export const getCurrentUser = () => demoUsers[0];
