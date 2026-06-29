"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, Users, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { AGENT_NAV_ITEMS } from "@/lib/constants";
import type { User } from "@/lib/types";

const iconMap: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard size={20} />,
  FileText: <FileText size={20} />,
  Users: <Users size={20} />,
};

export default function AgentSidebar({ user }: { user: User }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const filteredItems = AGENT_NAV_ITEMS.filter(
    (item) => !item.superadminOnly || user.role === "superadmin"
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex fixed top-0 left-0 h-screen flex-col bg-primary-black border-r border-white/10 z-40 transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 h-16 border-b border-white/10">
          <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-accent-gold/30 shrink-0">
            <Image src="/logo.jpg" alt="Prime Property" fill className="object-cover" />
          </div>
          {!collapsed && (
            <span className="text-white font-bold text-sm">
              Prime <span className="text-accent-gold">Property</span>
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {filteredItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-accent-gold/10 text-accent-gold"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                } ${collapsed ? "justify-center" : ""}`}
                title={collapsed ? item.label : undefined}
              >
                <span className="shrink-0">{iconMap[item.icon]}</span>
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Collapse Toggle */}
        <div className="border-t border-white/10 p-3">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-white/40 hover:text-white/70 rounded-lg hover:bg-white/5 transition-all duration-200"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            {!collapsed && <span className="text-xs">Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-primary-black border-t border-white/10 z-40 flex items-center justify-around px-2 py-2">
        {filteredItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg text-xs transition-all duration-200 ${
                isActive
                  ? "text-accent-gold"
                  : "text-white/50"
              }`}
            >
              {iconMap[item.icon]}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
