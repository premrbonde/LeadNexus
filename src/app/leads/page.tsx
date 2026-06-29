"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  X,
  Phone,
  Mail,
  Building,
  User,
  Check,
  Globe,
  MessageCircle,
  Sparkles,
  Plus,
  ArrowRight,
  TrendingUp,
  SlidersHorizontal,
  ChevronDown
} from "lucide-react";
import { useDemoData } from "../../context/DemoDataContext";
import { DemoConversation } from "../../data/conversations";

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

export default function LeadsPage() {
  const {
    conversations,
    users,
    updateLeadStatus,
    updateLeadPriority,
    addNote,
    assignOwner
  } = useDemoData();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");

  // Selected lead drawer state
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [newNoteInput, setNewNoteInput] = useState("");

  const activeLead = useMemo(() => {
    return conversations.find((c) => c.id === selectedLeadId) || null;
  }, [conversations, selectedLeadId]);

  // Filtered Leads
  const filteredLeads = useMemo(() => {
    return conversations.filter((c) => {
      const matchesStatus = statusFilter === "all" || c.status === statusFilter;
      const matchesPriority = priorityFilter === "all" || c.priority === priorityFilter;
      const matchesSource = sourceFilter === "all" || c.channel === sourceFilter;
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        c.customerName.toLowerCase().includes(query) ||
        c.customerEmail.toLowerCase().includes(query) ||
        (c.company?.name || "").toLowerCase().includes(query);

      return matchesStatus && matchesPriority && matchesSource && matchesSearch;
    });
  }, [conversations, statusFilter, priorityFilter, sourceFilter, searchQuery]);

  // Channel helper details
  const getChannelStyle = (channel: string) => {
    switch (channel) {
      case "whatsapp":
        return { icon: <MessageCircle className="w-3.5 h-3.5" />, text: "WhatsApp", color: "text-[#25D366] bg-[#25D366]/10" };
      case "instagram":
        return { icon: <Instagram className="w-3.5 h-3.5" />, text: "Instagram", color: "text-[#E1306C] bg-[#E1306C]/10" };
      case "email":
        return { icon: <Mail className="w-3.5 h-3.5" />, text: "Gmail", color: "text-[#EA4335] bg-[#EA4335]/10" };
      case "website":
        return { icon: <Globe className="w-3.5 h-3.5" />, text: "Website Widget", color: "text-[#E76F24] bg-[#E76F24]/10" };
      case "messenger":
        return { icon: <Facebook className="w-3.5 h-3.5" />, text: "Messenger", color: "text-[#0084FF] bg-[#0084FF]/10" };
      default:
        return { icon: <MessageCircle className="w-3.5 h-3.5" />, text: "Chat", color: "text-brand-text bg-brand-hover" };
    }
  };

  const getStageColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-primary/10 text-primary border-primary/20";
      case "qualified":
        return "bg-secondary/10 text-secondary border-secondary/20";
      case "proposal":
        return "bg-brand-warning/10 text-brand-warning border-brand-warning/20";
      case "won":
        return "bg-brand-success/10 text-brand-success border-brand-success/20";
      case "lost":
        return "bg-brand-danger/10 text-brand-danger border-brand-danger/20";
      default:
        return "bg-brand-hover text-brand-secondary";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-brand-danger/10 text-brand-danger border-brand-danger/20";
      case "medium":
        return "bg-brand-warning/10 text-brand-warning border-brand-warning/20";
      case "low":
        return "bg-brand-hover text-brand-secondary border-brand-border";
      default:
        return "bg-brand-hover text-brand-secondary";
    }
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteInput.trim() || !activeLead) return;
    addNote(activeLead.id, newNoteInput.trim());
    setNewNoteInput("");
  };

  return (
    <div className="flex flex-col gap-8 w-full select-none relative min-h-[calc(100vh-140px)]">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-brand-text">Leads</h1>
        <p className="text-sm text-brand-secondary mt-1">
          Manage, qualify, and track your conversational customer pipeline.
        </p>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white border border-brand-border rounded-2xl-brand p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-brand-secondary" />
          <input
            type="text"
            placeholder="Search leads, email, company..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-brand-border bg-brand-bg/30 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
          />
        </div>

        {/* Dropdowns */}
        <div className="flex items-center flex-wrap gap-3">
          {/* Stage */}
          <div className="flex items-center gap-1.5 text-xs text-brand-secondary border border-brand-border rounded-xl px-2.5 py-1.5 bg-brand-bg/10 hover:bg-brand-hover cursor-pointer transition-colors">
            <span>Stage:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="font-semibold text-brand-text bg-transparent outline-none cursor-pointer text-xs"
            >
              <option value="all">All Stages</option>
              <option value="new">New</option>
              <option value="qualified">Qualified</option>
              <option value="proposal">Proposal</option>
              <option value="won">Won</option>
              <option value="lost">Lost</option>
            </select>
          </div>

          {/* Priority */}
          <div className="flex items-center gap-1.5 text-xs text-brand-secondary border border-brand-border rounded-xl px-2.5 py-1.5 bg-brand-bg/10 hover:bg-brand-hover cursor-pointer transition-colors">
            <span>Priority:</span>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="font-semibold text-brand-text bg-transparent outline-none cursor-pointer text-xs"
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          {/* Channel */}
          <div className="flex items-center gap-1.5 text-xs text-brand-secondary border border-brand-border rounded-xl px-2.5 py-1.5 bg-brand-bg/10 hover:bg-brand-hover cursor-pointer transition-colors">
            <span>Source:</span>
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="font-semibold text-brand-text bg-transparent outline-none cursor-pointer text-xs"
            >
              <option value="all">All Channels</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="email">Gmail</option>
              <option value="instagram">Instagram</option>
              <option value="website">Website</option>
              <option value="messenger">Messenger</option>
            </select>
          </div>

          {/* Clear Filters */}
          {(statusFilter !== "all" || priorityFilter !== "all" || sourceFilter !== "all" || searchQuery !== "") && (
            <button
              onClick={() => {
                setStatusFilter("all");
                setPriorityFilter("all");
                setSourceFilter("all");
                setSearchQuery("");
              }}
              className="text-xs font-bold text-primary hover:underline"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Leads Table Container */}
      <div className="bg-white border border-brand-border rounded-2xl-brand overflow-hidden shadow-sm flex-1">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-brand-border bg-brand-bg/20 text-brand-secondary font-bold uppercase tracking-wider select-none">
                <th className="py-4 px-6">Lead Customer</th>
                <th className="py-4 px-6">Company</th>
                <th className="py-4 px-6">Source Channel</th>
                <th className="py-4 px-6">Priority</th>
                <th className="py-4 px-6">Pipeline Stage</th>
                <th className="py-4 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/40">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-brand-secondary">
                    No leads found matching current filtering metrics.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => {
                  const channelInfo = getChannelStyle(lead.channel);
                  return (
                    <tr
                      key={lead.id}
                      onClick={() => setSelectedLeadId(lead.id)}
                      className="hover:bg-brand-hover/50 transition-colors cursor-pointer group"
                    >
                      {/* Name/Avatar */}
                      <td className="py-4 px-6 flex items-center gap-3">
                        <img
                          src={lead.customerAvatar}
                          alt={lead.customerName}
                          className="w-9 h-9 rounded-full object-cover ring-1 ring-brand-border flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="font-bold text-brand-text group-hover:text-primary transition-colors truncate">
                            {lead.customerName}
                          </h4>
                          <span className="text-[10px] text-brand-secondary block truncate mt-0.5">
                            {lead.customerEmail}
                          </span>
                        </div>
                      </td>

                      {/* Company */}
                      <td className="py-4 px-6">
                        <span className="font-semibold text-brand-text block">
                          {lead.company?.name || "Self-Employed"}
                        </span>
                        <span className="text-[10px] text-brand-secondary mt-0.5 block">
                          {lead.company?.industry || "Retail"}
                        </span>
                      </td>

                      {/* Source */}
                      <td className="py-4 px-6">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border border-brand-border/50 text-[10px] font-semibold text-brand-secondary bg-brand-bg">
                          {channelInfo.icon}
                          <span className="capitalize">{lead.channel}</span>
                        </div>
                      </td>

                      {/* Priority */}
                      <td className="py-4 px-6">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${getPriorityColor(lead.priority)}`}>
                          {lead.priority}
                        </span>
                      </td>

                      {/* Stage */}
                      <td className="py-4 px-6">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${getStageColor(lead.status)}`}>
                          {lead.status}
                        </span>
                      </td>

                      {/* View Details */}
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedLeadId(lead.id);
                          }}
                          className="px-3 py-1 bg-brand-bg hover:bg-brand-hover text-[11px] font-semibold rounded-lg border border-brand-border text-brand-text group-hover:border-primary group-hover:text-primary transition-all cursor-pointer"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* SLIDE OVER DRAWER (Right) */}
      <AnimatePresence>
        {selectedLeadId && activeLead && (
          <>
            {/* Dark blur backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLeadId(null)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* Slide drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-white border-l border-brand-border shadow-xl z-50 flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-brand-border flex items-center justify-between bg-brand-bg/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-primary/10 text-primary">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-brand-text">Lead Workspace File</h3>
                    <p className="text-[11px] text-brand-secondary">Configure intelligence variables & comments</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedLeadId(null)}
                  className="p-1.5 rounded-lg hover:bg-brand-hover text-brand-secondary hover:text-brand-text transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable details Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Profile card details */}
                <div className="flex gap-4 items-center p-4 border border-brand-border bg-brand-bg/25 rounded-2xl">
                  <img
                    src={activeLead.customerAvatar}
                    alt={activeLead.customerName}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-white shadow-sm flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-brand-text truncate">{activeLead.customerName}</h4>
                    <p className="text-xs text-brand-secondary mt-0.5 font-medium flex items-center gap-1">
                      <Building className="w-3.5 h-3.5" />
                      <span>{activeLead.company?.name || "Self-Employed"}</span>
                    </p>
                    <div className="inline-flex items-center gap-1.5 mt-2 px-2 py-0.5 rounded-lg bg-white border border-brand-border text-[9px] font-bold text-brand-secondary capitalize">
                      {getChannelStyle(activeLead.channel).icon}
                      <span>{activeLead.channel}</span>
                    </div>
                  </div>
                </div>

                {/* Interactive Status/Priority Dropdowns */}
                <div className="grid grid-cols-3 gap-3">
                  {/* Lead Status */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-brand-secondary uppercase">Lead Stage</label>
                    <select
                      value={activeLead.status}
                      onChange={(e) => updateLeadStatus(activeLead.id, e.target.value as any)}
                      className="text-xs font-semibold px-2 py-1.5 border border-brand-border rounded-lg bg-white outline-none cursor-pointer"
                    >
                      <option value="new">New</option>
                      <option value="qualified">Qualified</option>
                      <option value="proposal">Proposal</option>
                      <option value="won">Won</option>
                      <option value="lost">Lost</option>
                    </select>
                  </div>

                  {/* Lead Priority */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-brand-secondary uppercase">Priority</label>
                    <select
                      value={activeLead.priority}
                      onChange={(e) => updateLeadPriority(activeLead.id, e.target.value as any)}
                      className="text-xs font-semibold px-2 py-1.5 border border-brand-border rounded-lg bg-white outline-none cursor-pointer"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>

                  {/* Owner Selector */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-brand-secondary uppercase">Assigned To</label>
                    <select
                      value={activeLead.owner?.id || ""}
                      onChange={(e) => assignOwner(activeLead.id, e.target.value)}
                      className="text-xs font-semibold px-2 py-1.5 border border-brand-border rounded-lg bg-white outline-none cursor-pointer"
                    >
                      <option value="">Unassigned</option>
                      {users.map((u) => (
                        <option key={u.id} value={u.id}>{u.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Details list */}
                <div className="bg-white border border-brand-border rounded-2xl p-4 space-y-3">
                  <h4 className="text-xs font-bold text-brand-text uppercase tracking-wider">Contact Particulars</h4>
                  <div className="space-y-2 text-xs">
                    <p className="flex justify-between">
                      <span className="text-brand-secondary">Email Address:</span>
                      <span className="font-semibold text-brand-text">{activeLead.customerEmail}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-brand-secondary">Phone Number:</span>
                      <span className="font-semibold text-brand-text">{activeLead.customerPhone || "N/A"}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-brand-secondary">Company Industry:</span>
                      <span className="font-semibold text-brand-text">{activeLead.company?.industry || "Retail"}</span>
                    </p>
                  </div>
                </div>

                {/* AI Summary card */}
                <div className="bg-white border border-brand-border rounded-2xl p-4 space-y-3 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-xl pointer-events-none" />
                  <h4 className="text-xs font-bold text-brand-text uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" /> AI Summarized Profile
                  </h4>
                  <p className="text-xs text-brand-secondary leading-relaxed bg-brand-bg/50 p-2.5 rounded-xl border border-brand-border/60">
                    {activeLead.aiSummary}
                  </p>
                </div>

                {/* Internal Team Comments */}
                <div className="bg-white border border-brand-border rounded-2xl p-4 space-y-4">
                  <h4 className="text-xs font-bold text-brand-text uppercase tracking-wider">Internal Notes</h4>
                  <div className="space-y-2.5">
                    {activeLead.notes.length === 0 ? (
                      <p className="text-xs text-brand-secondary italic">No team notes logged yet.</p>
                    ) : (
                      activeLead.notes.map((note, nIdx) => (
                        <div key={nIdx} className="bg-brand-bg/50 border border-brand-border p-3 rounded-lg text-xs leading-relaxed text-brand-secondary">
                          {note}
                        </div>
                      ))
                    )}
                  </div>

                  {/* Add note Form */}
                  <form onSubmit={handleAddNote} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Type a team note..."
                      value={newNoteInput}
                      onChange={(e) => setNewNoteInput(e.target.value)}
                      className="flex-1 px-3 py-2 text-xs rounded-lg border border-brand-border focus:outline-none focus:ring-1 focus:ring-primary bg-brand-bg/25"
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 text-xs font-semibold bg-brand-text text-white hover:bg-brand-text/90 rounded-lg cursor-pointer"
                    >
                      Log
                    </button>
                  </form>
                </div>

                {/* Action timeline */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-brand-text uppercase tracking-wider ml-1">Event Timeline</h4>
                  <div className="relative bg-white border border-brand-border rounded-2xl p-4 space-y-5">
                    <div className="absolute left-[23px] top-6 bottom-6 w-0.5 bg-brand-border" />
                    {activeLead.timeline.map((evt) => (
                      <div key={evt.id} className="flex gap-3 items-start relative z-10">
                        <div className="w-5 h-5 rounded-full border border-primary bg-white flex items-center justify-center text-primary flex-shrink-0 font-bold text-[10px]">
                          ✓
                        </div>
                        <div className="flex-1 text-[11px] leading-relaxed">
                          <div className="flex justify-between items-baseline gap-2">
                            <span className="font-semibold text-brand-text">{evt.action}</span>
                            <span className="text-[9px] text-brand-secondary">10m ago</span>
                          </div>
                          {evt.details && (
                            <p className="text-brand-secondary mt-0.5">{evt.details}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer actions */}
              <div className="p-4 border-t border-brand-border bg-brand-bg/10 flex items-center gap-2">
                <a
                  href={`/inbox?id=${activeLead.id}`}
                  className="flex-1 text-center py-2 px-4 bg-primary text-white text-xs font-semibold rounded-xl hover:bg-primary/95 transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Go to Inbox conversation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
