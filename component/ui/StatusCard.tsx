import { ReactNode } from "react";
import {
  Activity,
  CheckSquare,
  Clock,
  AlertTriangle,
  Play,
  LayoutGrid,
} from "lucide-react";

export type StatusType =
  | "Total Jobs"
  | "Waiting"
  | "Active"
  | "Completed"
  | "Failed"
  | "Delayed";

type StatusCardProps = {
  title: StatusType;
  value: number;
  // Make icon and bgColor optional since we can infer them from the title
  icon?: ReactNode;
  bgColor?: string;
};

// Map each status to its specific colors and default icons to match the design
const STATUS_CONFIG: Record<
  StatusType,
  {
    colorText: string;
    colorBg: string;
    colorBorder: string;
    DefaultIcon: ReactNode;
  }
> = {
  "Total Jobs": {
    colorText: "text-blue-400",
    colorBg: "bg-blue-400/10",
    colorBorder: "border-blue-500/20",
    DefaultIcon: <Activity size={18} />,
  },
  Waiting: {
    colorText: "text-amber-500",
    colorBg: "bg-amber-500/10",
    colorBorder: "border-amber-500/20",
    DefaultIcon: <Clock size={18} />,
  },
  Active: {
    colorText: "text-emerald-400",
    colorBg: "bg-emerald-400/10",
    colorBorder: "border-emerald-500/20",
    DefaultIcon: <Play size={18} />,
  },
  Completed: {
    colorText: "text-green-500",
    colorBg: "bg-green-500/10",
    colorBorder: "border-green-500/20",
    DefaultIcon: <CheckSquare size={18} />,
  },
  Failed: {
    colorText: "text-rose-500",
    colorBg: "bg-rose-500/10",
    colorBorder: "border-rose-500/20",
    DefaultIcon: <AlertTriangle size={18} />,
  },
  Delayed: {
    colorText: "text-purple-400",
    colorBg: "bg-purple-400/10",
    colorBorder: "border-purple-500/20",
    DefaultIcon: <Clock size={18} />,
  },
};

export default function StatusCard({
  title,
  icon,
  value,
  bgColor,
}: StatusCardProps) {
  // Use inferred config based on title, or fallback to a default if title isn't recognized
  const config = STATUS_CONFIG[title] || STATUS_CONFIG["Total Jobs"];

  const displayIcon = icon || config.DefaultIcon;

  return (
    <div className="relative flex flex-col p-5 bg-[#16171b] border border-white/5 rounded-xl shadow-sm hover:border-white/10 transition-colors group overflow-hidden">
      <div className="flex justify-between items-start mb-2 z-10">
        <h3 className="text-sm font-medium text-white/60 tracking-wide">
          {title}
        </h3>

        {/* Top right icon with thematic colors */}
        <div
          className={`p-2 rounded-lg ${config.colorBg} ${config.colorText} ${config.colorBorder} border shadow-inner`}
        >
          {displayIcon}
        </div>
      </div>

      <div className="z-10 mt-1">
        <p className="text-3xl font-bold text-white/95 tracking-tight">
          {value.toLocaleString()}
        </p>
      </div>

      {/* Decorative subtle gradient glow at the bottom matching the status color */}
      <div
        className={`absolute -bottom-6 -right-6 w-24 h-24 ${config.colorBg} blur-3xl opacity-30 group-hover:opacity-50 transition-opacity rounded-full pointer-events-none`}
      ></div>
    </div>
  );
}
