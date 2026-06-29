"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useEffect, useState, useMemo } from "react";
import { Search, X, SlidersHorizontal, RotateCcw } from "lucide-react";
import { HADAP_OPTIONS, FILTER_DEBOUNCE_MS } from "@/lib/constants";

const TIPE_OPTIONS = [
  { value: "ruko", label: "Ruko" },
  { value: "villa", label: "Villa" },
];

const STATUS_OPTIONS = [
  { value: "in_stock", label: "In Stock" },
  { value: "sold_out", label: "Sold Out" },
];

const SIAP_OPTIONS = [
  { value: "siap_huni", label: "Siap Huni" },
  { value: "siap_kosong", label: "Siap Kosong" },
  { value: "siap_huni_renovasi", label: "Siap Huni (Renovasi)" },
];

const CARPORT_OPTIONS = [
  { value: "true", label: "Ada" },
  { value: "false", label: "Tidak Ada" },
];

export default function PropertyFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [searchValue, setSearchValue] = useState(searchParams.get("search") || "");

  // Get active filters from URL
  const activeFilters = useMemo(() => {
    const filters: Record<string, string> = {};
    const filterKeys = ["search", "kawasan", "lebar_min", "hadap", "harga_max", "tipe", "status", "siap", "carport"];
    filterKeys.forEach((key) => {
      const val = searchParams.get(key);
      if (val) filters[key] = val;
    });
    return filters;
  }, [searchParams]);

  const activeFilterCount = Object.keys(activeFilters).filter(k => k !== "search").length;

  const updateParam = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value && value.length > 0) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      params.delete("page"); // Reset page on filter change
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, pathname, router]
  );

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      updateParam("search", searchValue || null);
    }, FILTER_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchValue, updateParam]);

  const resetFilters = () => {
    setSearchValue("");
    router.push(pathname, { scroll: false });
  };

  const getFilterLabel = (key: string, value: string): string => {
    const labelMaps: Record<string, Record<string, string>> = {
      tipe: { ruko: "Ruko", villa: "Villa" },
      status: { in_stock: "In Stock", sold_out: "Sold Out" },
      siap: { siap_huni: "Siap Huni", siap_kosong: "Siap Kosong", siap_huni_renovasi: "Siap Huni (Renovasi)" },
      carport: { true: "Carport: Ada", false: "Carport: Tidak Ada" },
    };
    if (labelMaps[key]) return labelMaps[key][value] || value;
    if (key === "kawasan") return `Kawasan: ${value}`;
    if (key === "hadap") return `Hadap: ${value}`;
    if (key === "lebar_min") return `Lebar ≥ ${value}m`;
    if (key === "harga_max") return `Harga ≤ ${Number(value).toLocaleString("id-ID")}`;
    return value;
  };

  return (
    <div className="space-y-4">
      {/* Search Bar + Filter Toggle */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-gray" />
          <input
            id="property-search"
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Cari nama, group, atau kawasan..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-border bg-white text-primary-black placeholder:text-dark-gray/50 focus:outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all duration-200 text-sm"
          />
          {searchValue && (
            <button
              onClick={() => setSearchValue("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-gray hover:text-primary-black"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 shrink-0 ${
            showFilters || activeFilterCount > 0
              ? "border-accent-gold bg-accent-gold/5 text-accent-gold-dark"
              : "border-border bg-white text-dark-gray hover:border-accent-gold/30"
          }`}
        >
          <SlidersHorizontal size={16} />
          Filter
          {activeFilterCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-accent-gold text-primary-black text-xs flex items-center justify-center font-bold">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Active Filter Chips */}
      {Object.keys(activeFilters).length > 0 && (
        <div className="flex flex-wrap gap-2 items-center">
          {Object.entries(activeFilters).map(([key, value]) => (
            <span
              key={key}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent-gold/10 text-accent-gold-dark text-xs font-medium"
            >
              {getFilterLabel(key, value)}
              <button
                onClick={() => {
                  if (key === "search") setSearchValue("");
                  updateParam(key, null);
                }}
                className="hover:text-accent-red transition-colors"
              >
                <X size={14} />
              </button>
            </span>
          ))}
          <button
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs text-dark-gray hover:text-accent-red transition-colors"
          >
            <RotateCcw size={12} />
            Reset Semua
          </button>
        </div>
      )}

      {/* Expanded Filters */}
      {showFilters && (
        <div className="bg-white rounded-xl border border-border p-4 animate-scale-in grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Tipe */}
          <div>
            <label className="block text-xs font-medium text-dark-gray mb-1.5">Tipe</label>
            <select
              value={searchParams.get("tipe") || ""}
              onChange={(e) => updateParam("tipe", e.target.value || null)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-white text-sm text-primary-black focus:outline-none focus:border-accent-gold transition-colors"
            >
              <option value="">Semua</option>
              {TIPE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="block text-xs font-medium text-dark-gray mb-1.5">Status</label>
            <select
              value={searchParams.get("status") || ""}
              onChange={(e) => updateParam("status", e.target.value || null)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-white text-sm text-primary-black focus:outline-none focus:border-accent-gold transition-colors"
            >
              <option value="">Semua</option>
              {STATUS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Siap */}
          <div>
            <label className="block text-xs font-medium text-dark-gray mb-1.5">Kesiapan</label>
            <select
              value={searchParams.get("siap") || ""}
              onChange={(e) => updateParam("siap", e.target.value || null)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-white text-sm text-primary-black focus:outline-none focus:border-accent-gold transition-colors"
            >
              <option value="">Semua</option>
              {SIAP_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Hadap */}
          <div>
            <label className="block text-xs font-medium text-dark-gray mb-1.5">Hadap</label>
            <select
              value={searchParams.get("hadap") || ""}
              onChange={(e) => updateParam("hadap", e.target.value || null)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-white text-sm text-primary-black focus:outline-none focus:border-accent-gold transition-colors"
            >
              <option value="">Semua</option>
              {HADAP_OPTIONS.map((h) => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </div>

          {/* Kawasan */}
          <div>
            <label className="block text-xs font-medium text-dark-gray mb-1.5">Kawasan</label>
            <input
              type="text"
              value={searchParams.get("kawasan") || ""}
              onChange={(e) => updateParam("kawasan", e.target.value || null)}
              placeholder="Cari kawasan..."
              className="w-full px-3 py-2 rounded-lg border border-border bg-white text-sm text-primary-black placeholder:text-dark-gray/50 focus:outline-none focus:border-accent-gold transition-colors"
            />
          </div>

          {/* Lebar Minimum */}
          <div>
            <label className="block text-xs font-medium text-dark-gray mb-1.5">Lebar Min (m)</label>
            <input
              type="number"
              value={searchParams.get("lebar_min") || ""}
              onChange={(e) => updateParam("lebar_min", e.target.value || null)}
              placeholder="0"
              min="0"
              step="0.5"
              className="w-full px-3 py-2 rounded-lg border border-border bg-white text-sm text-primary-black placeholder:text-dark-gray/50 focus:outline-none focus:border-accent-gold transition-colors"
            />
          </div>

          {/* Harga Maksimum */}
          <div>
            <label className="block text-xs font-medium text-dark-gray mb-1.5">Harga Maks</label>
            <input
              type="number"
              value={searchParams.get("harga_max") || ""}
              onChange={(e) => updateParam("harga_max", e.target.value || null)}
              placeholder="Tanpa batas"
              min="0"
              className="w-full px-3 py-2 rounded-lg border border-border bg-white text-sm text-primary-black placeholder:text-dark-gray/50 focus:outline-none focus:border-accent-gold transition-colors"
            />
          </div>

          {/* Carport */}
          <div>
            <label className="block text-xs font-medium text-dark-gray mb-1.5">Carport</label>
            <select
              value={searchParams.get("carport") || ""}
              onChange={(e) => updateParam("carport", e.target.value || null)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-white text-sm text-primary-black focus:outline-none focus:border-accent-gold transition-colors"
            >
              <option value="">Semua</option>
              {CARPORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
