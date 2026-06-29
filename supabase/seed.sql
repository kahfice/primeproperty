-- ============================================
-- PRIME PROPERTY - SEED DATA
-- ============================================

-- NOTE: Before running this seed, create the superadmin user in Supabase Auth first:
-- 1. Go to Supabase Dashboard > Authentication > Users
-- 2. Click "Add User" and create: admin@primeproperty.id / password
-- 3. Copy the user UUID from the dashboard
-- 4. Replace the UUID below with the actual UUID

-- Insert superadmin user record
-- INSERT INTO users (id, email, full_name, role, is_active)
-- VALUES ('REPLACE-WITH-AUTH-UUID', 'admin@primeproperty.id', 'Super Admin', 'superadmin', true);

-- ============================================
-- SAMPLE PROPERTIES
-- ============================================

-- Note: created_by should reference a valid user UUID
-- These samples use a placeholder; update after creating the superadmin

-- INSERT INTO properties (nama_property, group_name, lebar, panjang, hadap, tipe, tingkat, price, carport, status, siap, kawasan, unit)
-- VALUES
--   ('Ruko Golden Boulevard A1', 'Golden Boulevard', 5.00, 15.00, ARRAY['Timur'], 'ruko', 2, 1350000000, true, 'in_stock', 'siap_huni', ARRAY['BSD City', 'Tangerang'], 'A1'),
--   ('Ruko Golden Boulevard A2', 'Golden Boulevard', 5.00, 15.00, ARRAY['Timur'], 'ruko', 2, 1400000000, true, 'in_stock', 'siap_kosong', ARRAY['BSD City', 'Tangerang'], 'A2'),
--   ('Villa Emerald Hills B3', 'Emerald Hills', 8.00, 12.00, ARRAY['Utara', 'Timur'], 'villa', 2, 2500000000, true, 'sold_out', 'siap_huni', ARRAY['Sentul', 'Bogor'], 'B3'),
--   ('Ruko Paramount Square C1', 'Paramount Square', 4.50, 12.00, ARRAY['Selatan'], 'ruko', 3, 1800000000, false, 'in_stock', 'siap_kosong', ARRAY['Gading Serpong', 'Tangerang'], 'C1'),
--   ('Villa Garden Residence D5', 'Garden Residence', 10.00, 15.00, ARRAY['Barat'], 'villa', 1, 3200000000, true, 'in_stock', 'siap_huni_renovasi', ARRAY['PIK', 'Jakarta Utara'], 'D5'),
--   ('Ruko Pasific Walk E2', 'Pasific Walk', 5.00, 18.00, ARRAY['Utara'], 'ruko', 2, 1650000000, true, 'sold_out', 'siap_huni', ARRAY['Alam Sutera', 'Tangerang'], 'E2');
