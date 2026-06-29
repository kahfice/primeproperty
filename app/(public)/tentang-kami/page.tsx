import type { Metadata } from "next";
import { Target, Eye, Heart, Lightbulb, Award, Shield } from "lucide-react";
import { ABOUT_US } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Kenali lebih dekat Prime Property - perusahaan properti terpercaya untuk investasi dan hunian.",
};

export default function AboutPage() {
  const valueIcons = [
    <Shield key="shield" size={24} />,
    <Award key="award" size={24} />,
    <Lightbulb key="lightbulb" size={24} />,
    <Heart key="heart" size={24} />,
  ];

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
            Tentang Kami
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3">
            Prime <span className="gradient-text-gold">Property</span>
          </h1>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            Mengenal lebih dekat perusahaan properti terpercaya Anda
          </p>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div className="animate-fade-in">
              <span className="text-accent-gold text-sm font-semibold uppercase tracking-wider">
                Profil Perusahaan
              </span>
              <h2 className="text-3xl font-bold text-primary-black mt-2 mb-6">
                {ABOUT_US.title}
              </h2>
              <p className="text-dark-gray leading-relaxed text-lg">
                {ABOUT_US.description}
              </p>
            </div>

            {/* Quote Card */}
            <div className="animate-fade-in stagger-2" style={{ opacity: 0 }}>
              <div className="bg-primary-black rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-accent-gold/5 rounded-full blur-3xl" />
                <div className="relative">
                  <div className="text-6xl text-accent-gold/30 font-serif leading-none mb-4">&ldquo;</div>
                  <p className="text-white/80 text-lg italic leading-relaxed">
                    Kami berkomitmen untuk menghadirkan pengalaman properti terbaik dengan
                    mengedepankan transparansi, integritas, dan kepuasan klien dalam setiap
                    transaksi.
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="w-10 h-0.5 bg-accent-gold" />
                    <span className="text-accent-gold text-sm font-medium">Prime Property Team</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-20 bg-soft-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Visi */}
            <div className="bg-white rounded-2xl p-8 border border-border hover:border-accent-gold/30 transition-all duration-300 hover:shadow-lg animate-fade-in">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent-gold/10 text-accent-gold mb-5">
                <Eye size={24} />
              </div>
              <h3 className="text-xl font-bold text-primary-black mb-4">Visi</h3>
              <p className="text-dark-gray leading-relaxed">
                {ABOUT_US.visi}
              </p>
            </div>

            {/* Misi */}
            <div className="bg-white rounded-2xl p-8 border border-border hover:border-accent-gold/30 transition-all duration-300 hover:shadow-lg animate-fade-in stagger-2" style={{ opacity: 0 }}>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent-gold/10 text-accent-gold mb-5">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-bold text-primary-black mb-4">Misi</h3>
              <ul className="space-y-3">
                {ABOUT_US.misi.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-dark-gray">
                    <span className="w-6 h-6 shrink-0 rounded-full bg-accent-gold/10 text-accent-gold text-xs flex items-center justify-center font-semibold mt-0.5">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Nilai Perusahaan */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-accent-gold text-sm font-semibold uppercase tracking-wider">
              Prinsip Kami
            </span>
            <h2 className="text-3xl font-bold text-primary-black mt-2">
              Nilai Perusahaan
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_US.values.map((value, index) => (
              <div
                key={value.title}
                className={`group text-center p-8 rounded-xl border border-border hover:border-accent-gold/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in stagger-${index + 1}`}
                style={{ opacity: 0 }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent-gold/10 text-accent-gold mb-5 group-hover:bg-accent-gold group-hover:text-primary-black transition-all duration-300">
                  {valueIcons[index]}
                </div>
                <h3 className="font-semibold text-primary-black mb-2">{value.title}</h3>
                <p className="text-sm text-dark-gray leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
