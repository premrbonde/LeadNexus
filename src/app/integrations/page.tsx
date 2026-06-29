"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plug,
  ExternalLink,
  ShieldCheck,
  CheckCircle,
  FileText,
  AlertCircle,
  Sparkles,
  Link as LinkIcon,
  RefreshCw,
  X
} from "lucide-react";
import { useDemoData } from "../../context/DemoDataContext";
import { IntegrationItem } from "../../data/integrations";

export default function IntegrationsPage() {
  const { integrations, toggleIntegration } = useDemoData();
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);

  const activeApp = integrations.find(i => i.id === selectedAppId) || null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full select-none relative min-h-[calc(100vh-140px)]">
      {/* COLUMN 1 & 2: Grid of integrations (Left) */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text">Integrations</h1>
          <p className="text-sm text-brand-secondary mt-1">
            Connect third-party customer conversation sources to sync threads into LeadNexus.
          </p>
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {integrations.map((app) => {
            return (
              <div
                key={app.id}
                onClick={() => setSelectedAppId(app.id)}
                className={`bg-white border p-6 rounded-2xl-brand hover:shadow-md transition-all duration-300 flex flex-col gap-4 relative cursor-pointer group ${
                  app.connected ? "border-primary/45 shadow-sm" : "border-brand-border"
                }`}
              >
                {/* Connection Line indicator */}
                {app.connected && (
                  <div className="absolute right-6 top-6 flex items-center gap-1.5 bg-brand-success/15 border border-brand-success/20 px-2 py-0.5 rounded-full text-[9px] font-bold text-brand-success uppercase">
                    <CheckCircle className="w-3 h-3 text-brand-success" />
                    <span>Connected</span>
                  </div>
                )}

                {/* App icon name */}
                <div className="flex gap-4 items-center">
                  <img
                    src={app.avatar}
                    alt={app.name}
                    className="w-12 h-12 rounded-xl object-cover ring-1 ring-brand-border flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-bold text-brand-text text-sm">{app.name}</h3>
                    <p className="text-[10px] text-brand-secondary mt-0.5">{app.tagline}</p>
                  </div>
                </div>

                <p className="text-xs text-brand-secondary leading-relaxed mt-1 flex-1">
                  {app.description}
                </p>

                {/* Toggle switch row */}
                <div className="flex items-center justify-between border-t border-brand-border/40 pt-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedAppId(app.id);
                    }}
                    className="text-xs font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Configure API</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-brand-secondary uppercase">
                      {app.connected ? "Active" : "Offline"}
                    </span>
                    {/* Toggle Slider */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleIntegration(app.id);
                      }}
                      className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors cursor-pointer focus:outline-none ${
                        app.connected ? "bg-primary" : "bg-brand-border"
                      }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                          app.connected ? "translate-x-5.5" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* COLUMN 3: Integration details configuration panel (Right) */}
      <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-6 select-none h-fit">
        {activeApp ? (
          <>
            <div className="flex items-center justify-between border-b border-brand-border pb-4">
              <div className="flex items-center gap-2">
                <Plug className="w-4.5 h-4.5 text-primary" />
                <h3 className="text-xs font-bold text-brand-text uppercase tracking-wider">Sync Console</h3>
              </div>
              <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase border ${
                activeApp.connected ? "bg-brand-success/10 text-brand-success border-brand-success/20" : "bg-brand-hover text-brand-secondary border-brand-border"
              }`}>
                {activeApp.connected ? "Synchronized" : "Connection Pending"}
              </span>
            </div>

            {/* App Info banner */}
            <div className="flex gap-4 items-center">
              <img
                src={activeApp.avatar}
                alt={activeApp.name}
                className="w-10 h-10 rounded-xl object-cover ring-1 ring-brand-border flex-shrink-0"
              />
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-brand-text truncate">{activeApp.name}</h4>
                <p className="text-[10px] text-brand-secondary truncate">{activeApp.tagline}</p>
              </div>
            </div>

            {/* Simulated Webhook Tokens */}
            <div className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-brand-secondary uppercase">OAuth Webhook Client ID</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={`client_ln_${activeApp.id}_${activeApp.connected ? "9a8b7c6d5e" : "unset"}`}
                    readOnly
                    className="flex-1 px-3 py-1.5 text-[10px] rounded-lg border border-brand-border bg-brand-bg/40 text-brand-secondary font-mono select-all focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-brand-secondary uppercase">API Payload Endpoint URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={`https://api.leadnexus.ai/v1/webhooks/${activeApp.id}`}
                    readOnly
                    className="flex-1 px-3 py-1.5 text-[10px] rounded-lg border border-brand-border bg-brand-bg/40 text-brand-secondary font-mono select-all focus:outline-none"
                  />
                </div>
              </div>

              {activeApp.connected ? (
                <div className="bg-brand-bg/50 border border-brand-border rounded-xl p-4 space-y-3.5">
                  <div className="flex justify-between items-center text-[10px] text-brand-secondary">
                    <span className="flex items-center gap-1"><RefreshCw className="w-3.5 h-3.5 text-brand-secondary animate-spin" /> Sync Interval:</span>
                    <span className="font-semibold text-brand-text">Real-time Webhook</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-brand-secondary">
                    <span className="flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5 text-brand-success" /> Sync Status:</span>
                    <span className="font-semibold text-brand-success">Active & Healthy</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-brand-secondary">
                    <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-primary" /> API Security:</span>
                    <span className="font-semibold text-brand-text">HMAC Signed (SHA256)</span>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-brand-warning/10 border border-brand-warning/20 rounded-xl flex gap-3 text-brand-warning">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-[10px] leading-relaxed">
                    <strong>Integration Offline:</strong> Toggle the status switch to authorize OAuth client permissions and retrieve real-time customer data feeds.
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-brand-border/40 pt-4 flex gap-2">
              <button
                onClick={() => toggleIntegration(activeApp.id)}
                className={`flex-1 py-2 px-3 rounded-xl border text-xs font-semibold text-center cursor-pointer transition-all ${
                  activeApp.connected
                    ? "bg-brand-bg hover:bg-brand-hover border-brand-border text-brand-text"
                    : "bg-primary text-white border-primary hover:bg-primary/95 shadow-sm"
                }`}
              >
                {activeApp.connected ? "Disconnect Integration" : "Authorize Integration"}
              </button>
            </div>
          </>
        ) : (
          <div className="p-8 text-center text-xs text-brand-secondary flex flex-col items-center gap-2">
            <Plug className="w-6 h-6 text-brand-secondary" />
            <span>Select an app from the grid to configure custom webhook tokens and credentials.</span>
          </div>
        )}
      </div>
    </div>
  );
}
