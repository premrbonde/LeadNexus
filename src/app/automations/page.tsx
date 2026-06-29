"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Cpu,
  UserPlus,
  UserCheck,
  Bell,
  Sliders,
  Filter,
  Star,
  Plus,
  Sparkles,
  ArrowDown,
  Trash2,
  CheckCircle,
  PlayCircle,
  Zap,
  Activity,
  Layers,
  ChevronRight
} from "lucide-react";
import { useDemoData } from "../../context/DemoDataContext";
import { WorkflowStep, AutomationWorkflow } from "../../data/automations";

export default function AutomationsPage() {
  const { workflows, toggleWorkflowActive, addWorkflow } = useDemoData();

  // Active workflow being viewed in the visual builder canvas
  const [activeWorkflowId, setActiveWorkflowId] = useState<string>("wf_1");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newWorkflowName, setNewWorkflowName] = useState("");
  const [newWorkflowDesc, setNewWorkflowDesc] = useState("");

  const activeWorkflow = workflows.find(w => w.id === activeWorkflowId) || workflows[0];

  // Helper to map icons string to lucide components
  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case "MessageSquare":
        return <MessageSquare className="w-5 h-5 text-primary" />;
      case "Cpu":
        return <Cpu className="w-5 h-5 text-secondary" />;
      case "UserPlus":
        return <UserPlus className="w-5 h-5 text-brand-success" />;
      case "UserCheck":
        return <UserCheck className="w-5 h-5 text-brand-warning" />;
      case "Bell":
        return <Bell className="w-5 h-5 text-[#8A2BE2]" />;
      case "Layout":
        return <Layers className="w-5 h-5 text-primary" />;
      case "Filter":
        return <Filter className="w-5 h-5 text-secondary" />;
      case "Star":
        return <Star className="w-5 h-5 text-brand-warning" />;
      default:
        return <Zap className="w-5 h-5 text-brand-secondary" />;
    }
  };

  // Helper to map color borders per node type
  const getNodeBorder = (type: string) => {
    switch (type) {
      case "trigger":
        return "border-l-4 border-l-primary border-brand-border";
      case "condition":
        return "border-l-4 border-l-secondary border-brand-border";
      case "action":
      default:
        return "border-l-4 border-l-brand-success border-brand-border";
    }
  };

  // Add Action Node dynamically
  const handleAddNode = () => {
    if (!activeWorkflow) return;
    
    // Simulate appending a Slack/webhook action card to workflow
    const stepsCount = activeWorkflow.steps.length;
    const newStep: WorkflowStep = {
      id: `step_sim_${Date.now()}`,
      type: "action",
      title: "Send Slack Webhook Alert",
      description: `Dispatches JSON payload with lead details to Slack support channel (#leads).`,
      icon: "Bell"
    };

    activeWorkflow.steps.push(newStep);
    
    // Force re-render of page by setting ID again
    setActiveWorkflowId(activeWorkflow.id);
  };

  // Create workflow handler
  const handleCreateWorkflow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkflowName.trim()) return;

    const newWf: AutomationWorkflow = {
      id: `wf_${Date.now()}`,
      name: newWorkflowName.trim(),
      description: newWorkflowDesc.trim() || "Custom operations automation protocol.",
      isActive: true,
      steps: [
        {
          id: "step_init",
          type: "trigger",
          title: "New Incoming Conversation",
          description: "Runs when any message is synchronized across active integrations.",
          icon: "MessageSquare"
        },
        {
          id: "step_ai",
          type: "action",
          title: "Summarize with AI",
          description: "Generates custom summary and extracts contact details.",
          icon: "Cpu"
        }
      ]
    };

    addWorkflow(newWf);
    setActiveWorkflowId(newWf.id);
    setShowCreateModal(false);
    setNewWorkflowName("");
    setNewWorkflowDesc("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full select-none relative min-h-[calc(100vh-140px)]">
      {/* COLUMN 1 & 2: Visual Workflow Builder Canvas (Left) */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        {/* Active Title bar */}
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-brand-text truncate">{activeWorkflow?.name}</h2>
              <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase border ${
                activeWorkflow?.isActive ? "bg-brand-success/10 text-brand-success border-brand-success/20" : "bg-brand-hover text-brand-secondary border-brand-border"
              }`}>
                {activeWorkflow?.isActive ? "Active" : "Paused"}
              </span>
            </div>
            <p className="text-xs text-brand-secondary mt-1 max-w-lg leading-relaxed">
              {activeWorkflow?.description}
            </p>
          </div>

          {/* Toggle Button */}
          <button
            onClick={() => toggleWorkflowActive(activeWorkflow.id)}
            className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
              activeWorkflow?.isActive
                ? "bg-white hover:bg-brand-hover border-brand-border text-brand-secondary"
                : "bg-primary text-white border-primary hover:bg-primary/95"
            }`}
          >
            {activeWorkflow?.isActive ? "Pause Rules" : "Resume Protocol"}
          </button>
        </div>

        {/* Canvas Visual nodes grid */}
        <div className="flex-1 bg-brand-bg/40 border border-brand-border rounded-2xl-brand p-8 flex flex-col items-center overflow-y-auto relative min-h-[400px]">
          {/* Grid lines background */}
          <div className="absolute inset-0 bg-[radial-gradient(#ECEAE6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-40" />

          <div className="w-full max-w-sm flex flex-col items-center gap-6 relative z-10">
            {activeWorkflow?.steps.map((step, idx) => {
              return (
                <React.Fragment key={step.id}>
                  {/* Step Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`w-full bg-white border ${getNodeBorder(step.type)} rounded-xl p-4 shadow-sm hover:shadow transition-all group cursor-pointer relative`}
                  >
                    <div className="flex gap-3 items-center">
                      <div className="p-2 bg-brand-bg rounded-lg flex-shrink-0 group-hover:scale-105 transition-transform">
                        {getStepIcon(step.icon)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-brand-text capitalize truncate">{step.title}</h4>
                          <span className="text-[8px] font-bold text-brand-secondary uppercase bg-brand-hover px-1 py-0.2 rounded">
                            {step.type}
                          </span>
                        </div>
                        <p className="text-[10px] text-brand-secondary leading-normal mt-1 pr-4">{step.description}</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Connector Arrow (unless last card) */}
                  {idx < activeWorkflow.steps.length - 1 && (
                    <div className="flex flex-col items-center">
                      <div className="w-0.5 h-6 bg-brand-border border-dashed border-l" />
                      <div className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-bg border border-brand-border text-brand-secondary">
                        <ArrowDown className="w-3 h-3 text-brand-secondary" />
                      </div>
                      <div className="w-0.5 h-6 bg-brand-border border-dashed border-l" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}

            {/* Action node connector + button */}
            <div className="flex flex-col items-center w-full mt-2">
              <div className="w-0.5 h-6 bg-brand-border border-dashed border-l" />
              <button
                onClick={handleAddNode}
                className="px-4 py-2 border border-brand-border bg-white hover:bg-brand-hover rounded-xl text-xs font-bold text-brand-text flex items-center justify-center gap-2 cursor-pointer shadow-sm transition-colors hover:border-brand-secondary"
              >
                <Plus className="w-4 h-4 text-primary" />
                <span>Add Automation Node</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* COLUMN 3: Automations list directory & creation (Right) */}
      <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-6 select-none h-fit">
        <div className="flex items-center justify-between border-b border-brand-border pb-4">
          <div>
            <h3 className="text-xs font-bold text-brand-text uppercase tracking-wider">Automations</h3>
            <p className="text-[10px] text-brand-secondary mt-0.5">List of workspace protocols</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="p-1.5 rounded-lg bg-primary hover:bg-primary/95 text-white shadow-sm flex items-center justify-center cursor-pointer"
          >
            <Plus className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Workflows list */}
        <div className="space-y-3">
          {workflows.map((wf) => {
            const isSelected = activeWorkflowId === wf.id;
            return (
              <div
                key={wf.id}
                onClick={() => setActiveWorkflowId(wf.id)}
                className={`p-4 border rounded-xl cursor-pointer transition-all flex gap-3 items-start relative ${
                  isSelected
                    ? "border-primary bg-brand-hover/40 shadow-sm"
                    : "border-brand-border hover:bg-brand-bg/40"
                }`}
              >
                <div className={`p-2 bg-brand-bg rounded-lg flex-shrink-0 ${isSelected ? "text-primary border-primary" : "text-brand-secondary"}`}>
                  <Zap className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-bold text-brand-text truncate">{wf.name}</h4>
                  <p className="text-[10px] text-brand-secondary mt-1 leading-relaxed truncate">{wf.description}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-brand-secondary self-center" />
              </div>
            );
          })}
        </div>

        {/* Modal for creating custom automation */}
        {showCreateModal && (
          <>
            <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={() => setShowCreateModal(false)}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white border border-brand-border rounded-2xl-brand p-6 w-full max-w-md shadow-xl space-y-6"
              >
                <div>
                  <h3 className="text-sm font-bold text-brand-text flex items-center gap-1.5">
                    <Sparkles className="w-4.5 h-4.5 text-primary" /> Setup Custom Workflow
                  </h3>
                  <p className="text-[11px] text-brand-secondary mt-1">Configure workspace triggers, filters, and notifications.</p>
                </div>

                <form onSubmit={handleCreateWorkflow} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-brand-text">Workflow Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Bulk WhatsApp Routing"
                      value={newWorkflowName}
                      onChange={(e) => setNewWorkflowName(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-brand-border bg-brand-bg/30 text-brand-text rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-brand-text">Description</label>
                    <textarea
                      placeholder="e.g. Automatically process and route WhatsApp client inquires."
                      value={newWorkflowDesc}
                      onChange={(e) => setNewWorkflowDesc(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-brand-border bg-brand-bg/30 text-brand-text rounded-xl focus:outline-none focus:ring-1 focus:ring-primary h-20 resize-none"
                    />
                  </div>

                  <div className="flex gap-2 justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setShowCreateModal(false)}
                      className="px-3.5 py-1.5 text-xs font-bold border border-brand-border bg-white hover:bg-brand-hover text-brand-secondary rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-3.5 py-1.5 text-xs font-bold bg-primary text-white hover:bg-primary/95 rounded-lg cursor-pointer"
                    >
                      Initialize Builder
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
