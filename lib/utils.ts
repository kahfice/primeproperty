// ============================================
// PRIME PROPERTY - Utility Functions
// ============================================

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes with conflict resolution
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format number to Indonesian Rupiah
 * Example: 1350000000 -> "Rp 1.350.000.000"
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format date to Indonesian format
 * Example: "2026-05-24" -> "24 Mei 2026"
 */
export function formatTanggal(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

/**
 * Format date with time
 * Example: "2026-05-24T10:30:00" -> "24 Mei 2026, 10:30 WIB"
 */
export function formatTanggalWaktu(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
    timeZoneName: "short",
  }).format(date);
}

/**
 * Format dimensions
 * Example: (5, 15) -> "5 x 15"
 */
export function formatDimensi(lebar: number, panjang: number): string {
  return `${lebar} x ${panjang}`;
}

/**
 * Format luas (area)
 * Example: (5, 15) -> "75 m²"
 */
export function formatLuas(lebar: number, panjang: number): string {
  const luas = lebar * panjang;
  return `${luas} m²`;
}

/**
 * Get display label for property status
 */
export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    in_stock: "In Stock",
    sold_out: "Sold Out",
  };
  return labels[status] || status;
}

/**
 * Get display label for property siap
 */
export function getSiapLabel(siap: string): string {
  const labels: Record<string, string> = {
    siap_huni: "Siap Huni",
    siap_kosong: "Siap Kosong",
    siap_huni_renovasi: "Siap Huni (Renovasi)",
  };
  return labels[siap] || siap;
}

/**
 * Get display label for property type
 */
export function getTipeLabel(tipe: string): string {
  const labels: Record<string, string> = {
    ruko: "Ruko",
    villa: "Villa",
  };
  return labels[tipe] || tipe;
}

/**
 * Get display label for hadap (facing direction)
 */
export function getHadapLabel(hadap: string[]): string {
  return hadap.join(", ");
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Validate Google Maps URL
 */
export function isValidMapsLink(url: string): boolean {
  if (!url) return true; // optional field
  try {
    const parsed = new URL(url);
    return (
      parsed.hostname.includes("google.com") ||
      parsed.hostname.includes("goo.gl") ||
      parsed.hostname.includes("maps.app.goo.gl")
    );
  } catch {
    return false;
  }
}
