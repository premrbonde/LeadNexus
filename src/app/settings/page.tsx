"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building,
  Palette,
  Bell,
  Users,
  Shield,
  CreditCard,
  Check,
  Plus,
  RefreshCw,
  Trash2,
  Lock,
  Sparkles,
  Key
} from "lucide-react";
import { useDemoData } from "../../context/DemoDataContext";

type SettingsTab = "company" | "branding" | "notifications" | "users" | "security" | "subscription";

export default function SettingsPage() {
  const { users } = useDemoData();
  const [activeTab, setActiveTab] = useState<SettingsTab>("company");

  // Mock Form States
  const [companyName, setCompanyName] = useState("LeadNexus Enterprises");
  const [companyWebsite, setCompanyWebsite] = useState("https://leadnexus.ai");
  const [companyIndustry, setCompanyIndustry] = useState("Technology & AI");
  const [primaryColor, setPrimaryColor] = useState("#E76F24");
  const [themeMode, setThemeMode] = useState("light");
  
  // Security API Keys Mock State
  const [apiKeys, setApiKeys] = useState<{ id: string; name: string; key: string; created: string }[]>([
    { id: "key_1", name: "Production Sandbox Sync", key: "ln_key_live_51Nv9...2x1e", created: "May 10, 2026" },
    { id: "key_2", name: "Staging Webhook Dispatch", key: "ln_key_test_51Nv9...a4r5", created: "June 1, 2026" }
  ]);
  const [newKeyName, setNewKeyName] = useState("");

  const handleGenerateKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;

    const newKey = {
      id: `key_${Date.now()}`,
      name: newKeyName.trim(),
      key: `ln_key_live_51Nv9...${Math.random().toString(36).substring(2, 6)}`,
      created: "Just now"
    };

    setApiKeys([...apiKeys, newKey]);
    setNewKeyName("");
  };

  const handleDeleteKey = (id: string) => {
    setApiKeys(apiKeys.filter(k => k.id !== id));
  };

  const tabsList: { name: string; value: SettingsTab; icon: React.ReactNode }[] = [
    { name: "Company Profile", value: "company", icon: <Building className="w-4 h-4" /> },
    { name: "Custom Branding", value: "branding", icon: <Palette className="w-4 h-4" /> },
    { name: "Notifications", value: "notifications", icon: <Bell className="w-4 h-4" /> },
    { name: "User Seats Slots", value: "users", icon: <Users className="w-4 h-4" /> },
    { name: "Security & Keys", value: "security", icon: <Shield className="w-4 h-4" /> },
    { name: "Billing Plan", value: "subscription", icon: <CreditCard className="w-4 h-4" /> }
  ];

  return (
    <div className="flex flex-col gap-8 w-full select-none">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-brand-text">Settings</h1>
        <p className="text-sm text-brand-secondary mt-1">
          Customize workspace settings, company branding, agent seats, and developer API credentials.
        </p>
      </div>

      {/* Settings layout wrapper */}
      <div className="flex flex-col md:flex-row border border-brand-border rounded-2xl-brand bg-white overflow-hidden shadow-sm min-h-[500px]">
        {/* Left vertical Tab list */}
        <div className="w-full md:w-64 border-r border-brand-border bg-white flex-shrink-0 p-4 space-y-1">
          {tabsList.map((tab) => {
            const isSelected = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-brand-hover text-primary shadow-sm"
                    : "text-brand-secondary hover:text-brand-text hover:bg-brand-hover/50"
                }`}
              >
                {tab.icon}
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Right Tab Content Body */}
        <div className="flex-1 p-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            {/* COMPANY */}
            {activeTab === "company" && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6 max-w-lg"
              >
                <div className="border-b border-brand-border pb-4">
                  <h3 className="text-sm font-bold text-brand-text">Company Settings</h3>
                  <p className="text-[11px] text-brand-secondary mt-0.5">Define company workspace metadata parameters.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-brand-text">Legal Organization Name</label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-brand-border rounded-xl bg-brand-bg/30 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-brand-text">Corporate Website URL</label>
                    <input
                      type="text"
                      value={companyWebsite}
                      onChange={(e) => setCompanyWebsite(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-brand-border rounded-xl bg-brand-bg/30 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-brand-text">Primary Industry</label>
                    <input
                      type="text"
                      value={companyIndustry}
                      onChange={(e) => setCompanyIndustry(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-brand-border rounded-xl bg-brand-bg/30 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-border/40">
                  <button className="px-4 py-2 bg-primary hover:bg-primary/95 text-white text-xs font-semibold rounded-xl shadow-sm cursor-pointer transition-colors">
                    Save Changes
                  </button>
                </div>
              </motion.div>
            )}

            {/* BRANDING */}
            {activeTab === "branding" && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6 max-w-lg"
              >
                <div className="border-b border-brand-border pb-4">
                  <h3 className="text-sm font-bold text-brand-text">Custom Branding Settings</h3>
                  <p className="text-[11px] text-brand-secondary mt-0.5">Customize UI theme colors and icons matching your startup brand.</p>
                </div>

                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-brand-text">Accent Branding Theme Color</label>
                    <div className="flex gap-4 items-center">
                      <input
                        type="color"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="w-10 h-10 border border-brand-border rounded-lg cursor-pointer bg-transparent"
                      />
                      <input
                        type="text"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="px-3 py-2 border border-brand-border rounded-xl text-xs bg-brand-bg/30 text-brand-text font-mono w-28 uppercase text-center"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-brand-text">Dashboard Visual Theme Mode</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => setThemeMode("light")}
                        className={`p-4 border rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all ${
                          themeMode === "light"
                            ? "border-primary bg-brand-hover text-primary font-bold"
                            : "border-brand-border hover:bg-brand-bg/50 text-brand-secondary"
                        }`}
                      >
                        <Check className="w-4 h-4" />
                        <span className="text-xs">Premium White Theme</span>
                      </button>
                      <button
                        onClick={() => {}}
                        disabled
                        className="p-4 border border-brand-border rounded-xl flex items-center justify-center gap-2 bg-brand-bg/30 text-brand-secondary/40 cursor-not-allowed opacity-50"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span className="text-xs">Dark Mode (Coming Soon)</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-border/40">
                  <button className="px-4 py-2 bg-primary hover:bg-primary/95 text-white text-xs font-semibold rounded-xl shadow-sm cursor-pointer transition-colors">
                    Apply Layout Styles
                  </button>
                </div>
              </motion.div>
            )}

            {/* NOTIFICATIONS */}
            {activeTab === "notifications" && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6 max-w-lg"
              >
                <div className="border-b border-brand-border pb-4">
                  <h3 className="text-sm font-bold text-brand-text">Workspace Notifications</h3>
                  <p className="text-[11px] text-brand-secondary mt-0.5">Toggle instant support notifications and reports digests.</p>
                </div>

                <div className="space-y-4">
                  {[
                    { title: "Email alerts for High Priority Leads", desc: "Sends custom summaries to workspace owners immediately." },
                    { title: "WhatsApp Daily Activity Digest", desc: "Summarizes team closures and pending inbox queries each morning." },
                    { title: "Real-time AI webhook events notifications", desc: "Populates the browser header bell notification center." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 items-start p-3 border border-brand-border/60 rounded-xl hover:bg-brand-bg/30 transition-colors">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 rounded border-brand-border accent-primary cursor-pointer mt-0.5"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-brand-text leading-tight">{item.title}</h4>
                        <p className="text-[10px] text-brand-secondary leading-normal mt-1">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-brand-border/40">
                  <button className="px-4 py-2 bg-primary hover:bg-primary/95 text-white text-xs font-semibold rounded-xl shadow-sm cursor-pointer transition-colors">
                    Save Preferences
                  </button>
                </div>
              </motion.div>
            )}

            {/* USERS */}
            {activeTab === "users" && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6"
              >
                <div className="border-b border-brand-border pb-4 flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-bold text-brand-text">Workspace User Seats</h3>
                    <p className="text-[11px] text-brand-secondary mt-0.5">Manage employee access credentials and support roles.</p>
                  </div>
                  <span className="text-xs font-semibold text-primary bg-brand-hover px-2.5 py-1 rounded-xl">
                    {users.length} of 10 Seats Used
                  </span>
                </div>

                {/* Users List */}
                <div className="space-y-3">
                  {users.map((u) => (
                    <div key={u.id} className="flex items-center justify-between p-3 border border-brand-border rounded-2xl hover:bg-brand-bg/30 transition-colors">
                      <div className="flex items-center gap-3">
                        <img src={u.avatar} alt={u.name} className="w-9 h-9 rounded-xl object-cover ring-1 ring-brand-border" />
                        <div>
                          <h4 className="text-xs font-bold text-brand-text">{u.name}</h4>
                          <span className="text-[10px] text-brand-secondary">{u.email}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] font-bold text-brand-secondary bg-brand-bg px-2.5 py-0.5 rounded border border-brand-border/60 capitalize">
                          {u.role}
                        </span>
                        <button className="text-[10px] font-semibold text-brand-secondary hover:text-brand-text cursor-pointer">
                          Edit permissions
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* SECURITY */}
            {activeTab === "security" && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6"
              >
                <div className="border-b border-brand-border pb-4">
                  <h3 className="text-sm font-bold text-brand-text">Developer Security Keys</h3>
                  <p className="text-[11px] text-brand-secondary mt-0.5">Generate API credentials and signing secrets for custom webhooks integrations.</p>
                </div>

                {/* API Keys Table */}
                <div className="space-y-3">
                  {apiKeys.map((k) => (
                    <div key={k.id} className="flex items-center justify-between p-4 border border-brand-border rounded-2xl bg-brand-bg/20">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <Key className="w-3.5 h-3.5 text-primary" />
                          <h4 className="text-xs font-bold text-brand-text truncate">{k.name}</h4>
                        </div>
                        <p className="text-[10px] text-brand-secondary mt-1 font-mono">{k.key}</p>
                      </div>
                      <div className="flex items-center gap-4 ml-4 flex-shrink-0">
                        <span className="text-[9px] text-brand-secondary font-semibold">Created {k.created}</span>
                        <button
                          onClick={() => handleDeleteKey(k.id)}
                          className="p-1.5 rounded-lg hover:bg-brand-danger/10 text-brand-secondary hover:text-brand-danger transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Generate form */}
                <form onSubmit={handleGenerateKey} className="flex gap-2 p-3 border border-brand-border/60 rounded-2xl bg-white max-w-md">
                  <input
                    type="text"
                    placeholder="e.g. Analytics Exporter Token"
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs rounded-lg border border-brand-border focus:outline-none focus:ring-1 focus:ring-primary bg-brand-bg/25 text-brand-text"
                    required
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-primary hover:bg-primary/95 text-white text-xs font-semibold rounded-lg shadow-sm cursor-pointer transition-colors"
                  >
                    Generate Secret
                  </button>
                </form>
              </motion.div>
            )}

            {/* SUBSCRIPTION */}
            {activeTab === "subscription" && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6 max-w-lg"
              >
                <div className="border-b border-brand-border pb-4">
                  <h3 className="text-sm font-bold text-brand-text">Billing Workspace Subscription</h3>
                  <p className="text-[11px] text-brand-secondary mt-0.5">Manage billing plan, invoice history, and limits.</p>
                </div>

                {/* Current plan card */}
                <div className="border border-brand-border rounded-2xl p-6 bg-brand-bg/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold text-primary uppercase bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                        Pro Workspace Plan
                      </span>
                      <h3 className="text-3xl font-bold tracking-tight text-brand-text mt-3">$249 <span className="text-xs font-semibold text-brand-secondary">/ month</span></h3>
                    </div>
                    <span className="text-xs text-brand-secondary font-semibold">Billed Annually</span>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-brand-border/40 grid grid-cols-2 gap-4 text-[11px] text-brand-secondary">
                    <div>
                      <span>Message Sync Limit:</span>
                      <strong className="text-brand-text block mt-0.5">50,000 / month</strong>
                    </div>
                    <div>
                      <span>Next Invoice Date:</span>
                      <strong className="text-brand-text block mt-0.5">July 15, 2026</strong>
                    </div>
                  </div>
                </div>

                {/* Upgrade links */}
                <div className="flex gap-2">
                  <button className="flex-1 py-2.5 px-4 bg-brand-text hover:bg-brand-text/90 text-white text-xs font-semibold rounded-xl shadow-sm cursor-pointer transition-colors">
                    Manage Payment Card
                  </button>
                  <button className="py-2.5 px-4 border border-brand-border hover:bg-brand-hover text-brand-secondary hover:text-brand-text text-xs font-semibold rounded-xl transition-all cursor-pointer">
                    View Invoices
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
