import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import type { Property } from "@/lib/types";
import {
  formatRupiah,
  formatTanggalWaktu,
  formatDimensi,
  formatLuas,
  getTipeLabel,
  getStatusLabel,
  getSiapLabel,
} from "@/lib/utils";
import StatusBadge from "@/components/agent/status-badge";

export const metadata: Metadata = {
  title: "Detail Properti",
};

interface PropertyDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: authUser } = await supabase.auth.getUser();
  const { data: userData } = await supabase
    .from("users")
    .select("role")
    .eq("id", authUser.user!.id)
    .single();

  const { data: property, error } = await supabase
    .from("properties")
    .select("*")
    .eq("id", id)
    .is("deleted_at", null)
    .single();

  if (error || !property) {
    notFound();
  }

  const p = property as Property;

  const details = [
    { label: "Nama Properti", value: p.nama_property },
    { label: "Group", value: p.group_name || "-" },
    { label: "Unit", value: p.unit || "-" },
    { label: "Tipe", value: getTipeLabel(p.tipe) },
    { label: "Dimensi (L x P)", value: `${formatDimensi(p.lebar, p.panjang)} m` },
    { label: "Luas", value: formatLuas(p.lebar, p.panjang) },
    { label: "Tingkat", value: p.tingkat.toString() },
    { label: "Hadap", value: p.hadap.join(", ") },
    { label: "Harga", value: formatRupiah(p.price), highlight: true },
    { label: "Carport", value: p.carport ? "Ya" : "Tidak" },
    { label: "Kawasan", value: p.kawasan.join(", ") },
    { label: "Dibuat", value: formatTanggalWaktu(p.created_at) },
    { label: "Terakhir Update", value: formatTanggalWaktu(p.updated_at) },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20 lg:pb-0">
      {/* Back + Actions */}
      <div className="flex items-center justify-between">
        <Link
          href="/agent/dashboard"
          className="inline-flex items-center gap-2 text-sm text-dark-gray hover:text-primary-black transition-colors"
        >
          <ArrowLeft size={16} />
          Kembali ke Dashboard
        </Link>
        {userData?.role === "superadmin" && (
          <Link
            href={`/agent/property/${p.id}/edit`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold text-primary-black text-sm font-semibold rounded-xl hover:bg-accent-gold-light transition-all duration-300"
          >
            <Pencil size={16} />
            Edit Properti
          </Link>
        )}
      </div>

      {/* Header Card */}
      <div className="bg-white rounded-2xl border border-border p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-primary-black">
              {p.nama_property}
            </h1>
            {p.group_name && (
              <p className="text-dark-gray mt-1">{p.group_name}</p>
            )}
            <div className="flex items-center gap-2 mt-3">
              <StatusBadge status={p.status} type="status" />
              <StatusBadge status={p.siap} type="siap" />
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-dark-gray">Harga</p>
            <p className="text-2xl font-bold text-accent-gold-dark">
              {formatRupiah(p.price)}
            </p>
          </div>
        </div>

        {/* Detail Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {details.map((item) => (
            <div
              key={item.label}
              className="flex items-start justify-between p-3 rounded-lg bg-soft-gray/50"
            >
              <span className="text-sm text-dark-gray">{item.label}</span>
              <span
                className={`text-sm font-medium text-right ${
                  item.highlight ? "text-accent-gold-dark" : "text-primary-black"
                }`}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Maps Link */}
        {p.maps_link && (
          <div className="mt-6 pt-6 border-t border-border">
            <a
              href={p.maps_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-black text-white text-sm font-medium rounded-xl hover:bg-primary-black-light transition-all duration-300"
            >
              <ExternalLink size={16} />
              Buka di Google Maps
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
