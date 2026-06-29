"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Inbox,
  Users,
  Cpu,
  BarChart3,
  UserCheck,
  Plug,
  Settings,
  HelpCircle,
  User,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { useDemoData } from "../../context/DemoDataContext";

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (val: boolean) => void;
}

export default function Sidebar({ isCollapsed, setIsCollapsed }: SidebarProps) {
  const pathname = usePathname();
  const { conversations } = useDemoData();

  // Get total unread conversations count
  const unreadCount = conversations.filter(c => c.status === "new").length;

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Inbox", href: "/inbox", icon: Inbox, badge: unreadCount },
    { name: "Leads", href: "/leads", icon: Users },
    { name: "Automations", href: "/automations", icon: Cpu },
    { name: "Analytics", href: "/analytics", icon: BarChart3 },
    { name: "Integrations", href: "/integrations", icon: Plug },
    { name: "Team", href: "/team", icon: UserCheck },
    { name: "Settings", href: "/settings", icon: Settings },
    { name: "Help", href: "/help", icon: HelpCircle },
    { name: "Profile", href: "/profile", icon: User },
  ];

  return (
    <motion.div
      animate={{ width: isCollapsed ? 76 : 260 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col h-screen border-r border-brand-border bg-white text-brand-text select-none z-30"
    >
      {/* Logo Header */}
      <div className="flex items-center justify-between h-16 px-6 border-b border-brand-border">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-white font-bold shadow-sm">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <AnimatePresence mode="wait">
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="font-bold text-lg tracking-tight text-brand-text"
              >
                LeadNexus
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link key={item.name} href={item.href} className="relative block">
              <div
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group cursor-pointer ${
                  isActive
                    ? "text-primary font-semibold bg-brand-hover"
                    : "text-brand-secondary hover:text-brand-text hover:bg-brand-hover/50"
                }`}
              >
                <div className="relative">
                  <Icon className={`w-5 h-5 transition-colors ${isActive ? "text-primary" : "text-brand-secondary group-hover:text-brand-text"}`} />
                  {isCollapsed && item.badge !== undefined && item.badge > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white shadow-sm ring-2 ring-white">
                      {item.badge}
                    </span>
                  )}
                </div>

                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 whitespace-nowrap"
                  >
                    {item.name}
                  </motion.span>
                )}

                {!isCollapsed && item.badge !== undefined && item.badge > 0 && (
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="px-2 py-0.5 rounded-full text-xs font-semibold bg-brand-hover text-primary shadow-sm"
                  >
                    {item.badge}
                  </motion.span>
                )}
              </div>

              {/* Shared active pill indicator on left border */}
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute left-0 top-[15%] bottom-[15%] w-1 rounded-r bg-primary"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Trigger Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-1/2 -right-3 flex items-center justify-center w-6 h-6 rounded-full border border-brand-border bg-white hover:bg-brand-hover text-brand-secondary hover:text-brand-text shadow-sm cursor-pointer z-40 transition-colors"
      >
        {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>

      {/* Footer Info / Help Card */}
      {!isCollapsed && (
        <div className="p-4 m-3 rounded-2xl border border-brand-border bg-brand-bg flex flex-col gap-2">
          <h4 className="text-xs font-semibold text-brand-text flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-primary" /> Need Help?
          </h4>
          <p className="text-[11px] text-brand-secondary leading-relaxed">
            Check our knowledge base or reach out to support.
          </p>
          <Link
            href="/help"
            className="mt-1 text-center text-xs font-medium py-1.5 px-3 rounded-lg border border-primary text-primary bg-white hover:bg-brand-hover transition-colors"
          >
            Visit Help Center
          </Link>
        </div>
      )}
    </motion.div>
  );
}
