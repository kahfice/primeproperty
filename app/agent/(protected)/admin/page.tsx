import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { User } from "@/lib/types";
import AdminClient from "./admin-client";

export const metadata: Metadata = {
  title: "Kelola Admin",
};

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user: authUser } } = await supabase.auth.getUser();

  if (!authUser) redirect("/agent/login");

  const { data: userData } = await supabase
    .from("users")
    .select("role")
    .eq("id", authUser.id)
    .single();

  if (userData?.role !== "superadmin") {
    redirect("/agent/dashboard");
  }

  const { data: admins } = await supabase
    .from("users")
    .select("*")
    .order("created_at", { ascending: false });

  return <AdminClient admins={(admins as User[]) || []} />;
}
