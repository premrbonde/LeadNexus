"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  UserCheck,
  Clock,
  CheckCircle,
  MessageSquare,
  Mail,
  Shield,
  Activity,
  Sliders,
  Sparkles
} from "lucide-react";
import { useDemoData } from "../../context/DemoDataContext";

export default function TeamPage() {
  const { users } = useDemoData();

  // Helper for status indicator color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Online":
        return "bg-brand-success ring-brand-success/20";
      case "Busy":
        return "bg-brand-warning ring-brand-warning/20";
      case "Offline":
      default:
        return "bg-brand-secondary ring-brand-secondary/20";
    }
  };

  // Helper for role badge colors
  const getRoleIconAndStyle = (role: string) => {
    switch (role) {
      case "Admin":
        return { icon: <Shield className="w-3.5 h-3.5" />, style: "bg-brand-danger/10 text-brand-danger border-brand-danger/20" };
      case "Manager":
        return { icon: <Sliders className="w-3.5 h-3.5" />, style: "bg-primary/10 text-primary border-primary/20" };
      case "Support":
        return { icon: <Activity className="w-3.5 h-3.5" />, style: "bg-secondary/10 text-secondary border-secondary/20" };
      case "Sales":
      default:
        return { icon: <UserCheck className="w-3.5 h-3.5" />, style: "bg-brand-success/10 text-brand-success border-brand-success/20" };
    }
  };

  const getCustomAssignment = (id: string) => {
    switch (id) {
      case "user_rohit":
        return "Overseeing system settings, security, and enterprise routing algorithms.";
      case "user_sneha":
        return "Handling luxury high-priority Real Estate leads and WhatsApp funnels.";
      case "user_aarav":
        return "Directing retail client acquisitions, pricing proposals, and contracts.";
      case "user_vikram":
        return "Managing customer troubleshooting, product FAQs, and onboarding widgets.";
      case "user_neha":
      default:
        return "Assigned to digital marketing agencies and custom API synchronization.";
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full select-none">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-brand-text">Team</h1>
        <p className="text-sm text-brand-secondary mt-1">
          Monitor your customer-facing agents, role assignments, and live productivity stats.
        </p>
      </div>

      {/* Grid of Team Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {users.map((user) => {
          const roleDetails = getRoleIconAndStyle(user.role);
          return (
            <motion.div
              key={user.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-5 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden"
            >
              {/* Profile Card Header */}
              <div className="flex gap-4 items-start justify-between">
                <div className="flex gap-4 items-center">
                  <div className="relative">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-14 h-14 rounded-2xl object-cover ring-2 ring-brand-bg shadow-sm"
                    />
                    <span className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full ring-2 ring-white ${getStatusColor(user.status)}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-text text-sm">{user.name}</h3>
                    <p className="text-[10px] text-brand-secondary mt-0.5">{user.email}</p>
                  </div>
                </div>

                <div className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg border text-[9px] font-bold uppercase tracking-wider ${roleDetails.style}`}>
                  {roleDetails.icon}
                  <span>{user.role}</span>
                </div>
              </div>

              {/* Operations Assignment Summary */}
              <div className="bg-brand-bg/40 border border-brand-border/60 p-3.5 rounded-xl text-[11px] leading-relaxed text-brand-secondary">
                <strong className="text-brand-text font-bold block mb-1">Responsibilities:</strong>
                {getCustomAssignment(user.id)}
              </div>

              {/* Performance Grid Stats */}
              <div className="grid grid-cols-3 gap-3 border-t border-brand-border/40 pt-4 text-center">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-brand-secondary uppercase tracking-wider block">Chats Handled</span>
                  <div className="flex items-center justify-center gap-1 text-xs font-bold text-brand-text">
                    <MessageSquare className="w-3.5 h-3.5 text-brand-secondary" />
                    <span>{user.performance.conversationsHandled}</span>
                  </div>
                </div>

                <div className="space-y-1 border-x border-brand-border/60">
                  <span className="text-[9px] font-bold text-brand-secondary uppercase tracking-wider block">Leads Won</span>
                  <div className="flex items-center justify-center gap-1 text-xs font-bold text-primary">
                    <CheckCircle className="w-3.5 h-3.5 text-primary" />
                    <span>{user.performance.leadsClosed}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-brand-secondary uppercase tracking-wider block">Resp. Speed</span>
                  <div className="flex items-center justify-center gap-1 text-xs font-bold text-brand-success">
                    <Clock className="w-3.5 h-3.5 text-brand-success" />
                    <span>{user.performance.avgResponseTimeMin}m</span>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="border-t border-brand-border/40 pt-4 flex gap-2">
                <button className="flex-1 py-2 px-3 border border-brand-border rounded-xl bg-brand-bg hover:bg-brand-hover hover:border-brand-secondary text-[11px] font-semibold text-brand-text transition-all cursor-pointer">
                  Assign Router Rules
                </button>
                <button className="py-2 px-3 border border-brand-border rounded-xl bg-white hover:bg-brand-hover text-[11px] font-semibold text-brand-secondary hover:text-brand-text transition-all cursor-pointer">
                  Activity Logs
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
