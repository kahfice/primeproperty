import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PropertyForm from "@/components/agent/property-form";

export const metadata: Metadata = {
  title: "Tambah Properti",
};

export default async function CreatePropertyPage() {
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

  return <PropertyForm mode="create" userId={authUser.id} />;
}
