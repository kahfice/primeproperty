// ============================================
// PRIME PROPERTY - Zustand Filter Store
// ============================================

import { create } from "zustand";
import type { PropertyFilters } from "@/lib/types";

interface FilterState {
  filters: PropertyFilters;
  setFilter: <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => void;
  setFilters: (filters: Partial<PropertyFilters>) => void;
  resetFilters: () => void;
  getActiveFilterCount: () => number;
}

const initialFilters: PropertyFilters = {};

export const useFilterStore = create<FilterState>((set, get) => ({
  filters: initialFilters,

  setFilter: (key, value) => {
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: value === "" || value === undefined ? undefined : value,
      },
    }));
  },

  setFilters: (filters) => {
    set((state) => ({
      filters: { ...state.filters, ...filters },
    }));
  },

  resetFilters: () => {
    set({ filters: initialFilters });
  },

  getActiveFilterCount: () => {
    const filters = get().filters;
    return Object.values(filters).filter(
      (v) => v !== undefined && v !== "" && v !== null
    ).length;
  },
}));
