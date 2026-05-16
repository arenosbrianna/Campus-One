"use client";

import React, { useEffect, useState } from "react";
import { Bell, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopNavbarProps {
  className?: string;
}

export function TopNavbar({ className }: TopNavbarProps) {
  const [instituteName, setInstituteName] = useState<string>("Institute Name");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);

  useEffect(() => {
    void fetch("/api/school")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.name) setInstituteName(data.name);
      })
      .catch(() => {});

    void fetch("/api/dashboard")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.activities)) setNotifications(data.activities);
      })
      .catch(() => {});
  }, []);

  return (
    <header className={cn("bg-white/80 backdrop-blur-sm border-b border-gray-200 h-20 flex items-center justify-end px-10 flex-shrink-0 shadow-sm sticky top-0 z-30", className)}>
      <div className="flex items-center gap-4">
        <div className="relative">
          <button
            aria-expanded={notificationsOpen}
            aria-label="Open notifications"
            className={cn(
              "relative flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-gray-600 transition-colors",
              notificationsOpen ? "bg-gray-100 border-gray-200" : "hover:bg-gray-100",
            )}
            onClick={() => setNotificationsOpen((open) => !open)}
            type="button"
          >
            <Bell className="w-5 h-5" />
            {notifications.length > 0 && <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500" />}
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-3 w-80 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
              <div className="border-b border-gray-100 px-5 py-4">
                <p className="text-sm font-bold text-gray-900">Notifications</p>
                <p className="mt-0.5 text-[11px] font-medium text-gray-500">Recent system activity</p>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notification, index) => (
                    <div key={`${notification}-${index}`} className="flex gap-3 border-b border-gray-100 px-5 py-4 last:border-0">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <p className="text-sm font-medium leading-5 text-gray-700">{notification}</p>
                    </div>
                  ))
                ) : (
                  <div className="px-5 py-10 text-center">
                    <p className="text-sm font-bold text-gray-900">No notifications yet</p>
                    <p className="mt-1 text-xs text-gray-500">Saved actions will appear here.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="h-10 w-px bg-gray-200"></div>
        <span className="font-semibold text-sm text-gray-900">{instituteName}</span>
      </div>
    </header>
  );
}
