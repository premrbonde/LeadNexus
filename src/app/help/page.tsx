"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  Search,
  BookOpen,
  Send,
  MessageCircle,
  FileText,
  Mail,
  CheckCircle,
  ChevronDown,
  Sparkles,
  LifeBuoy
} from "lucide-react";

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  
  // Accordion active indexes
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Support Form State
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const faqs = [
    {
      q: "How do I connect my WhatsApp Business API?",
      a: "Navigate to the Integrations tab, click 'Authorize Integration' on the WhatsApp card. You will be prompted to link your Meta Business Account and select a verified phone number. Sync is instantaneous, and incoming chats will automatically populate the inbox center."
    },
    {
      q: "What does the AI Lead Summary track?",
      a: "The LeadNexus AI analyzes multi-turn conversations on Email, WhatsApp, and IG to extract key prospect interests, budget constraints, industry type, and purchase intent. It automatically populates the AI Summary cards and updates priority scores in real-time."
    },
    {
      q: "How do visual workflow automations execute?",
      a: "Workflows are card-based node chains. A Trigger (e.g. Website submit) initializes execution. Conditions filter the payload, and actions (e.g. Create Lead, Smart Assign, follow-up calendar alerts) execute sequentially in the background."
    },
    {
      q: "Does LeadNexus support multiple languages?",
      a: "Yes! LeadNexus supports translation for customer queries in over 40 languages, including Spanish, German, Hindi, and Mandarin. The agent workspace and AI summaries remain in English for uniform processing."
    }
  ];

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    setTicketId(`TKT_${Math.floor(1000 + Math.random() * 9000)}`);
    setFormSubmitted(true);
    setSubject("");
    setMessage("");
  };

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full select-none relative min-h-[calc(100vh-140px)]">
      {/* COLUMN 1 & 2: Search, FAQ Accordions & Docs (Left) */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-text">Help Center</h1>
          <p className="text-sm text-brand-secondary mt-1">
            Browse product documentation, search FAQs, or submit a direct ticket to support.
          </p>
        </div>

        {/* Search bar FAQ */}
        <div className="relative w-full">
          <Search className="absolute left-4 top-3.5 w-4.5 h-4.5 text-brand-secondary" />
          <input
            type="text"
            placeholder="Search FAQs (e.g. WhatsApp, automation nodes, API)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 text-xs rounded-xl border border-brand-border bg-white text-brand-text focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
          />
        </div>

        {/* FAQs list */}
        <div className="bg-white border border-brand-border rounded-2xl-brand p-6 space-y-4">
          <h3 className="text-xs font-bold text-brand-text uppercase tracking-wider flex items-center gap-1.5 border-b border-brand-border pb-3">
            <HelpCircle className="w-4 h-4 text-primary" /> Frequently Asked Questions
          </h3>

          <div className="divide-y divide-brand-border/40">
            {filteredFaqs.length === 0 ? (
              <p className="py-4 text-xs text-brand-secondary">No FAQs match your search query.</p>
            ) : (
              filteredFaqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div key={idx} className="py-3.5">
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                    >
                      <span className="text-xs font-bold text-brand-text group-hover:text-primary transition-colors">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-brand-secondary transition-transform ${isOpen ? "rotate-180 text-primary" : ""}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="text-[11px] text-brand-secondary mt-2.5 leading-relaxed bg-brand-bg/40 p-3 rounded-lg border border-brand-border/60">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Documentation Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-brand-border rounded-2xl-brand p-5 space-y-3">
            <BookOpen className="w-5 h-5 text-primary" />
            <h4 className="text-xs font-bold text-brand-text">Integration Guides</h4>
            <p className="text-[11px] text-brand-secondary leading-normal">
              Learn how to connect custom webhooks, secure client OAuth payloads, and configure API listeners.
            </p>
            <a href="#" className="text-[10px] font-bold text-primary hover:underline block pt-1.5">Read Guides →</a>
          </div>

          <div className="bg-white border border-brand-border rounded-2xl-brand p-5 space-y-3">
            <FileText className="w-5 h-5 text-secondary" />
            <h4 className="text-xs font-bold text-brand-text">Automation Recipes</h4>
            <p className="text-[11px] text-brand-secondary leading-normal">
              Pre-built visual routing recipes for Real Estate, digital agencies, and eCommerce stores.
            </p>
            <a href="#" className="text-[10px] font-bold text-primary hover:underline block pt-1.5">View Recipes →</a>
          </div>
        </div>
      </div>

      {/* COLUMN 3: Submit Support Ticket Form (Right) */}
      <div className="bg-white border border-brand-border rounded-2xl-brand p-6 flex flex-col gap-6 select-none h-fit">
        <div className="flex items-center justify-between border-b border-brand-border pb-4">
          <div className="flex items-center gap-2">
            <LifeBuoy className="w-4.5 h-4.5 text-primary" />
            <h3 className="text-xs font-bold text-brand-text uppercase tracking-wider">Direct Support</h3>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!formSubmitted ? (
            <motion.form
              key="support-form"
              onSubmit={handleSupportSubmit}
              className="space-y-4"
            >
              <p className="text-[11px] text-brand-secondary leading-normal">
                Can't find what you're looking for? Log a support ticket directly with our team.
              </p>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-brand-text">Ticket Subject</label>
                <input
                  type="text"
                  placeholder="e.g. WhatsApp verification pending"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-brand-border bg-brand-bg/30 text-brand-text rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-brand-text">Message / Issue Details</label>
                <textarea
                  placeholder="Explain the issues you are facing in detail..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-brand-border bg-brand-bg/30 text-brand-text rounded-xl focus:outline-none focus:ring-1 focus:ring-primary h-28 resize-none leading-relaxed"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-brand-text hover:bg-brand-text/90 text-white font-semibold rounded-xl text-xs shadow-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Ticket</span>
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="success-message"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-6 text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-brand-success/10 text-brand-success flex items-center justify-center mx-auto">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-brand-text">Support Ticket Submitted</h4>
                <p className="text-[10px] text-brand-secondary mt-1">Ref ID: <strong className="font-mono text-brand-text">{ticketId}</strong></p>
              </div>
              <p className="text-[11px] text-brand-secondary leading-normal">
                Our support team has logged your issue. A representative will contact you at your admin account email.
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="text-xs font-bold text-primary hover:underline cursor-pointer block pt-2 mx-auto"
              >
                Log another ticket
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
