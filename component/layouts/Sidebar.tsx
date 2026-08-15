import NavLinks from "@/component/ui/NavLinks";
import { Box } from "lucide-react";
import RedisStatus from "@/component/ui/RedisStatus";

export default function SidebarLayout() {
  return (
    <aside className="w-70 h-screen bg-[#16171b] border-r border-white/5 text-white flex flex-col justify-between p-5 shrink-0">
      <div className="flex flex-col">
        {/* Header / Logo */}
        <div className="flex items-center gap-4 px-2 mb-4">
          <div className="w-10 h-10 bg-(--bg-primary) rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
            <Box size={22} className="text-white" />
          </div>
          <h1 className="font-semibold text-[15px] leading-tight tracking-wide">
            Mini BullMQ
            <br />
            Dashboard
          </h1>
        </div>

        {/* navLinks */}
        <NavLinks />
      </div>

      {/* Connection Status Footer */}
      <RedisStatus />
    </aside>
  );
}
