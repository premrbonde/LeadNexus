"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  Users,
  TrendingUp,
  Award,
  ArrowUpRight,
  MessageCircle,
  Mail,
  Globe,
  Eye,
  Activity,
  Plus
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { useDemoData } from "../../context/DemoDataContext";
import { dailyTrendData, channelPerformanceData } from "../../data/analytics";
import Link from "next/link";

// Custom inline Instagram SVG icon to ensure compilation safety
const Instagram = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// Custom inline Facebook SVG icon to ensure compilation safety
const Facebook = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function DashboardPage() {
  const { conversations, activities, users } = useDemoData();

  // Calculate statistics from context
  const totalConversations = conversations.length;
  const qualifiedLeads = conversations.filter(c => c.status === "qualified" || c.status === "proposal" || c.status === "won").length;
  const wonLeads = conversations.filter(c => c.status === "won").length;
  const conversionRate = totalConversations > 0 ? Math.round((wonLeads / totalConversations) * 100) : 0;
  
  // Format numbers nicely
  const stats = [
    {
      id: "conversations",
      title: "Conversations",
      value: "1,248", // Seeded mock matching design
      change: "+23%",
      changeType: "up",
      icon: MessageSquare,
      iconColor: "text-primary bg-primary/10",
      description: "vs last 7 days"
    },
    {
      id: "leads",
      title: "Leads Generated",
      value: "312",
      change: "+18%",
      changeType: "up",
      icon: Users,
      iconColor: "text-secondary bg-secondary/10",
      description: "vs last 7 days"
    },
    {
      id: "conversion",
      title: "Conversion Rate",
      value: "28%",
      change: "+32%",
      changeType: "up",
      icon: TrendingUp,
      iconColor: "text-brand-success bg-brand-success/10",
      description: "vs last 7 days"
    },
    {
      id: "sales",
      title: "Sales Qualified",
      value: "85",
      change: "+15%",
      changeType: "up",
      icon: Award,
      iconColor: "text-brand-warning bg-brand-warning/10",
      description: "vs last 7 days"
    }
  ];

  // Colors for lead sources donut chart
  const PIE_COLORS = ["#E76F24", "#A7967D", "#4A3A2A", "#F6F2EC", "#ECEAE6", "#D97706"];
  const pieData = [
    { name: "WhatsApp", value: 45 },
    { name: "Instagram", value: 20 },
    { name: "Website", value: 15 },
    { name: "Email", value: 10 },
    { name: "Messenger", value: 7 },
    { name: "Other", value: 3 }
  ];

  // Channel helper for icon and color mapping
  const getChannelIcon = (type: string) => {
    switch (type) {
      case "whatsapp":
        return <div className="p-1.5 rounded-lg bg-[#25D366]/10 text-[#25D366]"><MessageCircle className="w-4 h-4" /></div>;
      case "instagram":
        return <div className="p-1.5 rounded-lg bg-[#E1306C]/10 text-[#E1306C]"><Instagram className="w-4 h-4" /></div>;
      case "email":
        return <div className="p-1.5 rounded-lg bg-[#EA4335]/10 text-[#EA4335]"><Mail className="w-4 h-4" /></div>;
      case "website":
        return <div className="p-1.5 rounded-lg bg-[#E76F24]/10 text-[#E76F24]"><Globe className="w-4 h-4" /></div>;
      case "messenger":
        return <div className="p-1.5 rounded-lg bg-[#0084FF]/10 text-[#0084FF]"><Facebook className="w-4 h-4" /></div>;
      default:
        return <div className="p-1.5 rounded-lg bg-[#4A3A2A]/10 text-[#4A3A2A]"><Activity className="w-4 h-4" /></div>;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  } as const;

  // Get first 5 conversations for the list
  const recentLeads = conversations.slice(0, 5);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-8 w-full"
    >
      {/* Welcome Message */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text">Dashboard</h1>
          <p className="text-sm text-brand-secondary mt-1">
            Welcome back, Rohit! Here's what's happening with your conversations.
          </p>
        </div>
      </motion.div>

      {/* Stats Cards Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.id}
              className="bg-white border border-brand-border rounded-2xl-brand p-6 hover:shadow-sm transition-all duration-300 group"
            >
              <div className="flex justify-between items-start">
                <div className={`p-2.5 rounded-xl ${stat.iconColor} transition-transform group-hover:scale-105 duration-300`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-success bg-brand-success/10 px-2 py-0.5 rounded-full">
                  <span>{stat.change}</span>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-xs font-medium text-brand-secondary">{stat.title}</p>
                <h3 className="text-2xl font-bold tracking-tight text-brand-text mt-1">{stat.value}</h3>
                <p className="text-[10px] text-brand-success mt-1.5 flex items-center gap-1">
                  <span>↑ {stat.change}</span>
                  <span className="text-brand-secondary">{stat.description}</span>
                </p>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Graphs & Live feed row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Conversations Chart - Takes 2/3 width */}
        <div className="lg:col-span-2 bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-brand-text">Conversations Overview</h3>
              <p className="text-[11px] text-brand-secondary">Daily incoming customer conversation trends</p>
            </div>
            <select className="px-2.5 py-1 text-xs rounded-xl border border-brand-border bg-white text-brand-secondary hover:text-brand-text transition-colors outline-none cursor-pointer">
              <option>All Channels</option>
              <option>WhatsApp</option>
              <option>Email</option>
              <option>Instagram</option>
              <option>Website</option>
            </select>
          </div>

          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyTrendData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorConversations" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E76F24" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#E76F24" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#6F6F6F" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#6F6F6F" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#FFFFFF", borderRadius: "12px", borderColor: "#ECEAE6" }}
                  labelStyle={{ fontWeight: "bold", color: "#1E1E1E", fontSize: "11px" }}
                  itemStyle={{ color: "#E76F24", fontSize: "11px" }}
                />
                <Area
                  type="monotone"
                  dataKey="Conversations"
                  stroke="#E76F24"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorConversations)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-xs text-brand-secondary border-t border-brand-border/40 pt-4">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="font-medium text-brand-text">Conversations</span>
          </div>
        </div>

        {/* Live Feed - Takes 1/3 width */}
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-brand-text">Live Feed</h3>
              <p className="text-[11px] text-brand-secondary">Real-time chat activity logs</p>
            </div>
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-success opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-success"></span>
            </span>
          </div>

          <div className="flex-1 flex flex-col gap-4 overflow-y-auto max-h-64 pr-1">
            {activities.slice(0, 5).map((act) => (
              <div key={act.id} className="flex gap-3 items-start group">
                <div className="mt-0.5 flex-shrink-0">
                  {getChannelIcon(act.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline gap-2">
                    <p className="text-xs font-semibold text-brand-text truncate group-hover:text-primary transition-colors">
                      {act.title}
                    </p>
                    <span className="text-[9px] text-brand-secondary flex-shrink-0">{act.timeAgo}</span>
                  </div>
                  <p className="text-[10px] text-brand-secondary leading-normal mt-0.5">{act.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-brand-border/40 pt-4 text-center">
            <Link
              href="/inbox"
              className="text-xs font-bold text-primary hover:underline flex items-center justify-center gap-1"
            >
              <span>View all activity</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Bottom Row - Donut, Progress, Recent Leads */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Leads by Source */}
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-4">
          <div>
            <h3 className="text-sm font-bold text-brand-text">Leads by Source</h3>
            <p className="text-[11px] text-brand-secondary">Traffic channel breakdown</p>
          </div>

          <div className="h-44 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "#FFFFFF", borderRadius: "12px", borderColor: "#ECEAE6" }}
                  itemStyle={{ fontSize: "11px" }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-brand-text">312</span>
              <span className="text-[9px] text-brand-secondary uppercase tracking-wider font-semibold">Total</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[10px] text-brand-secondary pt-2">
            {pieData.map((d, index) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[index] }} />
                  <span className="font-medium text-brand-text">{d.name}</span>
                </div>
                <span>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Channels */}
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-brand-text">Top Performing Channels</h3>
              <p className="text-[11px] text-brand-secondary">Highest incoming message volume</p>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between py-2 gap-4">
            {channelPerformanceData.map((chan, i) => {
              const maxVal = Math.max(...channelPerformanceData.map(c => c.value));
              const pct = (chan.value / maxVal) * 100;
              return (
                <div key={chan.name} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      {getChannelIcon(chan.name.toLowerCase())}
                      <span className="font-semibold text-brand-text">{chan.name}</span>
                    </div>
                    <span className="font-semibold text-brand-text">{chan.value}</span>
                  </div>
                  <div className="h-1.5 w-full bg-brand-hover rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-1000"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-brand-border/40 pt-4 text-center">
            <Link
              href="/analytics"
              className="text-xs font-bold text-primary hover:underline"
            >
              View detailed analytics
            </Link>
          </div>
        </div>

        {/* Recent Leads */}
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-4">
          <div>
            <h3 className="text-sm font-bold text-brand-text">Recent Leads</h3>
            <p className="text-[11px] text-brand-secondary">New incoming CRM contact records</p>
          </div>

          <div className="flex-grow flex flex-col gap-3 overflow-y-auto max-h-64 pr-1">
            {recentLeads.map((lead) => (
              <div key={lead.id} className="flex items-center justify-between p-2 rounded-xl hover:bg-brand-hover/50 transition-colors">
                <div className="flex items-center gap-3">
                  <img
                    src={lead.customerAvatar || "https://randomuser.me/api/portraits/men/1.jpg"}
                    alt={lead.customerName}
                    className="w-8 h-8 rounded-full object-cover ring-1 ring-brand-border"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-brand-text">{lead.customerName}</h4>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[9px] text-brand-secondary bg-brand-bg px-1.5 py-0.5 rounded font-medium capitalize">
                        {lead.status === "new" ? "Inquiry" : lead.status}
                      </span>
                      <span className="text-[9px] text-brand-secondary capitalize">{lead.channel}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <Link
                    href={`/inbox?id=${lead.id}`}
                    className="text-[10px] font-semibold text-primary hover:underline"
                  >
                    Details
                  </Link>
                  <p className="text-[9px] text-brand-secondary mt-1">2m ago</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-brand-border/40 pt-4 text-center">
            <Link
              href="/leads"
              className="text-xs font-bold text-primary hover:underline flex items-center justify-center gap-1"
            >
              <span>View all leads</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
