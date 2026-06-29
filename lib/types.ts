// ============================================
// PRIME PROPERTY - TypeScript Types
// ============================================

// ---- Enums ----
export type UserRole = 'admin' | 'superadmin';
export type PropertyType = 'ruko' | 'villa';
export type PropertyStatus = 'in_stock' | 'sold_out';
export type PropertySiap = 'siap_huni' | 'siap_kosong' | 'siap_huni_renovasi';

// ---- Database Models ----
export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Property {
  id: string;
  nama_property: string;
  group_name: string | null;
  lebar: number;
  panjang: number;
  hadap: string[];
  tipe: PropertyType;
  tingkat: number;
  price: number;
  carport: boolean;
  status: PropertyStatus;
  siap: PropertySiap;
  maps_link: string | null;
  kawasan: string[];
  unit: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface ContactMessage {
  id: string;
  nama: string;
  email: string;
  phone: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  entity: string;
  entity_id: string;
  old_data: Record<string, unknown> | null;
  new_data: Record<string, unknown> | null;
  created_at: string;
  user?: User;
}

// ---- Filter Types ----
export interface PropertyFilters {
  search?: string;
  kawasan?: string;
  lebar_min?: number;
  hadap?: string;
  harga_max?: number;
  tipe?: PropertyType;
  status?: PropertyStatus;
  siap?: PropertySiap;
  carport?: boolean;
}

export interface PaginationState {
  pageIndex: number;
  pageSize: number;
}

export interface SortingState {
  id: string;
  desc: boolean;
}

// ---- API Response Types ----
export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
