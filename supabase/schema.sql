-- ============================================
-- PRIME PROPERTY - DATABASE SCHEMA
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- CUSTOM ENUM TYPES
-- ============================================

CREATE TYPE user_role AS ENUM ('admin', 'superadmin');
CREATE TYPE property_type AS ENUM ('ruko', 'villa');
CREATE TYPE property_status AS ENUM ('in_stock', 'sold_out');
CREATE TYPE property_siap AS ENUM ('siap_huni', 'siap_kosong', 'siap_huni_renovasi');

-- ============================================
-- USERS TABLE
-- ============================================

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL DEFAULT '',
  role user_role NOT NULL DEFAULT 'admin',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- PROPERTIES TABLE
-- ============================================

CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nama_property TEXT NOT NULL,
  group_name TEXT,
  lebar NUMERIC(10,2) NOT NULL,
  panjang NUMERIC(10,2) NOT NULL,
  hadap TEXT[] NOT NULL DEFAULT '{}',
  tipe property_type NOT NULL,
  tingkat NUMERIC(3,1) NOT NULL DEFAULT 1,
  price BIGINT NOT NULL,
  carport BOOLEAN NOT NULL DEFAULT false,
  status property_status NOT NULL DEFAULT 'in_stock',
  siap property_siap NOT NULL DEFAULT 'siap_kosong',
  maps_link TEXT,
  kawasan TEXT[] NOT NULL DEFAULT '{}',
  unit TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- ============================================
-- CONTACT MESSAGES TABLE
-- ============================================

CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nama TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- AUDIT LOGS TABLE
-- ============================================

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  action TEXT NOT NULL,
  entity TEXT NOT NULL,
  entity_id UUID,
  old_data JSONB,
  new_data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- INDEXES
-- ============================================

-- Properties indexes for search & filter performance
CREATE INDEX idx_properties_status ON properties(status) WHERE deleted_at IS NULL;
CREATE INDEX idx_properties_tipe ON properties(tipe) WHERE deleted_at IS NULL;
CREATE INDEX idx_properties_price ON properties(price) WHERE deleted_at IS NULL;
CREATE INDEX idx_properties_nama ON properties(nama_property) WHERE deleted_at IS NULL;
CREATE INDEX idx_properties_deleted_at ON properties(deleted_at);
CREATE INDEX idx_properties_created_at ON properties(created_at DESC) WHERE deleted_at IS NULL;
CREATE INDEX idx_properties_kawasan ON properties USING GIN(kawasan) WHERE deleted_at IS NULL;
CREATE INDEX idx_properties_hadap ON properties USING GIN(hadap) WHERE deleted_at IS NULL;

-- Users indexes
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_is_active ON users(is_active);
CREATE INDEX idx_users_email ON users(email);

-- Audit logs indexes
CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity, entity_id);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);

-- Contact messages indexes
CREATE INDEX idx_contact_messages_created_at ON contact_messages(created_at DESC);

-- ============================================
-- TRIGGERS: AUTO-UPDATE updated_at
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at_users
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_updated_at_properties
  BEFORE UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
