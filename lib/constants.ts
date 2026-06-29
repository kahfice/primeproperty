// ============================================
// PRIME PROPERTY - App Constants
// ============================================

export const APP_NAME = "Prime Property";
export const APP_DESCRIPTION = "Solusi Properti Terpercaya untuk Investasi dan Hunian";
export const APP_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// ---- Contact Info ----
export const CONTACT = {
  phone: "+62 123 456 789",
  whatsapp: "62123456789",
  whatsappLink: "https://wa.me/62123456789",
  email: "info@primeproperty.id",
  address: "Jakarta, Indonesia",
} as const;

// ---- Colors ----
export const COLORS = {
  primaryBlack: "#1A1A1A",
  accentGold: "#C9A961",
  accentRed: "#B33A3A",
  white: "#FFFFFF",
  softGray: "#F5F5F5",
} as const;

// ---- Pagination ----
export const PAGE_SIZES = [25, 50, 100] as const;
export const DEFAULT_PAGE_SIZE = 50;

// ---- Debounce ----
export const FILTER_DEBOUNCE_MS = 300;

// ---- Rate Limits ----
export const RATE_LIMITS = {
  global: { max: 100, windowMs: 60 * 1000 },      // 100/min/IP
  auth: { max: 10, windowMs: 60 * 1000 },          // 10/min/IP
  contact: { max: 3, windowMs: 60 * 60 * 1000 },   // 3/hour/IP
  loginLock: { maxAttempts: 5, lockMs: 15 * 60 * 1000 }, // 5 fail = 15 min lock
} as const;

// ---- Hadap Options ----
export const HADAP_OPTIONS = [
  "Utara",
  "Selatan",
  "Timur",
  "Barat",
  "Tenggara",
  "Barat Daya",
  "Timur Laut",
  "Barat Laut",
] as const;

// ---- Navigation ----
export const PUBLIC_NAV_ITEMS = [
  { label: "Beranda", href: "/" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Kontak", href: "/kontak" },
] as const;

export const AGENT_NAV_ITEMS = [
  { label: "Dashboard", href: "/agent/dashboard", icon: "LayoutDashboard", superadminOnly: false },
  { label: "Audit Log", href: "/agent/audit-log", icon: "FileText", superadminOnly: true },
  { label: "Kelola Admin", href: "/agent/admin", icon: "Users", superadminOnly: true },
] as const;

// ---- About Us Content ----
export const ABOUT_US = {
  title: "Tentang Prime Property",
  description:
    "Prime Property adalah perusahaan properti terpercaya yang berdedikasi untuk menyediakan solusi hunian dan investasi terbaik. Dengan pengalaman bertahun-tahun di industri real estate, kami menghubungkan Anda dengan properti impian melalui layanan profesional dan transparansi penuh.",
  visi: "Menjadi perusahaan properti terdepan di Indonesia yang menghadirkan pengalaman investasi dan hunian terbaik melalui inovasi, integritas, dan layanan prima.",
  misi: [
    "Menyediakan portofolio properti terverifikasi dengan lokasi strategis dan harga kompetitif.",
    "Memberikan layanan konsultasi profesional kepada setiap klien untuk memenuhi kebutuhan properti mereka.",
    "Menerapkan standar transparansi dan integritas tertinggi dalam setiap transaksi.",
    "Berinovasi dalam penyajian informasi properti untuk memudahkan proses pencarian dan pembelian.",
  ],
  values: [
    {
      title: "Integritas",
      description: "Transparansi dan kejujuran dalam setiap transaksi properti.",
    },
    {
      title: "Profesionalisme",
      description: "Tim berpengalaman yang siap memberikan layanan terbaik.",
    },
    {
      title: "Inovasi",
      description: "Terus berinovasi dalam menyajikan informasi properti terkini.",
    },
    {
      title: "Kepuasan Klien",
      description: "Mengutamakan kebutuhan dan kepuasan setiap klien kami.",
    },
  ],
} as const;

// ---- Value Propositions (Landing Page) ----
export const VALUE_PROPOSITIONS = [
  {
    title: "Properti Terverifikasi",
    description: "Setiap properti telah melalui proses verifikasi ketat untuk menjamin kualitas dan legalitas.",
    icon: "ShieldCheck",
  },
  {
    title: "Lokasi Strategis",
    description: "Properti pilihan di lokasi-lokasi strategis dengan akses mudah dan potensi investasi tinggi.",
    icon: "MapPin",
  },
  {
    title: "Harga Kompetitif",
    description: "Penawaran harga terbaik dengan berbagai opsi pembayaran yang fleksibel.",
    icon: "BadgeDollarSign",
  },
  {
    title: "Tim Profesional",
    description: "Didukung tim konsultan properti berpengalaman yang siap membantu Anda.",
    icon: "Users",
  },
] as const;
