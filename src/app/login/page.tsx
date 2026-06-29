"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@leadnexus.ai");
  const [password, setPassword] = useState("••••••••");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate login lag
    setTimeout(() => {
      setLoading(false);
      router.push("/dashboard");
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-brand-bg relative overflow-hidden">
      {/* Background aesthetics */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#E76F24]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#A7967D]/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-white border border-brand-border rounded-2xl-brand p-8 shadow-sm"
      >
        {/* Brand header */}
        <div className="flex flex-col items-center text-center gap-3 mb-8">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary text-white shadow-sm">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-brand-text">LeadNexus</h2>
            <p className="text-xs text-brand-secondary mt-1">
              Every Customer Conversation. One Intelligent Workspace.
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-brand-danger/10 border border-brand-danger/20 text-brand-danger text-xs text-center font-medium">
            {error}
          </div>
        )}

        {/* Login form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brand-text flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-brand-secondary" /> Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-brand-border text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary bg-brand-bg/30 text-brand-text"
              required
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-brand-text flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-brand-secondary" /> Password
              </label>
              <a href="#" className="text-[11px] font-semibold text-primary hover:underline">
                Forgot password?
              </a>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-brand-border text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary bg-brand-bg/30 text-brand-text"
              required
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="remember"
              defaultChecked
              className="w-4 h-4 rounded border-brand-border accent-primary cursor-pointer"
            />
            <label htmlFor="remember" className="text-xs font-medium text-brand-secondary select-none cursor-pointer">
              Remember this device for 30 days
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 bg-primary hover:bg-primary/95 text-white font-semibold rounded-xl text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <span>{loading ? "Signing in..." : "Continue"}</span>
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        {/* Demo login instructions footer */}
        <div className="mt-8 pt-6 border-t border-brand-border/60 flex items-center gap-3 text-brand-secondary justify-center">
          <ShieldCheck className="w-5 h-5 text-brand-secondary flex-shrink-0" />
          <p className="text-[10px] leading-normal text-left">
            <strong>Investor/Client Demo Mode:</strong> Clicking Continue uses seeded mock workspace data. No actual server credentials are required.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
