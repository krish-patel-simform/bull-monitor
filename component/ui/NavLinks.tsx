"use client";

import { type NavLink } from "@/types/navlinks.type";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ListTodo,
  Plus,
  Layers,
  AlertTriangle,
  Settings,
} from "lucide-react";

const NAVLINKS: NavLink[] = [
  {
    label: "Overview",
    href: "/",
    icon: <LayoutDashboard size={18} />,
  },
  {
    label: "Jobs",
    href: "/jobs",
    icon: <ListTodo size={18} />,
  },
  {
    label: "Add Job (Test)",
    href: "/add-job",
    icon: <Plus size={18} />,
  },
  {
    label: "Queues",
    href: "/queues",
    icon: <Layers size={18} />,
  },
  {
    label: "Failed Jobs",
    href: "/failed-jobs",
    icon: <AlertTriangle size={18} />,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: <Settings size={18} />,
  },
];

export default function NavLinks({ isCollapsed }: { isCollapsed?: boolean }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-2 w-full mt-6">
      {NAVLINKS.map((link) => {
        const isActive =
          pathname === link.href ||
          (pathname === "/" && link.href === "/overview");

        return (
          <Link
            key={link.href}
            href={link.href}
            title={isCollapsed ? link.label : undefined}
            className={cn(
              "flex items-center rounded-xl transition-all duration-200 text-[14px] font-medium tracking-wide",
              isCollapsed ? "justify-center p-3" : "gap-3 px-4 py-3",
              isActive
                ? "bg-(--bg-primary) text-white shadow-md shadow-indigo-500/20"
                : "text-gray-400 hover:text-white hover:bg-white/5",
            )}
          >
            <div className="shrink-0">{link.icon}</div>
            {!isCollapsed && (
              <span className="whitespace-nowrap">{link.label}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
