"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { PUBLIC_NAV_ITEMS } from "@/lib/constants";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-accent-gold/30 group-hover:border-accent-gold transition-colors duration-300">
              <Image
                src="/logo.jpg"
                alt="Prime Property"
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </div>
            <span className="text-white font-bold text-lg tracking-tight hidden sm:block">
              Prime <span className="text-accent-gold">Property</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Login Agent Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/agent/login"
              className="px-5 py-2 text-sm font-medium text-accent-gold border border-accent-gold/50 rounded-lg hover:bg-accent-gold hover:text-primary-black transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,169,97,0.3)]"
            >
              Login Agent
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass-dark border-t border-white/10 animate-fade-in">
          <div className="px-4 py-4 space-y-2">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-white/10">
              <Link
                href="/agent/login"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-center text-accent-gold border border-accent-gold/50 rounded-lg hover:bg-accent-gold hover:text-primary-black transition-all duration-300"
              >
                Login Agent
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
