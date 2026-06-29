"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  Clock,
  Zap,
  ChevronDown,
  Calendar,
  MessageSquare,
  Users,
  Award,
  Globe,
  Mail,
  MessageCircle,
  Activity
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from "recharts";
import { useDemoData } from "../../context/DemoDataContext";
import {
  dailyTrendData,
  weeklyTrendData,
  monthlyTrendData,
  channelPerformanceData,
  conversionFunnelData,
  responseTimeTrendData
} from "../../data/analytics";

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

type TimeframeType = "daily" | "weekly" | "monthly";

export default function AnalyticsPage() {
  const { users } = useDemoData();
  const [timeframe, setTimeframe] = useState<TimeframeType>("daily");

  // Select chart trend data based on timeframe
  const activeTrendData = useMemo(() => {
    switch (timeframe) {
      case "weekly":
        return weeklyTrendData;
      case "monthly":
        return monthlyTrendData;
      case "daily":
      default:
        return dailyTrendData;
    }
  }, [timeframe]);

  // Channel helper details
  const getChannelIcon = (type: string) => {
    switch (type) {
      case "whatsapp":
        return <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />;
      case "instagram":
        return <Instagram className="w-3.5 h-3.5 text-[#E1306C]" />;
      case "email":
        return <Mail className="w-3.5 h-3.5 text-[#EA4335]" />;
      case "website":
        return <Globe className="w-3.5 h-3.5 text-[#E76F24]" />;
      case "messenger":
        return <Facebook className="w-3.5 h-3.5 text-[#0084FF]" />;
      default:
        return <Activity className="w-3.5 h-3.5 text-brand-secondary" />;
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full select-none">
      {/* Title & Timeframe Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text">Analytics</h1>
          <p className="text-sm text-brand-secondary mt-1">
            Analyze team productivity, channel efficiency, and pipeline conversion trends.
          </p>
        </div>

        {/* Timeframe selector */}
        <div className="flex items-center gap-1 bg-white border border-brand-border p-1 rounded-xl shadow-sm self-start">
          {(["daily", "weekly", "monthly"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
                timeframe === t
                  ? "bg-primary text-white shadow-sm"
                  : "text-brand-secondary hover:text-brand-text hover:bg-brand-hover/50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold text-brand-secondary">Avg Response Time</span>
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-2xl font-bold tracking-tight text-brand-text mt-3">4.2 min</h3>
          <p className="text-[10px] text-brand-success mt-1.5">
            ↓ 1.2 min <span className="text-brand-secondary">vs last week</span>
          </p>
        </div>

        <div className="bg-white border border-brand-border rounded-2xl-brand p-6">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold text-brand-secondary">Total Contacts</span>
            <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-2xl font-bold tracking-tight text-brand-text mt-3">1,248</h3>
          <p className="text-[10px] text-brand-success mt-1.5">
            ↑ 23% <span className="text-brand-secondary">vs last week</span>
          </p>
        </div>

        <div className="bg-white border border-brand-border rounded-2xl-brand p-6">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold text-brand-secondary">Leads Converted</span>
            <div className="p-2 rounded-lg bg-brand-success/10 text-brand-success">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-2xl font-bold tracking-tight text-brand-text mt-3">28%</h3>
          <p className="text-[10px] text-brand-success mt-1.5">
            ↑ 4.2% <span className="text-brand-secondary">vs last month</span>
          </p>
        </div>

        <div className="bg-white border border-brand-border rounded-2xl-brand p-6">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold text-brand-secondary">Top Channel</span>
            <div className="p-2 rounded-lg bg-brand-warning/10 text-brand-warning">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-2xl font-bold tracking-tight text-brand-text mt-3">WhatsApp</h3>
          <p className="text-[10px] text-brand-secondary mt-1.5">
            Holds <span className="font-semibold text-brand-text">45%</span> of volume
          </p>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Conversations & Leads Trend (Area Chart) */}
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-4">
          <div>
            <h3 className="text-sm font-bold text-brand-text">Conversations & Leads Trend</h3>
            <p className="text-[11px] text-brand-secondary">Volume analytics comparison</p>
          </div>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activeTrendData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorConv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E76F24" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#E76F24" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A7967D" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#A7967D" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#6F6F6F" tickLine={false} axisLine={false} />
                <YAxis stroke="#6F6F6F" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#FFFFFF", borderRadius: "12px", borderColor: "#ECEAE6" }} />
                <Area type="monotone" dataKey="Conversations" stroke="#E76F24" strokeWidth={2} fillOpacity={1} fill="url(#colorConv)" />
                <Area type="monotone" dataKey="Leads" stroke="#A7967D" strokeWidth={2} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 text-xs font-semibold pt-2 border-t border-brand-border/40">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E76F24]" />
              <span className="text-brand-text">Conversations</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#A7967D]" />
              <span className="text-brand-text">Leads Generated</span>
            </div>
          </div>
        </div>

        {/* Lead Conversion Funnel (Bar Chart) */}
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-4">
          <div>
            <h3 className="text-sm font-bold text-brand-text">Lead Conversion Funnel</h3>
            <p className="text-[11px] text-brand-secondary">Volume metrics per pipeline stage</p>
          </div>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conversionFunnelData} layout="vertical" margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <XAxis type="number" stroke="#6F6F6F" tickLine={false} axisLine={false} />
                <YAxis dataKey="stage" type="category" stroke="#6F6F6F" tickLine={false} axisLine={false} width={100} />
                <Tooltip contentStyle={{ backgroundColor: "#FFFFFF", borderRadius: "12px", borderColor: "#ECEAE6" }} />
                <Bar dataKey="count" fill="#E76F24" radius={[0, 8, 8, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Response Time Trend (Area Chart) */}
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-4">
          <div>
            <h3 className="text-sm font-bold text-brand-text">Hourly Avg Response Time</h3>
            <p className="text-[11px] text-brand-secondary">Average response times in minutes by hour of day</p>
          </div>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={responseTimeTrendData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMinutes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4A3A2A" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#4A3A2A" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#6F6F6F" tickLine={false} axisLine={false} />
                <YAxis stroke="#6F6F6F" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#FFFFFF", borderRadius: "12px", borderColor: "#ECEAE6" }} />
                <Area type="monotone" dataKey="minutes" stroke="#4A3A2A" strokeWidth={2} fillOpacity={1} fill="url(#colorMinutes)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Channel Volume Comparison (Bar Chart) */}
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-4">
          <div>
            <h3 className="text-sm font-bold text-brand-text">Channel Message Volume</h3>
            <p className="text-[11px] text-brand-secondary">Total interactions synced across active channels</p>
          </div>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channelPerformanceData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#6F6F6F" tickLine={false} axisLine={false} />
                <YAxis stroke="#6F6F6F" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#FFFFFF", borderRadius: "12px", borderColor: "#ECEAE6" }} />
                <Bar dataKey="value" fill="#A7967D" radius={[8, 8, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Board: Team Performance Board */}
      <div className="bg-white border border-brand-border rounded-2xl-brand p-6">
        <h3 className="text-sm font-bold text-brand-text">Representative Performance</h3>
        <p className="text-[11px] text-brand-secondary mt-0.5">Leads qualified and response metrics by active user</p>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-brand-border pb-3 text-brand-secondary font-bold uppercase tracking-wider">
                <th className="pb-3 px-4">Representative</th>
                <th className="pb-3 px-4">Role</th>
                <th className="pb-3 px-4 text-center">Conversations Handled</th>
                <th className="pb-3 px-4 text-center">Leads Closed</th>
                <th className="pb-3 px-4 text-center">Avg Response Speed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/40 font-medium">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-brand-hover/40 transition-colors">
                  <td className="py-3 px-4 flex items-center gap-2.5">
                    <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover ring-1 ring-brand-border" />
                    <span className="font-bold text-brand-text">{u.name}</span>
                  </td>
                  <td className="py-3 px-4 text-brand-secondary">{u.role}</td>
                  <td className="py-3 px-4 text-center">{u.performance.conversationsHandled}</td>
                  <td className="py-3 px-4 text-center text-primary font-bold">{u.performance.leadsClosed}</td>
                  <td className="py-3 px-4 text-center font-bold text-brand-success">{u.performance.avgResponseTimeMin} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
