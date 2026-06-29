"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Shield,
  Key,
  Calendar,
  Laptop,
  Globe,
  MapPin,
  CheckCircle,
  Eye,
  EyeOff
} from "lucide-react";
import { useDemoData } from "../../context/DemoDataContext";

export default function ProfilePage() {
  const { currentUser, activities } = useDemoData();
  const [showApiKey, setShowApiKey] = useState(false);

  // Filter activities done by Rohit (Admin)
  const myActivities = activities.filter(
    (act) => act.title.includes("Automation") || act.title.includes("Lead")
  );

  const mockSessions = [
    { device: "Chrome Browser (macOS)", ip: "192.168.1.45", location: "Mumbai, India", time: "Active Now" },
    { device: "Safari Browser (iOS)", ip: "103.45.20.12", location: "Mumbai, India", time: "4 hours ago" },
    { device: "NextJS Dev Server CL", ip: "127.0.0.1", location: "localhost", time: "2 days ago" }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full select-none relative min-h-[calc(100vh-140px)]">
      {/* COLUMN 1 & 2: User profile & details (Left) */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text">My Profile</h1>
          <p className="text-sm text-brand-secondary mt-1">
            Manage your personal admin account details, security credentials, and view session logs.
          </p>
        </div>

        {/* Profile Details Card */}
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 shadow-sm">
          <div className="relative flex-shrink-0">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-brand-bg shadow-sm"
            />
            <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-brand-success ring-4 ring-white" />
          </div>

          <div className="flex-1 min-w-0 text-center sm:text-left space-y-4">
            <div>
              <h2 className="text-lg font-bold text-brand-text">{currentUser.name}</h2>
              <p className="text-xs text-brand-secondary mt-0.5 flex items-center justify-center sm:justify-start gap-1">
                <Mail className="w-3.5 h-3.5" />
                <span>{currentUser.email}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg border border-brand-danger/25 bg-brand-danger/10 text-[9px] font-bold text-brand-danger uppercase tracking-wider">
                <Shield className="w-3.5 h-3.5" />
                <span>{currentUser.role} Account</span>
              </span>
              <span className="text-[10px] text-brand-secondary font-medium flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>Joined May 2026</span>
              </span>
            </div>
          </div>
        </div>

        {/* API Credentials Console */}
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6 space-y-4">
          <h3 className="text-xs font-bold text-brand-text uppercase tracking-wider flex items-center gap-1.5 border-b border-brand-border pb-3">
            <Key className="w-4 h-4 text-primary" /> Personal API Access token
          </h3>
          <p className="text-[11px] text-brand-secondary leading-normal">
            Use this token to authorize CLI utilities or script calls to extract custom reports.
          </p>

          <div className="flex gap-2 max-w-md">
            <input
              type={showApiKey ? "text" : "password"}
              value="ln_api_live_token_71b9c8d7e6f5a4b3c2d1e0f9"
              readOnly
              className="flex-1 px-3 py-2 text-[10px] border border-brand-border bg-brand-bg/40 font-mono text-brand-secondary rounded-xl focus:outline-none select-all"
            />
            <button
              onClick={() => setShowApiKey(!showApiKey)}
              className="p-2 border border-brand-border hover:bg-brand-hover rounded-xl text-brand-secondary hover:text-brand-text transition-colors cursor-pointer flex-shrink-0"
            >
              {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Active login Sessions */}
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6 space-y-4">
          <h3 className="text-xs font-bold text-brand-text uppercase tracking-wider">Active Sessions</h3>
          <p className="text-[11px] text-brand-secondary">Device terminals logged into this LeadNexus admin slot.</p>

          <div className="divide-y divide-brand-border/40">
            {mockSessions.map((s, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between gap-4 text-xs font-medium">
                <div className="flex items-center gap-3">
                  <Laptop className="w-4 h-4 text-brand-secondary" />
                  <div>
                    <h4 className="font-bold text-brand-text">{s.device}</h4>
                    <span className="text-[10px] text-brand-secondary flex items-center gap-1.5 mt-0.5">
                      <Globe className="w-3.5 h-3.5" /> {s.ip}
                      <span>•</span>
                      <MapPin className="w-3.5 h-3.5" /> {s.location}
                    </span>
                  </div>
                </div>
                <span className={`text-[10px] font-semibold ${s.time === "Active Now" ? "text-brand-success" : "text-brand-secondary"}`}>
                  {s.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* COLUMN 3: Admin Activity Logs (Right) */}
      <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-6 select-none h-fit">
        <div className="flex items-center gap-2 border-b border-brand-border pb-4">
          <CheckCircle className="w-4.5 h-4.5 text-primary" />
          <h3 className="text-xs font-bold text-brand-text uppercase tracking-wider">My Activity Logs</h3>
        </div>

        <div className="relative space-y-5 pl-4 border-l border-brand-border">
          {myActivities.length === 0 ? (
            <p className="text-xs text-brand-secondary italic">No recent admin logs.</p>
          ) : (
            myActivities.map((act) => (
              <div key={act.id} className="relative text-xs leading-normal">
                {/* Timeline Dot */}
                <div className="absolute -left-[21.5px] top-1 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-white" />
                <div className="flex justify-between items-baseline gap-2">
                  <span className="font-bold text-brand-text">{act.title}</span>
                  <span className="text-[9px] text-brand-secondary flex-shrink-0">{act.timeAgo}</span>
                </div>
                <p className="text-brand-secondary mt-0.5">{act.description}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
