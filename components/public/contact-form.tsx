"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Send, Loader2 } from "lucide-react";
import { contactSchema, type ContactFormData } from "@/lib/validations";
import { createClient } from "@/lib/supabase/client";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from("contact_messages").insert({
        nama: data.nama,
        email: data.email,
        phone: data.phone,
        message: data.message,
      });

      if (error) throw error;

      toast.success("Pesan terkirim, tim kami akan menghubungi Anda.");
      reset();
    } catch {
      toast.error("Gagal mengirim pesan. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Nama */}
      <div>
        <label htmlFor="contact-nama" className="block text-sm font-medium text-primary-black mb-1.5">
          Nama <span className="text-accent-red">*</span>
        </label>
        <input
          id="contact-nama"
          type="text"
          {...register("nama")}
          placeholder="Masukkan nama Anda"
          className="w-full px-4 py-3 rounded-xl border border-border bg-white text-primary-black placeholder:text-dark-gray/50 focus:outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all duration-200"
        />
        {errors.nama && (
          <p className="mt-1.5 text-sm text-accent-red">{errors.nama.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-primary-black mb-1.5">
          Email <span className="text-accent-red">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          {...register("email")}
          placeholder="contoh@email.com"
          className="w-full px-4 py-3 rounded-xl border border-border bg-white text-primary-black placeholder:text-dark-gray/50 focus:outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all duration-200"
        />
        {errors.email && (
          <p className="mt-1.5 text-sm text-accent-red">{errors.email.message}</p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="contact-phone" className="block text-sm font-medium text-primary-black mb-1.5">
          Nomor HP <span className="text-accent-red">*</span>
        </label>
        <input
          id="contact-phone"
          type="tel"
          {...register("phone")}
          placeholder="08123456789"
          className="w-full px-4 py-3 rounded-xl border border-border bg-white text-primary-black placeholder:text-dark-gray/50 focus:outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all duration-200"
        />
        {errors.phone && (
          <p className="mt-1.5 text-sm text-accent-red">{errors.phone.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-primary-black mb-1.5">
          Pesan <span className="text-accent-red">*</span>
        </label>
        <textarea
          id="contact-message"
          {...register("message")}
          placeholder="Tulis pesan Anda..."
          rows={5}
          className="w-full px-4 py-3 rounded-xl border border-border bg-white text-primary-black placeholder:text-dark-gray/50 focus:outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all duration-200 resize-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-sm text-accent-red">{errors.message.message}</p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-accent-gold text-primary-black font-semibold rounded-xl hover:bg-accent-gold-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,169,97,0.3)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Mengirim...
          </>
        ) : (
          <>
            <Send size={18} />
            Kirim Pesan
          </>
        )}
      </button>
    </form>
  );
}
