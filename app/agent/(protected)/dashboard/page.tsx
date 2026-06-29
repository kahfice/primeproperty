import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { Property } from "@/lib/types";
import DashboardClient from "./dashboard-client";

export const metadata: Metadata = {
  title: "Dashboard",
};

interface DashboardPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const params = await searchParams;
  const supabase = await createClient();

  // Get current user
  const { data: { user: authUser } } = await supabase.auth.getUser();
  const { data: userData } = await supabase
    .from("users")
    .select("role")
    .eq("id", authUser!.id)
    .single();

  // Build query
  let query = supabase
    .from("properties")
    .select("*")
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  // Apply filters
  const search = typeof params.search === "string" ? params.search : undefined;
  const tipe = typeof params.tipe === "string" ? params.tipe : undefined;
  const status = typeof params.status === "string" ? params.status : undefined;
  const siap = typeof params.siap === "string" ? params.siap : undefined;
  const hadap = typeof params.hadap === "string" ? params.hadap : undefined;
  const kawasan = typeof params.kawasan === "string" ? params.kawasan : undefined;
  const lebarMin = typeof params.lebar_min === "string" ? parseFloat(params.lebar_min) : undefined;
  const hargaMax = typeof params.harga_max === "string" ? parseFloat(params.harga_max) : undefined;
  const carport = typeof params.carport === "string" ? params.carport : undefined;

  if (search) {
    query = query.or(
      `nama_property.ilike.%${search}%,group_name.ilike.%${search}%`
    );
  }

  if (tipe) query = query.eq("tipe", tipe);
  if (status) query = query.eq("status", status);
  if (siap) query = query.eq("siap", siap);
  if (hadap) query = query.contains("hadap", [hadap]);
  if (kawasan) query = query.contains("kawasan", [kawasan]);
  if (lebarMin && !isNaN(lebarMin)) query = query.gte("lebar", lebarMin);
  if (hargaMax && !isNaN(hargaMax)) query = query.lte("price", hargaMax);
  if (carport === "true") query = query.eq("carport", true);
  if (carport === "false") query = query.eq("carport", false);

  const { data: properties } = await query;

  return (
    <DashboardClient
      properties={(properties as Property[]) || []}
      userRole={userData?.role || "admin"}
    />
  );
}
