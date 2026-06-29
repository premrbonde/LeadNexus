export interface DailyTrend {
  date: string;
  Conversations: number;
  Leads: number;
}

export interface ChannelPerformance {
  name: string;
  value: number;
  color: string;
}

export interface ConversionStage {
  stage: string;
  count: number;
}

export interface ResponseTimeItem {
  time: string;
  minutes: number;
}

export const dailyTrendData: DailyTrend[] = [
  { date: "May 6", Conversations: 80, Leads: 22 },
  { date: "May 7", Conversations: 165, Leads: 45 },
  { date: "May 8", Conversations: 405, Leads: 98 },
  { date: "May 9", Conversations: 280, Leads: 72 },
  { date: "May 10", Conversations: 380, Leads: 95 },
  { date: "May 11", Conversations: 275, Leads: 62 },
  { date: "May 12", Conversations: 512, Leads: 110 },
  { date: "May 13", Conversations: 605, Leads: 135 },
  { date: "May 14", Conversations: 395, Leads: 90 },
  { date: "May 15", Conversations: 420, Leads: 98 },
  { date: "May 16", Conversations: 485, Leads: 112 },
  { date: "May 17", Conversations: 652, Leads: 168 }
];

export const weeklyTrendData: DailyTrend[] = [
  { date: "Week 1", Conversations: 2200, Leads: 510 },
  { date: "Week 2", Conversations: 3100, Leads: 720 },
  { date: "Week 3", Conversations: 2900, Leads: 680 },
  { date: "Week 4", Conversations: 4300, Leads: 1040 }
];

export const monthlyTrendData: DailyTrend[] = [
  { date: "Jan", Conversations: 8500, Leads: 1980 },
  { date: "Feb", Conversations: 9900, Leads: 2300 },
  { date: "Mar", Conversations: 12400, Leads: 3100 },
  { date: "Apr", Conversations: 14800, Leads: 3900 },
  { date: "May", Conversations: 18900, Leads: 5100 }
];

export const channelPerformanceData: ChannelPerformance[] = [
  { name: "WhatsApp", value: 564, color: "#25D366" },
  { name: "Instagram", value: 342, color: "#E1306C" },
  { name: "Email", value: 256, color: "#EA4335" },
  { name: "Messenger", value: 184, color: "#0084FF" },
  { name: "Website", value: 132, color: "#E76F24" }
];

export const conversionFunnelData: ConversionStage[] = [
  { stage: "New Contacts", count: 1248 },
  { stage: "Qualified Leads", count: 312 },
  { stage: "Proposals Sent", count: 185 },
  { stage: "Won Contracts", count: 85 }
];

export const responseTimeTrendData: ResponseTimeItem[] = [
  { time: "9 AM", minutes: 8.5 },
  { time: "11 AM", minutes: 5.2 },
  { time: "1 PM", minutes: 4.8 },
  { time: "3 PM", minutes: 5.9 },
  { time: "5 PM", minutes: 3.4 },
  { time: "7 PM", minutes: 6.2 },
  { time: "9 PM", minutes: 7.8 }
];
