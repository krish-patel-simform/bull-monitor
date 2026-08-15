"use client";

import { usePathname } from "next/navigation";
import { Bell, Search, Zap } from "lucide-react";
import RedisStatus from "../ui/RedisStatus";

export default function Header() {
  const pathname = usePathname();

  // Dynamically format the page title based on the route
  const title =
    pathname === "/"
      ? "Overview"
      : pathname
          ?.split("/")
          .pop()
          ?.replace(/-/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase()) || "Dashboard";

  return (
    <header className="flex items-center justify-between px-8 py-5 bg-[#1e1e24] border-b border-white/5 shrink-0 z-10 text-white">
      {/* Dynamic Page Title */}
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-white/95">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-6">
        {/* Sleek Search Bar */}
        <div className="relative hidden md:block group">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-indigo-400 transition-colors"
            size={16}
          />
          <input
            type="text"
            placeholder="Search queues or jobs..."
            className="bg-[#16171b] border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white/80 placeholder:text-white/30 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all w-64 shadow-inner"
          />
        </div>

        {/* Live Status Indicator */}
        <RedisStatus showDbInfo={false} />

        {/* Utility Icons */}
        <div className="flex items-center gap-1">
          <button className="p-2 text-white/50 hover:text-white/90 hover:bg-white/5 rounded-lg transition-colors relative">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-indigo-500 border-2 border-[#1e1e24]"></span>
          </button>

          {/* <button className="p-2 text-white/50 hover:text-amber-400 hover:bg-amber-400/10 rounded-lg transition-colors">
            <Zap size={18} />
          </button> */}
        </div>
      </div>
    </header>
  );
}
