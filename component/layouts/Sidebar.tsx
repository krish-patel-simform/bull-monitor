"use client";

import { useState } from "react";
import NavLinks from "@/component/ui/NavLinks";
import { Box, ChevronLeft, ChevronRight } from "lucide-react";
import RedisStatus from "@/component/ui/RedisStatus";
import { cn } from "@/lib/utils";

export default function SidebarLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "h-screen bg-[#16171b] border-r border-white/5 text-white flex flex-col justify-between p-5 shrink-0 transition-all duration-300 relative",
        isCollapsed ? "w-22.5" : "w-72",
      )}
    >
      <div className="flex flex-col">
        {/* Header / Logo */}
        <div
          className={cn(
            "flex items-center mb-6",
            isCollapsed ? "justify-center" : "gap-4 px-2",
          )}
        >
          <div className="w-10 h-10 bg-(--bg-primary) rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
            <Box size={22} className="text-white" />
          </div>

          {!isCollapsed && (
            <h1 className="font-semibold text-[15px] leading-tight tracking-wide whitespace-nowrap overflow-hidden opacity-100 transition-opacity duration-300">
              Mini BullMQ
              <br />
              Dashboard
            </h1>
          )}

          {/* Collapse Toggle Button */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="absolute -right-3 top-8 bg-[#1e1e24] p-1 rounded-full border border-white/10 text-white/50 hover:text-white transition-all z-20 shadow-sm"
          >
            {isCollapsed ? (
              <ChevronRight size={14} />
            ) : (
              <ChevronLeft size={14} />
            )}
          </button>
        </div>

        {/* navLinks */}
        <div className="mt-2">
          <NavLinks isCollapsed={isCollapsed} />
        </div>
      </div>

      {/* Connection Status Footer */}
      <div className={cn(isCollapsed && "hidden")}>
        <RedisStatus showDbInfo={true} />
      </div>

      {isCollapsed && (
        <div
          className="flex justify-center items-center py-4 bg-[#1b2623] rounded-xl border border-green-500/10 mb-2"
          title="Connected to Redis"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
        </div>
      )}
    </aside>
  );
}
