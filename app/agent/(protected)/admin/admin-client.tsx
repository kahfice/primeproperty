"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Plus, Loader2, UserPlus, Shield, ShieldOff, KeyRound, X,
  Eye, EyeOff
} from "lucide-react";
import type { User } from "@/lib/types";
import { createAdminSchema, resetPasswordSchema, type CreateAdminFormData, type ResetPasswordFormData } from "@/lib/validations";
import { formatTanggal } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

interface AdminClientProps {
  admins: User[];
}

type ModalType = "create" | "reset" | null;

export default function AdminClient({ admins }: AdminClientProps) {
  const router = useRouter();
  const [modal, setModal] = useState<ModalType>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Create Admin Form
  const createForm = useForm<CreateAdminFormData>({
    resolver: zodResolver(createAdminSchema),
    defaultValues: { role: "admin" },
  });

  // Reset Password Form
  const resetForm = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const handleCreateAdmin = async (data: CreateAdminFormData) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "create", ...data }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Gagal membuat admin");

      toast.success("Admin berhasil dibuat!");
      createForm.reset();
      setModal(null);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal membuat admin");
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleActive = async (user: User) => {
    setIsLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("users")
        .update({ is_active: !user.is_active })
        .eq("id", user.id);
      if (error) throw error;

      toast.success(
        user.is_active ? `${user.full_name} dinonaktifkan.` : `${user.full_name} diaktifkan.`
      );
      router.refresh();
    } catch {
      toast.error("Gagal mengubah status admin.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (data: ResetPasswordFormData) => {
    if (!selectedUser) return;
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reset_password",
          userId: selectedUser.id,
          password: data.password,
        }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Gagal reset password");

      toast.success(`Password ${selectedUser.full_name} berhasil direset.`);
      resetForm.reset();
      setModal(null);
      setSelectedUser(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal reset password");
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 rounded-xl border border-border bg-white text-primary-black placeholder:text-dark-gray/50 focus:outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all duration-200 text-sm";

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary-black">Kelola Admin</h1>
          <p className="text-sm text-dark-gray mt-1">{admins.length} admin terdaftar</p>
        </div>
        <button
          onClick={() => {
            createForm.reset();
            setModal("create");
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-gold text-primary-black font-semibold text-sm rounded-xl hover:bg-accent-gold-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,169,97,0.3)]"
        >
          <Plus size={18} />
          Tambah Admin
        </button>
      </div>

      {/* Admin Table */}
      <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-soft-gray">
                <th className="px-4 py-3 text-left text-xs font-semibold text-dark-gray uppercase tracking-wider">Nama</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-dark-gray uppercase tracking-wider">Email</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-dark-gray uppercase tracking-wider">Role</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-dark-gray uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-dark-gray uppercase tracking-wider">Dibuat</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-dark-gray uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((admin) => (
                <tr key={admin.id} className="border-b border-border/50 hover:bg-accent-gold/3 transition-colors">
                  <td className="px-4 py-3 font-medium text-primary-black">{admin.full_name || "-"}</td>
                  <td className="px-4 py-3 text-dark-gray">{admin.email}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      admin.role === "superadmin"
                        ? "bg-accent-gold/10 text-accent-gold-dark"
                        : "bg-blue-50 text-blue-600"
                    }`}>
                      {admin.role === "superadmin" ? "Superadmin" : "Admin"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      admin.is_active
                        ? "bg-status-in-stock-bg text-status-in-stock"
                        : "bg-status-sold-out-bg text-status-sold-out"
                    }`}>
                      {admin.is_active ? "Aktif" : "Nonaktif"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-dark-gray text-sm">{formatTanggal(admin.created_at)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleToggleActive(admin)}
                        disabled={isLoading}
                        className={`p-1.5 rounded-lg transition-all ${
                          admin.is_active
                            ? "text-dark-gray hover:text-accent-red hover:bg-accent-red/5"
                            : "text-dark-gray hover:text-status-in-stock hover:bg-status-in-stock-bg"
                        }`}
                        title={admin.is_active ? "Nonaktifkan" : "Aktifkan"}
                      >
                        {admin.is_active ? <ShieldOff size={16} /> : <Shield size={16} />}
                      </button>
                      <button
                        onClick={() => {
                          setSelectedUser(admin);
                          resetForm.reset();
                          setModal("reset");
                        }}
                        className="p-1.5 text-dark-gray hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                        title="Reset Password"
                      >
                        <KeyRound size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Admin Modal */}
      {modal === "create" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-primary-black flex items-center gap-2">
                <UserPlus size={20} className="text-accent-gold" />
                Tambah Admin
              </h3>
              <button onClick={() => setModal(null)} className="text-dark-gray hover:text-primary-black">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={createForm.handleSubmit(handleCreateAdmin)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-primary-black mb-1.5">Nama Lengkap</label>
                <input {...createForm.register("full_name")} placeholder="Nama lengkap" className={inputClass} />
                {createForm.formState.errors.full_name && (
                  <p className="mt-1 text-xs text-accent-red">{createForm.formState.errors.full_name.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-primary-black mb-1.5">Email</label>
                <input type="email" {...createForm.register("email")} placeholder="email@domain.com" className={inputClass} />
                {createForm.formState.errors.email && (
                  <p className="mt-1 text-xs text-accent-red">{createForm.formState.errors.email.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-primary-black mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    {...createForm.register("password")}
                    placeholder="Min. 8 karakter"
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-gray hover:text-primary-black"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {createForm.formState.errors.password && (
                  <p className="mt-1 text-xs text-accent-red">{createForm.formState.errors.password.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-primary-black mb-1.5">Role</label>
                <select {...createForm.register("role")} className={inputClass}>
                  <option value="admin">Admin</option>
                  <option value="superadmin">Superadmin</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModal(null)} className="px-4 py-2 text-sm text-dark-gray hover:text-primary-black rounded-lg hover:bg-soft-gray transition-all">
                  Batal
                </button>
                <button type="submit" disabled={isLoading} className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold text-primary-black text-sm font-semibold rounded-lg hover:bg-accent-gold-light transition-all disabled:opacity-50">
                  {isLoading ? <Loader2 size={16} className="animate-spin" /> : <UserPlus size={16} />}
                  Buat Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reset Password Modal */}
      {modal === "reset" && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-primary-black flex items-center gap-2">
                <KeyRound size={20} className="text-accent-gold" />
                Reset Password
              </h3>
              <button onClick={() => { setModal(null); setSelectedUser(null); }} className="text-dark-gray hover:text-primary-black">
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-dark-gray mb-4">
              Reset password untuk <strong>{selectedUser.full_name}</strong> ({selectedUser.email})
            </p>
            <form onSubmit={resetForm.handleSubmit(handleResetPassword)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-primary-black mb-1.5">Password Baru</label>
                <input type="password" {...resetForm.register("password")} placeholder="Min. 8 karakter" className={inputClass} />
                {resetForm.formState.errors.password && (
                  <p className="mt-1 text-xs text-accent-red">{resetForm.formState.errors.password.message}</p>
                )}
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => { setModal(null); setSelectedUser(null); }} className="px-4 py-2 text-sm text-dark-gray hover:text-primary-black rounded-lg hover:bg-soft-gray transition-all">
                  Batal
                </button>
                <button type="submit" disabled={isLoading} className="inline-flex items-center gap-2 px-4 py-2 bg-accent-gold text-primary-black text-sm font-semibold rounded-lg hover:bg-accent-gold-light transition-all disabled:opacity-50">
                  {isLoading ? <Loader2 size={16} className="animate-spin" /> : <KeyRound size={16} />}
                  Reset Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
