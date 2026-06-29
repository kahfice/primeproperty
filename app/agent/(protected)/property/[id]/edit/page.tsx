import type { Metadata } from "next";
import { redirect, notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Property } from "@/lib/types";
import PropertyForm from "@/components/agent/property-form";

export const metadata: Metadata = {
  title: "Edit Properti",
};

interface EditPropertyPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPropertyPage({ params }: EditPropertyPageProps) {
  const { id } = await params;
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

  const { data: property, error } = await supabase
    .from("properties")
    .select("*")
    .eq("id", id)
    .is("deleted_at", null)
    .single();

  if (error || !property) {
    notFound();
  }

  return (
    <PropertyForm
      mode="edit"
      initialData={property as Property}
      userId={authUser.id}
    />
  );
}
