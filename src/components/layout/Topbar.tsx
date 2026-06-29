"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { Bell, Calendar, Download, ChevronDown, Check, User as UserIcon, LogOut, Settings } from "lucide-react";
import { useDemoData } from "../../context/DemoDataContext";
import Link from "next/link";

export default function Topbar() {
  const pathname = usePathname();
  const { notifications, markNotificationsAsRead, currentUser } = useDemoData();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadNotifications = notifications.filter(n => !n.isRead);

  // Format breadcrumb text
  const getPageTitle = () => {
    const segment = pathname.split("/").filter(Boolean)[0] || "dashboard";
    return segment.charAt(0).toUpperCase() + segment.slice(1);
  };

  return (
    <header className="flex items-center justify-between h-16 px-8 border-b border-brand-border bg-white text-brand-text relative z-20">
      {/* Left: Breadcrumbs */}
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-bold tracking-tight">{getPageTitle()}</h1>
        {pathname !== "/dashboard" && pathname !== "/" && (
          <div className="flex items-center text-xs text-brand-secondary gap-1.5 ml-2">
            <span>/</span>
            <span className="text-brand-text font-medium">{getPageTitle()}</span>
          </div>
        )}
      </div>

      {/* Right: Date Picker, Export, Notifications, Profile */}
      <div className="flex items-center gap-4">
        {/* Date Selector */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-brand-border bg-brand-bg hover:bg-brand-hover transition-colors text-xs font-medium cursor-pointer text-brand-secondary hover:text-brand-text">
          <Calendar className="w-4 h-4 text-brand-secondary" />
          <span>May 6 – May 12, 2026</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </div>

        {/* Export Button */}
        <button className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-brand-border bg-white hover:bg-brand-hover transition-colors text-xs font-medium cursor-pointer text-brand-text shadow-sm">
          <Download className="w-4 h-4 text-brand-secondary" />
          <span>Export Report</span>
        </button>

        {/* Notification Bell Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
              markNotificationsAsRead();
            }}
            className="relative flex items-center justify-center w-9 h-9 rounded-xl border border-brand-border hover:bg-brand-hover transition-colors cursor-pointer"
          >
            <Bell className="w-4.5 h-4.5 text-brand-text" />
            {unreadNotifications.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white shadow-sm ring-2 ring-white animate-pulse">
                {unreadNotifications.length}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {showNotifications && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
              <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-brand-border bg-white shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
                <div className="px-4 py-2 border-b border-brand-border flex items-center justify-between">
                  <h3 className="text-xs font-bold text-brand-text">Notifications</h3>
                  {unreadNotifications.length > 0 && (
                    <span className="text-[10px] font-medium text-primary bg-brand-hover px-2 py-0.5 rounded-full">
                      {unreadNotifications.length} New
                    </span>
                  )}
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-6 text-center text-xs text-brand-secondary">
                      No notifications yet
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`px-4 py-3 hover:bg-brand-bg transition-colors flex flex-col gap-1 border-b border-brand-border/40 last:border-0 ${
                          !notif.isRead ? "bg-brand-hover/30" : ""
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-brand-text">{notif.title}</span>
                          <span className="text-[10px] text-brand-secondary">{notif.timeAgo}</span>
                        </div>
                        <p className="text-[11px] text-brand-secondary leading-relaxed">{notif.message}</p>
                      </div>
                    ))
                  )}
                </div>
                <div className="px-4 py-1.5 text-center border-t border-brand-border/50">
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="text-[10px] font-semibold text-primary hover:underline"
                  >
                    Close Notification Center
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile Avatar Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 focus:outline-none cursor-pointer"
          >
            <div className="relative w-9 h-9">
              <img
                src={currentUser.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                alt={currentUser.name}
                className="w-full h-full rounded-xl object-cover ring-1 ring-brand-border shadow-sm"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-brand-success ring-2 ring-white" />
            </div>
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-xs font-semibold text-brand-text leading-none">{currentUser.name}</span>
              <span className="text-[10px] text-brand-secondary mt-0.5">{currentUser.role}</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-brand-secondary hidden lg:block" />
          </button>

          {/* Profile Dropdown Panel */}
          {showProfileMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)} />
              <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-brand-border bg-white shadow-lg py-1 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
                <div className="px-4 py-2.5 border-b border-brand-border">
                  <p className="text-xs font-semibold text-brand-text">{currentUser.name}</p>
                  <p className="text-[10px] text-brand-secondary truncate">{currentUser.email}</p>
                </div>
                <Link
                  href="/profile"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-2 px-4 py-2 text-xs text-brand-secondary hover:text-brand-text hover:bg-brand-hover transition-colors"
                >
                  <UserIcon className="w-4 h-4" />
                  <span>My Profile</span>
                </Link>
                <Link
                  href="/settings"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-2 px-4 py-2 text-xs text-brand-secondary hover:text-brand-text hover:bg-brand-hover transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </Link>
                <div className="border-t border-brand-border my-1" />
                <Link
                  href="/login"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-2 px-4 py-2 text-xs text-brand-danger hover:bg-brand-danger/5 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
