"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import type { Property } from "@/lib/types";
import PropertyTable from "@/components/agent/property-table";
import PropertyFilters from "@/components/agent/property-filters";
import { createClient } from "@/lib/supabase/client";

interface DashboardClientProps {
  properties: Property[];
  userRole: string;
}

export default function DashboardClient({ properties, userRole }: DashboardClientProps) {
  const router = useRouter();
  const [deleteTarget, setDeleteTarget] = useState<Property | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("properties")
        .update({ deleted_at: new Date().toISOString() })
        .eq("id", deleteTarget.id);

      if (error) throw error;

      toast.success(`Properti "${deleteTarget.nama_property}" berhasil dihapus.`);
      setDeleteTarget(null);
      router.refresh();
    } catch {
      toast.error("Gagal menghapus properti.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-black">Dashboard Properti</h1>
          <p className="text-sm text-dark-gray mt-1">
            {properties.length} properti ditemukan
          </p>
        </div>
        {userRole === "superadmin" && (
          <Link
            href="/agent/property/create"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-gold text-primary-black font-semibold text-sm rounded-xl hover:bg-accent-gold-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,169,97,0.3)] shrink-0"
          >
            <Plus size={18} />
            Tambah Properti
          </Link>
        )}
      </div>

      {/* Filters */}
      <PropertyFilters />

      {/* Table */}
      <PropertyTable
        data={properties}
        userRole={userRole}
        onDelete={(property) => setDeleteTarget(property)}
      />

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl animate-scale-in">
            <h3 className="text-lg font-bold text-primary-black mb-2">
              Hapus Properti
            </h3>
            <p className="text-dark-gray text-sm mb-6">
              Yakin hapus properti <strong>&ldquo;{deleteTarget.nama_property}&rdquo;</strong>?
              Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex items-center gap-3 justify-end">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={isDeleting}
                className="px-4 py-2 text-sm font-medium text-dark-gray hover:text-primary-black rounded-lg hover:bg-soft-gray transition-all"
              >
                Batal
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="px-4 py-2 text-sm font-medium text-white bg-accent-red rounded-lg hover:bg-accent-red-dark transition-all disabled:opacity-50"
              >
                {isDeleting ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
