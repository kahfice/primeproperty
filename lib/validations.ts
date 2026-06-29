// ============================================
// PRIME PROPERTY - Zod Validation Schemas (Zod 4)
// ============================================

import { z } from "zod";

// ---- Property Schema ----
export const propertySchema = z.object({
  nama_property: z
    .string()
    .min(3, "Nama properti minimal 3 karakter")
    .max(100, "Nama properti maksimal 100 karakter"),
  group_name: z.string().optional().nullable(),
  lebar: z
    .number({ error: "Lebar harus berupa angka" })
    .positive("Lebar harus lebih dari 0"),
  panjang: z
    .number({ error: "Panjang harus berupa angka" })
    .positive("Panjang harus lebih dari 0"),
  hadap: z
    .array(z.string())
    .min(1, "Minimal pilih 1 arah hadap"),
  tipe: z.enum(["ruko", "villa"], {
    error: "Pilih tipe properti",
  }),
  tingkat: z
    .number({ error: "Tingkat harus berupa angka" })
    .min(1, "Tingkat minimal 1")
    .max(10, "Tingkat maksimal 10"),
  price: z
    .number({ error: "Harga harus berupa angka" })
    .int("Harga harus bilangan bulat")
    .positive("Harga harus lebih dari 0"),
  carport: z.boolean(),
  status: z.enum(["in_stock", "sold_out"], {
    error: "Pilih status properti",
  }),
  siap: z.enum(["siap_huni", "siap_kosong", "siap_huni_renovasi"], {
    error: "Pilih kesiapan properti",
  }),
  maps_link: z
    .string()
    .url("Link harus berupa URL valid")
    .refine(
      (url) => {
        if (!url) return true;
        return (
          url.includes("google.com/maps") ||
          url.includes("goo.gl") ||
          url.includes("maps.app.goo.gl") ||
          url.includes("maps.google.com")
        );
      },
      { message: "Link harus berupa URL Google Maps" }
    )
    .optional()
    .nullable()
    .or(z.literal("")),
  kawasan: z
    .array(z.string())
    .min(1, "Minimal pilih 1 kawasan"),
  unit: z.string().optional().nullable(),
});

export type PropertyFormData = z.infer<typeof propertySchema>;

// ---- Contact Form Schema ----
export const contactSchema = z.object({
  nama: z
    .string()
    .min(1, "Nama wajib diisi")
    .max(100, "Nama maksimal 100 karakter"),
  email: z
    .string()
    .min(1, "Email wajib diisi")
    .email("Format email tidak valid"),
  phone: z
    .string()
    .min(10, "Nomor HP minimal 10 digit")
    .max(15, "Nomor HP maksimal 15 digit")
    .regex(/^[0-9+\-\s]+$/, "Format nomor HP tidak valid"),
  message: z
    .string()
    .min(1, "Pesan wajib diisi")
    .max(1000, "Pesan maksimal 1000 karakter"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

// ---- Auth Schema ----
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email wajib diisi")
    .email("Format email tidak valid"),
  password: z
    .string()
    .min(1, "Password wajib diisi")
    .min(6, "Password minimal 6 karakter"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// ---- Admin Create Schema ----
export const createAdminSchema = z.object({
  email: z
    .string()
    .min(1, "Email wajib diisi")
    .email("Format email tidak valid"),
  full_name: z
    .string()
    .min(1, "Nama lengkap wajib diisi")
    .max(100, "Nama maksimal 100 karakter"),
  password: z
    .string()
    .min(8, "Password minimal 8 karakter")
    .regex(/[A-Z]/, "Password harus memiliki huruf kapital")
    .regex(/[0-9]/, "Password harus memiliki angka"),
  role: z.enum(["admin", "superadmin"], {
    error: "Pilih role",
  }),
});

export type CreateAdminFormData = z.infer<typeof createAdminSchema>;

// ---- Reset Password Schema ----
export const resetPasswordSchema = z.object({
  password: z
    .string()
    .min(8, "Password minimal 8 karakter")
    .regex(/[A-Z]/, "Password harus memiliki huruf kapital")
    .regex(/[0-9]/, "Password harus memiliki angka"),
});

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
