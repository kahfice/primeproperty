import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import ContactForm from "@/components/public/contact-form";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi Prime Property untuk konsultasi properti. Kami siap membantu Anda.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-primary-black py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(201,169,97,0.3) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-accent-gold text-sm font-semibold uppercase tracking-wider">
            Hubungi Kami
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3">
            Kontak
          </h1>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            Ada pertanyaan? Tim kami siap membantu Anda
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-soft-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold text-primary-black mb-6">
                Informasi Kontak
              </h2>
              <p className="text-dark-gray mb-8 leading-relaxed">
                Jangan ragu untuk menghubungi kami. Tim profesional kami siap membantu
                Anda menemukan properti yang tepat.
              </p>

              <div className="space-y-4 mb-8">
                {/* Address */}
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-border">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-accent-gold/10 text-accent-gold flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-primary-black text-sm">Alamat</h4>
                    <p className="text-dark-gray text-sm mt-1">{CONTACT.address}</p>
                  </div>
                </div>

                {/* Phone */}
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl border border-border hover:border-accent-gold/30 transition-all duration-200"
                >
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-accent-gold/10 text-accent-gold flex items-center justify-center">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-primary-black text-sm">Telepon</h4>
                    <p className="text-dark-gray text-sm mt-1">{CONTACT.phone}</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl border border-border hover:border-accent-gold/30 transition-all duration-200"
                >
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-accent-gold/10 text-accent-gold flex items-center justify-center">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-primary-black text-sm">Email</h4>
                    <p className="text-dark-gray text-sm mt-1">{CONTACT.email}</p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={CONTACT.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 bg-white rounded-xl border border-border hover:border-accent-gold/30 transition-all duration-200"
                >
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-primary-black text-sm">WhatsApp</h4>
                    <p className="text-dark-gray text-sm mt-1">Chat langsung dengan tim kami</p>
                  </div>
                </a>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={CONTACT.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-all duration-300 hover:shadow-lg"
              >
                <MessageCircle size={20} />
                Chat via WhatsApp
              </a>
            </div>

            {/* Contact Form */}
            <div className="animate-fade-in stagger-2" style={{ opacity: 0 }}>
              <div className="bg-white rounded-2xl p-8 border border-border shadow-sm">
                <h2 className="text-2xl font-bold text-primary-black mb-2">
                  Kirim Pesan
                </h2>
                <p className="text-dark-gray text-sm mb-6">
                  Isi formulir di bawah dan tim kami akan segera menghubungi Anda.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
