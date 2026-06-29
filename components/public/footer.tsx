import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { CONTACT, PUBLIC_NAV_ITEMS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-primary-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-accent-gold/30">
                <Image
                  src="/logo.jpg"
                  alt="Prime Property"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-bold text-lg">
                Prime <span className="text-accent-gold">Property</span>
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Solusi properti terpercaya untuk investasi dan hunian.
              Temukan properti impian Anda bersama kami.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-accent-gold font-semibold text-sm uppercase tracking-wider mb-4">
              Navigasi
            </h4>
            <ul className="space-y-3">
              {PUBLIC_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-accent-gold font-semibold text-sm uppercase tracking-wider mb-4">
              Kontak
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors duration-200"
                >
                  <Phone size={16} className="text-accent-gold shrink-0" />
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors duration-200"
                >
                  <MessageCircle size={16} className="text-accent-gold shrink-0" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors duration-200"
                >
                  <Mail size={16} className="text-accent-gold shrink-0" />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Prime Property. Seluruh hak dilindungi.
          </p>
          <div className="flex items-center gap-1">
            <span className="text-xs text-white/30">Powered by</span>
            <span className="text-xs text-accent-gold/60 font-medium">Prime Property</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
