"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { DemoDataProvider } from "../../context/DemoDataContext";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isLoginPage = pathname === "/login";

  if (isLoginPage) {
    return (
      <DemoDataProvider>
        <div className="min-h-screen bg-brand-bg text-brand-text flex flex-col font-sans">
          {children}
        </div>
      </DemoDataProvider>
    );
  }

  return (
    <DemoDataProvider>
      <div className="flex h-screen overflow-hidden bg-brand-bg text-brand-text font-sans">
        {/* Left Sidebar */}
        <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

        {/* Right Content Column */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Top Bar */}
          <Topbar />

          {/* Page Container */}
          <div className="flex-1 overflow-y-auto bg-brand-bg relative">
            <AnimatePresence mode="wait">
              <motion.main
                key={pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="p-8 max-w-7xl mx-auto w-full min-h-[calc(100vh-64px)] flex flex-col gap-8"
              >
                {children}
              </motion.main>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </DemoDataProvider>
  );
}
