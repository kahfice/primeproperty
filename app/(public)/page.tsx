import Link from "next/link";
import { ArrowRight, ShieldCheck, MapPin, BadgeDollarSign, Users } from "lucide-react";
import { VALUE_PROPOSITIONS } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";
import { formatRupiah, getStatusLabel, getTipeLabel } from "@/lib/utils";
import type { Property } from "@/lib/types";

const iconMap: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck size={28} />,
  MapPin: <MapPin size={28} />,
  BadgeDollarSign: <BadgeDollarSign size={28} />,
  Users: <Users size={28} />,
};

async function getFeaturedProperties(): Promise<Property[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("properties")
      .select("*")
      .is("deleted_at", null)
      .eq("status", "in_stock")
      .order("created_at", { ascending: false })
      .limit(6);
    return (data as Property[]) || [];
  } catch {
    return [];
  }
}

export default async function LandingPage() {
  const properties = await getFeaturedProperties();

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-primary-black min-h-[85vh] flex items-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(201,169,97,0.3) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent-gold/3 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-gold/20 bg-accent-gold/5 mb-8 animate-fade-in">
            <div className="w-2 h-2 rounded-full bg-accent-gold animate-pulse" />
            <span className="text-accent-gold text-sm font-medium">
              Solusi Properti Terpercaya
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in stagger-1">
            Prime{" "}
            <span className="gradient-text-gold">Property</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in stagger-2">
            Solusi Properti Terpercaya untuk Investasi dan Hunian.
            Temukan properti impian Anda dengan layanan profesional.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in stagger-3">
            <Link
              href="#properti-unggulan"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-accent-gold text-primary-black font-semibold rounded-xl hover:bg-accent-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,169,97,0.4)] hover:-translate-y-0.5"
            >
              Lihat Properti
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
            <Link
              href="/kontak"
              className="inline-flex items-center gap-2 px-8 py-4 text-white border border-white/20 rounded-xl hover:border-white/40 hover:bg-white/5 transition-all duration-300"
            >
              Hubungi Kami
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in stagger-4">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-accent-gold">
                100+
              </div>
              <div className="text-xs text-white/40 mt-1">Properti</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-accent-gold">
                50+
              </div>
              <div className="text-xs text-white/40 mt-1">Klien Puas</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-accent-gold">
                10+
              </div>
              <div className="text-xs text-white/40 mt-1">Tahun</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROPERTI UNGGULAN ===== */}
      <section
        id="properti-unggulan"
        className="py-20 bg-soft-gray"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-accent-gold text-sm font-semibold uppercase tracking-wider">
              Pilihan Terbaik
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-black mt-2">
              Properti Unggulan
            </h2>
            <p className="text-dark-gray mt-3 max-w-xl mx-auto">
              Properti pilihan dengan lokasi strategis dan harga kompetitif
            </p>
          </div>

          {properties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property, index) => (
                <div
                  key={property.id}
                  className={`group bg-white rounded-xl border border-border hover:border-accent-gold/30 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in stagger-${index + 1}`}
                  style={{ opacity: 0 }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-primary-black group-hover:text-accent-gold-dark transition-colors duration-200">
                        {property.nama_property}
                      </h3>
                      {property.kawasan.length > 0 && (
                        <p className="text-sm text-dark-gray mt-1">
                          {property.kawasan.join(", ")}
                        </p>
                      )}
                    </div>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        property.status === "in_stock"
                          ? "bg-status-in-stock-bg text-status-in-stock"
                          : "bg-status-sold-out-bg text-status-sold-out"
                      }`}
                    >
                      {getStatusLabel(property.status)}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-dark-gray">Tipe</span>
                      <span className="font-medium text-primary-black">
                        {getTipeLabel(property.tipe)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-dark-gray">Ukuran</span>
                      <span className="font-medium text-primary-black">
                        {property.lebar} x {property.panjang} m
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="pt-4 border-t border-border">
                    <div className="text-xl font-bold text-accent-gold-dark">
                      {formatRupiah(property.price)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-dark-gray">
              <p className="text-lg">Belum ada properti tersedia saat ini.</p>
              <p className="text-sm mt-2">Hubungi kami untuk informasi lebih lanjut.</p>
            </div>
          )}
        </div>
      </section>

      {/* ===== MENGAPA PRIME PROPERTY ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-accent-gold text-sm font-semibold uppercase tracking-wider">
              Keunggulan Kami
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-black mt-2">
              Mengapa Prime Property
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUE_PROPOSITIONS.map((item, index) => (
              <div
                key={item.title}
                className={`group text-center p-8 rounded-xl border border-border hover:border-accent-gold/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in stagger-${index + 1}`}
                style={{ opacity: 0 }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent-gold/10 text-accent-gold mb-5 group-hover:bg-accent-gold group-hover:text-primary-black transition-all duration-300">
                  {iconMap[item.icon]}
                </div>
                <h3 className="font-semibold text-primary-black mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-dark-gray leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-16 bg-primary-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(201,169,97,0.3) 1px, transparent 0)`,
              backgroundSize: "30px 30px",
            }}
          />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Siap Menemukan Properti Impian Anda?
          </h2>
          <p className="text-white/60 mb-8">
            Hubungi tim kami untuk konsultasi gratis dan temukan properti yang sesuai dengan kebutuhan Anda.
          </p>
          <Link
            href="/kontak"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent-gold text-primary-black font-semibold rounded-xl hover:bg-accent-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,169,97,0.4)]"
          >
            Hubungi Kami
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
