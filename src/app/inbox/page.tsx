"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Send,
  User,
  Phone,
  Mail,
  Building,
  Calendar,
  Clock,
  Plus,
  Check,
  ChevronRight,
  MessageCircle,
  Globe,
  Sparkles,
  Tag,
  AlertCircle,
  FileText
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

type ChannelType = "all" | "email" | "whatsapp" | "instagram" | "website" | "messenger";

export default function InboxPage() {
  const {
    conversations,
    users,
    updateLeadStatus,
    updateLeadPriority,
    addNote,
    assignOwner,
    addMessage
  } = useDemoData();

  // Active states
  const [selectedChannel, setSelectedChannel] = useState<ChannelType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [activeConversationId, setActiveConversationId] = useState<string>("");
  const [rightPanelTab, setRightPanelTab] = useState<"overview" | "chat" | "timeline">("overview");

  // Input states
  const [chatInput, setChatInput] = useState("");
  const [newNoteInput, setNewNoteInput] = useState("");

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-select first conversation on load
  const filteredConversations = useMemo(() => {
    return conversations.filter((c) => {
      const matchesChannel = selectedChannel === "all" || c.channel === selectedChannel;
      const matchesStatus = statusFilter === "all" || c.status === statusFilter;
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        c.customerName.toLowerCase().includes(query) ||
        c.customerEmail.toLowerCase().includes(query) ||
        (c.company?.name || "").toLowerCase().includes(query) ||
        c.messages.some((m) => m.text.toLowerCase().includes(query));

      return matchesChannel && matchesStatus && matchesSearch;
    });
  }, [conversations, selectedChannel, statusFilter, searchQuery]);

  const activeConversation = useMemo(() => {
    return conversations.find((c) => c.id === activeConversationId) || filteredConversations[0] || null;
  }, [conversations, activeConversationId, filteredConversations]);

  // Set active ID to first item if current is null/not found
  useEffect(() => {
    if (activeConversation && activeConversation.id !== activeConversationId) {
      setActiveConversationId(activeConversation.id);
    }
  }, [activeConversation, activeConversationId]);

  // Auto scroll chat to bottom when messages change
  useEffect(() => {
    if (rightPanelTab === "chat") {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeConversation?.messages, rightPanelTab]);

  // Send message handler
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !activeConversation) return;

    // Send agent message
    addMessage(activeConversation.id, chatInput.trim(), "agent");
    setChatInput("");

    // Simulate client typing & replying after 1.5 seconds
    const convId = activeConversation.id;
    const clientName = activeConversation.customerName;
    setTimeout(() => {
      addMessage(
        convId,
        `Thanks for the reply. That works for us! Let me discuss the details with our team.`,
        "customer"
      );
    }, 1500);
  };

  // Add internal note handler
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteInput.trim() || !activeConversation) return;

    addNote(activeConversation.id, newNoteInput.trim());
    setNewNoteInput("");
  };

  // Channel helper details
  const channelsList: { name: string; type: ChannelType; icon: React.ReactNode; color: string }[] = [
    { name: "All Conversations", type: "all", icon: <MessageCircle className="w-4 h-4" />, color: "text-brand-text bg-brand-hover" },
    { name: "WhatsApp Business", type: "whatsapp", icon: <MessageCircle className="w-4 h-4" />, color: "text-[#25D366] bg-[#25D366]/10" },
    { name: "Gmail Email", type: "email", icon: <Mail className="w-4 h-4" />, color: "text-[#EA4335] bg-[#EA4335]/10" },
    { name: "Instagram DMs", type: "instagram", icon: <Instagram className="w-4 h-4 text-[#E1306C]" />, color: "text-[#E1306C] bg-[#E1306C]/10" },
    { name: "Website Widget", type: "website", icon: <Globe className="w-4 h-4" />, color: "text-[#E76F24] bg-[#E76F24]/10" },
    { name: "Messenger Page", type: "messenger", icon: <Facebook className="w-4 h-4 text-[#0084FF]" />, color: "text-[#0084FF] bg-[#0084FF]/10" },
  ];

  const getChannelStyle = (channel: string) => {
    switch (channel) {
      case "whatsapp":
        return { icon: <MessageCircle className="w-3.5 h-3.5" />, color: "text-[#25D366]", bg: "bg-[#25D366]/10" };
      case "instagram":
        return { icon: <Instagram className="w-3.5 h-3.5" />, color: "text-[#E1306C]", bg: "bg-[#E1306C]/10" };
      case "email":
        return { icon: <Mail className="w-3.5 h-3.5" />, color: "text-[#EA4335]", bg: "bg-[#EA4335]/10" };
      case "website":
        return { icon: <Globe className="w-3.5 h-3.5" />, color: "text-[#E76F24]", bg: "bg-[#E76F24]/10" };
      case "messenger":
        return { icon: <Facebook className="w-3.5 h-3.5" />, color: "text-[#0084FF]", bg: "bg-[#0084FF]/10" };
      default:
        return { icon: <MessageCircle className="w-3.5 h-3.5" />, color: "text-brand-text", bg: "bg-brand-hover" };
    }
  };

  // Helper for lead stage color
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

  // Helper for priority color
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

  return (
    <div className="flex border border-brand-border rounded-2xl-brand bg-white h-[calc(100vh-140px)] overflow-hidden shadow-sm">
      {/* COLUMN 1: Channel Navigator (Left) */}
      <div className="w-64 border-r border-brand-border flex flex-col bg-white flex-shrink-0 select-none">
        <div className="p-4 border-b border-brand-border flex items-center justify-between">
          <h3 className="text-xs font-bold text-brand-text uppercase tracking-wider">Channels</h3>
          <span className="text-[10px] text-brand-secondary font-medium bg-brand-bg px-2 py-0.5 rounded-full">
            {conversations.length} total
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto p-2 space-y-1">
          {channelsList.map((chan) => {
            const isSelected = selectedChannel === chan.type;
            const count = chan.type === "all"
              ? conversations.length
              : conversations.filter(c => c.channel === chan.type).length;

            return (
              <button
                key={chan.type}
                onClick={() => setSelectedChannel(chan.type)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium cursor-pointer transition-all ${
                  isSelected
                    ? "bg-brand-hover text-primary font-bold shadow-sm"
                    : "text-brand-secondary hover:bg-brand-hover/50 hover:text-brand-text"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`${chan.color} p-1.5 rounded-lg`}>
                    {chan.icon}
                  </div>
                  <span>{chan.name}</span>
                </div>
                {count > 0 && (
                  <span className="text-[10px] font-semibold bg-brand-bg px-1.5 py-0.5 rounded">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* COLUMN 2: Conversations List (Center) */}
      <div className="w-96 border-r border-brand-border flex flex-col bg-white flex-shrink-0">
        {/* Search and filter bars */}
        <div className="p-4 border-b border-brand-border space-y-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-brand-secondary" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-brand-border bg-brand-bg/30 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
            />
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[10px] font-semibold text-brand-secondary uppercase mr-1">Status:</span>
            {["all", "new", "qualified", "proposal", "won"].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2 py-1 rounded-lg text-[10px] font-semibold capitalize transition-colors cursor-pointer ${
                  statusFilter === st
                    ? "bg-primary text-white shadow-sm"
                    : "bg-brand-hover hover:bg-brand-border/40 text-brand-secondary hover:text-brand-text"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Conversations List */}
        <div className="flex-1 overflow-y-auto divide-y divide-brand-border/50">
          <AnimatePresence initial={false}>
            {filteredConversations.length === 0 ? (
              <div className="p-8 text-center text-xs text-brand-secondary flex flex-col items-center gap-2">
                <AlertCircle className="w-6 h-6 text-brand-secondary" />
                <span>No conversations match criteria</span>
              </div>
            ) : (
              filteredConversations.map((conv) => {
                const isActive = activeConversation?.id === conv.id;
                const lastMsg = conv.messages[conv.messages.length - 1];
                const channelDetails = getChannelStyle(conv.channel);

                return (
                  <motion.div
                    layoutId={`conv_card_${conv.id}`}
                    key={conv.id}
                    onClick={() => setActiveConversationId(conv.id)}
                    className={`p-4 cursor-pointer transition-all flex gap-3 select-none relative ${
                      isActive ? "bg-brand-hover/80" : "hover:bg-brand-bg/40"
                    }`}
                  >
                    {/* Selected highlight line */}
                    {isActive && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
                    )}

                    {/* Avatar with Channel Overlay */}
                    <div className="relative flex-shrink-0">
                      <img
                        src={conv.customerAvatar}
                        alt={conv.customerName}
                        className="w-10 h-10 rounded-full object-cover ring-1 ring-brand-border"
                      />
                      <div className={`absolute -bottom-1 -right-1 p-1 rounded-full bg-white ring-1 ring-brand-border text-white`}>
                        {channelDetails.icon}
                      </div>
                    </div>

                    {/* Meta info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline gap-2">
                        <h4 className="text-xs font-bold text-brand-text truncate">{conv.customerName}</h4>
                        <span className="text-[9px] text-brand-secondary flex-shrink-0">
                          {conv.messages[0] ? "10m ago" : "1h ago"}
                        </span>
                      </div>
                      <p className="text-[10px] font-semibold text-brand-secondary truncate mt-0.5">
                        {conv.company?.name || "Self-Employed"}
                      </p>
                      <p className="text-[10px] text-brand-secondary truncate mt-1 leading-relaxed">
                        {lastMsg ? lastMsg.text : "No messages yet"}
                      </p>

                      {/* Chips */}
                      <div className="flex items-center gap-1.5 mt-2.5">
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider border ${getStageColor(conv.status)}`}>
                          {conv.status}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider border ${getPriorityColor(conv.priority)}`}>
                          {conv.priority}
                        </span>
                      </div>
                    </div>

                    {/* Unread badge indicator */}
                    {conv.status === "new" && (
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary" />
                    )}
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* COLUMN 3: Leads/Conversation Detail panel (Right) */}
      <div className="flex-1 flex flex-col bg-white overflow-hidden min-w-0">
        {activeConversation ? (
          <>
            {/* Header info */}
            <div className="p-6 border-b border-brand-border flex items-center justify-between gap-4 bg-brand-bg/10">
              <div className="flex items-center gap-4 min-w-0">
                <img
                  src={activeConversation.customerAvatar}
                  alt={activeConversation.customerName}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-border shadow-sm flex-shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-brand-text truncate">{activeConversation.customerName}</h3>
                    <div className="flex items-center gap-1 text-[10px] text-brand-secondary bg-brand-bg px-2 py-0.5 rounded-full border border-brand-border font-semibold">
                      {getChannelStyle(activeConversation.channel).icon}
                      <span className="capitalize">{activeConversation.channel}</span>
                    </div>
                  </div>
                  <p className="text-xs text-brand-secondary mt-1 flex items-center gap-1.5 font-medium">
                    <Building className="w-3.5 h-3.5 text-brand-secondary" />
                    <span>{activeConversation.company?.name || "Self-Employed"}</span>
                    <span>•</span>
                    <span className="text-[10px] bg-brand-hover text-brand-secondary px-1.5 py-0.2 rounded">
                      {activeConversation.company?.industry || "Retail"}
                    </span>
                  </p>
                </div>
              </div>

              {/* CRM Interactive Controllers */}
              <div className="flex items-center gap-3 flex-shrink-0">
                {/* Stage selector */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-brand-secondary uppercase">Lead Stage</label>
                  <select
                    value={activeConversation.status}
                    onChange={(e) => updateLeadStatus(activeConversation.id, e.target.value as any)}
                    className="text-xs font-semibold px-2 py-1 border border-brand-border rounded-lg bg-white text-brand-text outline-none cursor-pointer hover:bg-brand-hover transition-colors"
                  >
                    <option value="new">New</option>
                    <option value="qualified">Qualified</option>
                    <option value="proposal">Proposal</option>
                    <option value="won">Won</option>
                    <option value="lost">Lost</option>
                  </select>
                </div>

                {/* Priority Selector */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-brand-secondary uppercase">Priority</label>
                  <select
                    value={activeConversation.priority}
                    onChange={(e) => updateLeadPriority(activeConversation.id, e.target.value as any)}
                    className="text-xs font-semibold px-2 py-1 border border-brand-border rounded-lg bg-white text-brand-text outline-none cursor-pointer hover:bg-brand-hover transition-colors"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                {/* Owner Selector */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-brand-secondary uppercase">Assigned To</label>
                  <select
                    value={activeConversation.owner?.id || ""}
                    onChange={(e) => assignOwner(activeConversation.id, e.target.value)}
                    className="text-xs font-semibold px-2 py-1 border border-brand-border rounded-lg bg-white text-brand-text outline-none cursor-pointer hover:bg-brand-hover transition-colors"
                  >
                    <option value="">Unassigned</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Middle: Tab options (Overview, Chat window, Timeline) */}
            <div className="border-b border-brand-border flex items-center px-6 gap-6 bg-white">
              {(["overview", "chat", "timeline"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setRightPanelTab(tab)}
                  className={`py-3.5 text-xs font-bold capitalize relative border-b-2 transition-colors cursor-pointer ${
                    rightPanelTab === tab
                      ? "border-primary text-primary"
                      : "border-transparent text-brand-secondary hover:text-brand-text"
                  }`}
                >
                  {tab === "overview" ? "Overview & Notes" : tab === "chat" ? "Conversation" : "Activity Timeline"}
                </button>
              ))}
            </div>

            {/* Dynamic Tab Body */}
            <div className="flex-1 overflow-y-auto bg-brand-bg/25">
              <AnimatePresence mode="wait">
                {rightPanelTab === "overview" && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="p-6 space-y-6"
                  >
                    {/* Contact Details Grid */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="bg-white p-4 border border-brand-border rounded-xl space-y-2.5">
                        <h4 className="text-xs font-bold text-brand-text uppercase tracking-wider flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-brand-secondary" /> Contact Details
                        </h4>
                        <div className="space-y-2 text-xs">
                          <p className="flex justify-between">
                            <span className="text-brand-secondary">Email:</span>
                            <span className="font-semibold text-brand-text truncate">{activeConversation.customerEmail}</span>
                          </p>
                          <p className="flex justify-between">
                            <span className="text-brand-secondary">Phone:</span>
                            <span className="font-semibold text-brand-text">{activeConversation.customerPhone || "N/A"}</span>
                          </p>
                          <p className="flex justify-between">
                            <span className="text-brand-secondary">Source:</span>
                            <span className="font-semibold text-brand-text capitalize">{activeConversation.channel}</span>
                          </p>
                        </div>
                      </div>

                      {/* AI Summary Block */}
                      <div className="bg-white p-4 border border-brand-border rounded-xl space-y-2.5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-xl pointer-events-none" />
                        <h4 className="text-xs font-bold text-brand-text uppercase tracking-wider flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-primary" /> AI Lead Summary
                        </h4>
                        <p className="text-xs text-brand-secondary leading-relaxed bg-brand-bg/40 p-2.5 rounded-lg border border-brand-border/60">
                          {activeConversation.aiSummary}
                        </p>
                      </div>
                    </div>

                    {/* Internal Notes Module */}
                    <div className="bg-white border border-brand-border rounded-xl p-5 space-y-4">
                      <h4 className="text-xs font-bold text-brand-text uppercase tracking-wider flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-brand-secondary" /> Internal Team Notes
                      </h4>

                      <div className="space-y-3">
                        {activeConversation.notes.length === 0 ? (
                          <p className="text-xs text-brand-secondary italic">No team notes logged yet.</p>
                        ) : (
                          activeConversation.notes.map((note, nIdx) => (
                            <div key={nIdx} className="bg-brand-bg/50 border border-brand-border p-3 rounded-lg text-xs leading-relaxed text-brand-secondary">
                              {note}
                            </div>
                          ))
                        )}
                      </div>

                      {/* Add Note Form */}
                      <form onSubmit={handleAddNote} className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Log an internal notes comment..."
                          value={newNoteInput}
                          onChange={(e) => setNewNoteInput(e.target.value)}
                          className="flex-1 px-3 py-2 text-xs rounded-lg border border-brand-border focus:outline-none focus:ring-1 focus:ring-primary bg-brand-bg/20"
                        />
                        <button
                          type="submit"
                          className="px-3.5 py-2 text-xs font-semibold bg-brand-text text-white hover:bg-brand-text/90 rounded-lg cursor-pointer flex items-center gap-1 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </form>
                    </div>
                  </motion.div>
                )}

                {/* Conversation Chat Tab */}
                {rightPanelTab === "chat" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col h-full bg-white relative"
                  >
                    {/* Chat Bubble List */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-[calc(100vh-380px)]">
                      {activeConversation.messages.map((msg) => {
                        const isCustomer = msg.sender === "customer";
                        const isSystem = msg.sender === "system";

                        if (isSystem) {
                          return (
                            <div key={msg.id} className="flex justify-center my-2">
                              <div className="flex items-center gap-1.5 bg-[#F6F2EC] px-3.5 py-1 rounded-full border border-brand-border text-[9px] font-bold text-brand-secondary uppercase">
                                <Sparkles className="w-3 h-3 text-primary" />
                                <span>{msg.text}</span>
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div
                            key={msg.id}
                            className={`flex ${isCustomer ? "justify-start" : "justify-end"}`}
                          >
                            <div className="flex gap-2.5 max-w-[70%] items-end">
                              {isCustomer && (
                                <img
                                  src={activeConversation.customerAvatar}
                                  alt="avatar"
                                  className="w-7 h-7 rounded-full object-cover ring-1 ring-brand-border mb-1"
                                />
                              )}
                              <div
                                className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                                  isCustomer
                                    ? "bg-brand-hover text-brand-text rounded-bl-none border border-brand-border/40"
                                    : "bg-primary text-white rounded-br-none shadow-sm"
                                }`}
                              >
                                <p>{msg.text}</p>
                                <span className={`text-[8px] mt-1 block text-right font-medium ${isCustomer ? "text-brand-secondary" : "text-white/80"}`}>
                                  10m ago
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      <div ref={chatEndRef} />
                    </div>

                    {/* Chat Input Footer */}
                    <form onSubmit={handleSendMessage} className="p-4 border-t border-brand-border flex gap-3 bg-white">
                      <input
                        type="text"
                        placeholder={`Reply to ${activeConversation.customerName} on ${activeConversation.channel.toUpperCase()}...`}
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-brand-border focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary bg-brand-bg/25 text-brand-text"
                      />
                      <button
                        type="submit"
                        className="p-2.5 rounded-xl bg-primary text-white hover:bg-primary/95 transition-all shadow-sm cursor-pointer flex items-center justify-center flex-shrink-0"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </motion.div>
                )}

                {/* Activity Timeline Tab */}
                {rightPanelTab === "timeline" && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="p-6 space-y-6"
                  >
                    <div className="bg-white border border-brand-border rounded-xl p-6 relative">
                      <div className="absolute left-[33px] top-6 bottom-6 w-0.5 bg-brand-border" />
                      <div className="space-y-6">
                        {activeConversation.timeline.map((evt) => (
                          <div key={evt.id} className="flex gap-4 items-start relative z-10">
                            <div className="w-8 h-8 rounded-full border-2 border-primary bg-white flex items-center justify-center text-primary flex-shrink-0 shadow-sm font-semibold text-xs">
                              <Check className="w-4 h-4" />
                            </div>
                            <div className="flex-1 bg-brand-bg/30 border border-brand-border p-3.5 rounded-xl text-xs space-y-1">
                              <div className="flex justify-between items-baseline gap-2">
                                <h4 className="font-bold text-brand-text">{evt.action}</h4>
                                <span className="text-[9px] text-brand-secondary">10m ago</span>
                              </div>
                              {evt.details && (
                                <p className="text-brand-secondary leading-normal">{evt.details}</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 gap-3 bg-brand-bg/10">
            <AlertCircle className="w-8 h-8 text-brand-secondary" />
            <h3 className="text-sm font-bold text-brand-text">No active conversations</h3>
            <p className="text-xs text-brand-secondary max-w-xs leading-normal">
              Select or search for a customer conversation from the center column list to view operational CRM records.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
