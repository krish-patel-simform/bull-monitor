import NavLinks from "@/component/ui/NavLinks";
import { Box } from "lucide-react";

export default function SidebarLayout() {
  return (
    <aside className="w-[280px] h-screen bg-[#16171b] border-r border-white/5 text-white flex flex-col justify-between p-5 shrink-0">
      <div className="flex flex-col">
        {/* Header / Logo */}
        <div className="flex items-center gap-4 px-2 mb-4">
          <div className="w-10 h-10 bg-[var(--bg-primary)] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
            <Box size={22} className="text-white" />
          </div>
          <h1 className="font-semibold text-[15px] leading-tight tracking-wide">
            Mini BullMQ<br />Dashboard
          </h1>
        </div>

        {/* navLinks */}
        <NavLinks />
      </div>

      {/* Connection Status Footer */}
      <div className="flex flex-col gap-3 mt-8">
        <div className="flex items-center gap-2 bg-[#1b2623] text-green-400 px-4 py-3 rounded-xl text-sm font-medium border border-green-500/10">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
          Connected
        </div>
        <div className="px-2">
          <p className="text-xs text-gray-500 font-mono tracking-wider">Redis: localhost:6379</p>
        </div>
      </div>
    </aside>
  );
}
