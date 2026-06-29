"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { propertySchema, type PropertyFormData } from "@/lib/validations";
import { HADAP_OPTIONS } from "@/lib/constants";
import { createClient } from "@/lib/supabase/client";
import type { Property } from "@/lib/types";

interface PropertyFormProps {
  mode: "create" | "edit";
  initialData?: Property;
  userId: string;
}

export default function PropertyForm({ mode, initialData, userId }: PropertyFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [kawasanInput, setKawasanInput] = useState("");

  const defaultValues: Partial<PropertyFormData> = initialData
    ? {
        nama_property: initialData.nama_property,
        group_name: initialData.group_name,
        lebar: initialData.lebar,
        panjang: initialData.panjang,
        hadap: initialData.hadap,
        tipe: initialData.tipe,
        tingkat: initialData.tingkat,
        price: initialData.price,
        carport: initialData.carport,
        status: initialData.status,
        siap: initialData.siap,
        maps_link: initialData.maps_link || "",
        kawasan: initialData.kawasan,
        unit: initialData.unit,
      }
    : {
        hadap: [],
        kawasan: [],
        carport: false,
        status: "in_stock",
        siap: "siap_kosong",
        tipe: "ruko",
        tingkat: 1,
      };

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, dirtyFields },
  } = useForm<PropertyFormData>({
    resolver: zodResolver(propertySchema),
    defaultValues,
  });

  const watchedHadap = watch("hadap") || [];
  const watchedKawasan = watch("kawasan") || [];

  const isDirty = Object.keys(dirtyFields).length > 0;

  const onSubmit = async (data: PropertyFormData) => {
    setIsSubmitting(true);
    try {
      const supabase = createClient();

      const payload = {
        nama_property: data.nama_property,
        group_name: data.group_name || null,
        lebar: data.lebar,
        panjang: data.panjang,
        hadap: data.hadap,
        tipe: data.tipe,
        tingkat: data.tingkat,
        price: data.price,
        carport: data.carport,
        status: data.status,
        siap: data.siap,
        maps_link: data.maps_link || null,
        kawasan: data.kawasan,
        unit: data.unit || null,
      };

      if (mode === "create") {
        const { error } = await supabase.from("properties").insert({
          ...payload,
          created_by: userId,
        });
        if (error) throw error;

        // Log audit
        await supabase.from("audit_logs").insert({
          user_id: userId,
          action: "CREATE",
          entity: "property",
          new_data: payload,
        });

        toast.success("Properti berhasil ditambahkan!");
      } else {
        const { error } = await supabase
          .from("properties")
          .update(payload)
          .eq("id", initialData!.id);
        if (error) throw error;

        // Log audit with old data
        await supabase.from("audit_logs").insert({
          user_id: userId,
          action: "UPDATE",
          entity: "property",
          entity_id: initialData!.id,
          old_data: {
            nama_property: initialData!.nama_property,
            group_name: initialData!.group_name,
            lebar: initialData!.lebar,
            panjang: initialData!.panjang,
            hadap: initialData!.hadap,
            tipe: initialData!.tipe,
            tingkat: initialData!.tingkat,
            price: initialData!.price,
            carport: initialData!.carport,
            status: initialData!.status,
            siap: initialData!.siap,
            maps_link: initialData!.maps_link,
            kawasan: initialData!.kawasan,
            unit: initialData!.unit,
          },
          new_data: payload,
        });

        toast.success("Properti berhasil diperbarui!");
      }

      router.push("/agent/dashboard");
      router.refresh();
    } catch {
      toast.error(
        mode === "create"
          ? "Gagal menambahkan properti."
          : "Gagal memperbarui properti."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 rounded-xl border border-border bg-white text-primary-black placeholder:text-dark-gray/50 focus:outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all duration-200 text-sm";
  const labelClass = "block text-sm font-medium text-primary-black mb-1.5";
  const errorClass = "mt-1 text-xs text-accent-red";

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 lg:pb-0">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/agent/dashboard"
            className="p-2 text-dark-gray hover:text-primary-black hover:bg-soft-gray rounded-lg transition-all"
          >
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-primary-black">
              {mode === "create" ? "Tambah Properti" : "Edit Properti"}
            </h1>
            {mode === "edit" && isDirty && (
              <p className="text-xs text-accent-gold mt-1 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-accent-gold inline-block" />
                Ada perubahan belum disimpan
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl border border-border p-6 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
          {/* Nama Properti */}
          <div className="sm:col-span-2">
            <label htmlFor="nama_property" className={labelClass}>
              Nama Properti <span className="text-accent-red">*</span>
            </label>
            <input
              id="nama_property"
              {...register("nama_property")}
              placeholder="Contoh: Ruko Golden Boulevard A1"
              className={inputClass}
            />
            {errors.nama_property && <p className={errorClass}>{errors.nama_property.message}</p>}
          </div>

          {/* Group Name */}
          <div>
            <label htmlFor="group_name" className={labelClass}>Group</label>
            <input
              id="group_name"
              {...register("group_name")}
              placeholder="Contoh: Golden Boulevard"
              className={inputClass}
            />
          </div>

          {/* Unit */}
          <div>
            <label htmlFor="unit" className={labelClass}>Unit</label>
            <input
              id="unit"
              {...register("unit")}
              placeholder="Contoh: A1"
              className={inputClass}
            />
          </div>

          {/* Tipe */}
          <div>
            <label htmlFor="tipe" className={labelClass}>
              Tipe <span className="text-accent-red">*</span>
            </label>
            <select id="tipe" {...register("tipe")} className={inputClass}>
              <option value="ruko">Ruko</option>
              <option value="villa">Villa</option>
            </select>
            {errors.tipe && <p className={errorClass}>{errors.tipe.message}</p>}
          </div>

          {/* Tingkat */}
          <div>
            <label htmlFor="tingkat" className={labelClass}>
              Tingkat <span className="text-accent-red">*</span>
            </label>
            <input
              id="tingkat"
              type="number"
              step="0.5"
              min="1"
              max="10"
              {...register("tingkat", { valueAsNumber: true })}
              className={inputClass}
            />
            {errors.tingkat && <p className={errorClass}>{errors.tingkat.message}</p>}
          </div>

          {/* Lebar */}
          <div>
            <label htmlFor="lebar" className={labelClass}>
              Lebar (m) <span className="text-accent-red">*</span>
            </label>
            <input
              id="lebar"
              type="number"
              step="0.01"
              min="0"
              {...register("lebar", { valueAsNumber: true })}
              placeholder="0.00"
              className={inputClass}
            />
            {errors.lebar && <p className={errorClass}>{errors.lebar.message}</p>}
          </div>

          {/* Panjang */}
          <div>
            <label htmlFor="panjang" className={labelClass}>
              Panjang (m) <span className="text-accent-red">*</span>
            </label>
            <input
              id="panjang"
              type="number"
              step="0.01"
              min="0"
              {...register("panjang", { valueAsNumber: true })}
              placeholder="0.00"
              className={inputClass}
            />
            {errors.panjang && <p className={errorClass}>{errors.panjang.message}</p>}
          </div>

          {/* Price */}
          <div>
            <label htmlFor="price" className={labelClass}>
              Harga (Rp) <span className="text-accent-red">*</span>
            </label>
            <input
              id="price"
              type="number"
              min="0"
              {...register("price", { valueAsNumber: true })}
              placeholder="1350000000"
              className={inputClass}
            />
            {errors.price && <p className={errorClass}>{errors.price.message}</p>}
          </div>

          {/* Status */}
          <div>
            <label htmlFor="status" className={labelClass}>
              Status <span className="text-accent-red">*</span>
            </label>
            <select id="status" {...register("status")} className={inputClass}>
              <option value="in_stock">In Stock</option>
              <option value="sold_out">Sold Out</option>
            </select>
            {errors.status && <p className={errorClass}>{errors.status.message}</p>}
          </div>

          {/* Siap */}
          <div>
            <label htmlFor="siap" className={labelClass}>
              Kesiapan <span className="text-accent-red">*</span>
            </label>
            <select id="siap" {...register("siap")} className={inputClass}>
              <option value="siap_huni">Siap Huni</option>
              <option value="siap_kosong">Siap Kosong</option>
              <option value="siap_huni_renovasi">Siap Huni (Renovasi)</option>
            </select>
            {errors.siap && <p className={errorClass}>{errors.siap.message}</p>}
          </div>

          {/* Carport */}
          <div>
            <label className={labelClass}>Carport</label>
            <label className="flex items-center gap-3 cursor-pointer mt-2">
              <input
                type="checkbox"
                {...register("carport")}
                className="w-5 h-5 rounded border-border text-accent-gold focus:ring-accent-gold/20 cursor-pointer"
              />
              <span className="text-sm text-primary-black">Tersedia Carport</span>
            </label>
          </div>

          {/* Hadap */}
          <div className="sm:col-span-2">
            <label className={labelClass}>
              Arah Hadap <span className="text-accent-red">*</span>
            </label>
            <Controller
              name="hadap"
              control={control}
              render={({ field }) => (
                <div className="flex flex-wrap gap-2">
                  {HADAP_OPTIONS.map((h) => {
                    const selected = (field.value || []).includes(h);
                    return (
                      <button
                        key={h}
                        type="button"
                        onClick={() => {
                          const current = field.value || [];
                          field.onChange(
                            selected
                              ? current.filter((v: string) => v !== h)
                              : [...current, h]
                          );
                        }}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200 ${
                          selected
                            ? "bg-accent-gold/10 border-accent-gold text-accent-gold-dark"
                            : "border-border text-dark-gray hover:border-accent-gold/30"
                        }`}
                      >
                        {h}
                      </button>
                    );
                  })}
                </div>
              )}
            />
            {errors.hadap && <p className={errorClass}>{errors.hadap.message}</p>}
          </div>

          {/* Kawasan */}
          <div className="sm:col-span-2">
            <label className={labelClass}>
              Kawasan <span className="text-accent-red">*</span>
            </label>
            <Controller
              name="kawasan"
              control={control}
              render={({ field }) => (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={kawasanInput}
                      onChange={(e) => setKawasanInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          const val = kawasanInput.trim();
                          if (val && !(field.value || []).includes(val)) {
                            field.onChange([...(field.value || []), val]);
                            setKawasanInput("");
                          }
                        }
                      }}
                      placeholder="Ketik kawasan lalu tekan Enter"
                      className={inputClass}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const val = kawasanInput.trim();
                        if (val && !(field.value || []).includes(val)) {
                          field.onChange([...(field.value || []), val]);
                          setKawasanInput("");
                        }
                      }}
                      className="px-4 py-2 bg-accent-gold/10 text-accent-gold-dark text-sm font-medium rounded-xl hover:bg-accent-gold/20 transition-all shrink-0"
                    >
                      Tambah
                    </button>
                  </div>
                  {(field.value || []).length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {(field.value || []).map((k: string) => (
                        <span
                          key={k}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-gold/10 text-accent-gold-dark text-xs font-medium"
                        >
                          {k}
                          <button
                            type="button"
                            onClick={() =>
                              field.onChange((field.value || []).filter((v: string) => v !== k))
                            }
                            className="hover:text-accent-red transition-colors text-base leading-none"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            />
            {errors.kawasan && <p className={errorClass}>{errors.kawasan.message}</p>}
          </div>

          {/* Maps Link */}
          <div className="sm:col-span-2">
            <label htmlFor="maps_link" className={labelClass}>
              Google Maps Link
            </label>
            <input
              id="maps_link"
              {...register("maps_link")}
              placeholder="https://maps.google.com/..."
              className={inputClass}
            />
            {errors.maps_link && <p className={errorClass}>{errors.maps_link.message}</p>}
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-border">
          <Link
            href="/agent/dashboard"
            className="px-5 py-2.5 text-sm font-medium text-dark-gray hover:text-primary-black rounded-xl hover:bg-soft-gray transition-all"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-accent-gold text-primary-black text-sm font-semibold rounded-xl hover:bg-accent-gold-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,169,97,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Save size={16} />
                {mode === "create" ? "Simpan Properti" : "Update Properti"}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
