export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
  timeAgo: string;
  createdAt: Date;
}

export const demoNotifications: SystemNotification[] = [
  {
    id: "not_1",
    title: "High Priority Lead",
    message: "Aarav Sharma has been flagged as high-priority via WhatsApp.",
    isRead: false,
    timeAgo: "2m ago",
    createdAt: new Date(Date.now() - 1000 * 60 * 2)
  },
  {
    id: "not_2",
    title: "Integration Connected",
    message: "Your WhatsApp Business API integration has been successfully activated.",
    isRead: false,
    timeAgo: "1h ago",
    createdAt: new Date(Date.now() - 1000 * 60 * 60)
  },
  {
    id: "not_3",
    title: "Monthly Reports Ready",
    message: "The conversation volume and response time metrics report is ready for download.",
    isRead: true,
    timeAgo: "1d ago",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24)
  }
];
