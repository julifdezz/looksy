"use client";

import { useState } from "react";
import { MobileApp } from "@/components/looksy/mobile-app";
import { DashboardB2B } from "@/components/looksy/dashboard-b2b";
import { AdminPanel } from "@/components/looksy/admin-panel";

type View = "mobile" | "dashboard" | "admin";

export default function Home() {
  const [view, setView] = useState<View>("mobile");

  return (
    <main className="min-h-screen bg-muted/30">
      {/* View Switcher */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-card border border-border rounded-full p-1 shadow-lg">
        <button
          onClick={() => setView("mobile")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            view === "mobile"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          App B2C
        </button>
        <button
          onClick={() => setView("dashboard")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            view === "dashboard"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Panel B2B
        </button>
        <button
          onClick={() => setView("admin")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            view === "admin"
              ? "bg-accent text-accent-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Admin
        </button>
      </div>

      {/* Content */}
      <div className="pt-16">
        {view === "mobile" && <MobileApp />}
        {view === "dashboard" && <DashboardB2B />}
        {view === "admin" && <AdminPanel />}
      </div>
    </main>
  );
}
