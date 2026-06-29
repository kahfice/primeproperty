import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { User } from "@/lib/types";
import AgentSidebar from "@/components/agent/sidebar";
import AgentHeader from "@/components/agent/agent-header";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser) {
    redirect("/agent/login");
  }

  const { data: userData } = await supabase
    .from("users")
    .select("*")
    .eq("id", authUser.id)
    .single();

  if (!userData) {
    redirect("/agent/login");
  }

  const user = userData as User;

  return (
    <div className="min-h-screen bg-soft-gray flex">
      <AgentSidebar user={user} />
      <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
        <AgentHeader user={user} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
