"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { LogOut, User as UserIcon } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@/lib/types";

export default function AgentHeader({ user }: { user: User }) {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    toast.success("Berhasil logout");
    router.push("/agent/login");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-border h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      {/* Left */}
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-semibold text-primary-black hidden sm:block">
          Agent Portal
        </h2>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* User Info */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent-gold/10 text-accent-gold flex items-center justify-center">
            <UserIcon size={16} />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-primary-black leading-tight">
              {user.full_name || user.email}
            </p>
            <p className="text-xs text-dark-gray capitalize">{user.role}</p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="p-2 text-dark-gray hover:text-accent-red hover:bg-accent-red/5 rounded-lg transition-all duration-200"
          title="Logout"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
