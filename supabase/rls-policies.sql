-- ============================================
-- PRIME PROPERTY - ROW LEVEL SECURITY POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- ============================================
-- HELPER FUNCTION: Get current user role
-- ============================================

CREATE OR REPLACE FUNCTION get_user_role()
RETURNS user_role AS $$
  SELECT role FROM users WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION is_superadmin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM users
    WHERE id = auth.uid()
    AND role = 'superadmin'
    AND is_active = true
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION is_active_user()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM users
    WHERE id = auth.uid()
    AND is_active = true
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- ============================================
-- PROPERTIES POLICIES
-- ============================================

-- Public: read non-deleted properties (for landing page)
CREATE POLICY "properties_public_read"
  ON properties FOR SELECT
  TO anon
  USING (deleted_at IS NULL);

-- Authenticated: read all non-deleted properties
CREATE POLICY "properties_authenticated_read"
  ON properties FOR SELECT
  TO authenticated
  USING (deleted_at IS NULL AND is_active_user());

-- Superadmin: insert properties
CREATE POLICY "properties_superadmin_insert"
  ON properties FOR INSERT
  TO authenticated
  WITH CHECK (is_superadmin());

-- Superadmin: update properties
CREATE POLICY "properties_superadmin_update"
  ON properties FOR UPDATE
  TO authenticated
  USING (is_superadmin())
  WITH CHECK (is_superadmin());

-- Superadmin: delete (soft delete) properties
CREATE POLICY "properties_superadmin_delete"
  ON properties FOR DELETE
  TO authenticated
  USING (is_superadmin());

-- ============================================
-- USERS POLICIES
-- ============================================

-- Users can read their own record
CREATE POLICY "users_read_own"
  ON users FOR SELECT
  TO authenticated
  USING (id = auth.uid());

-- Superadmin: read all users
CREATE POLICY "users_superadmin_read"
  ON users FOR SELECT
  TO authenticated
  USING (is_superadmin());

-- Superadmin: insert users
CREATE POLICY "users_superadmin_insert"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (is_superadmin());

-- Superadmin: update users
CREATE POLICY "users_superadmin_update"
  ON users FOR UPDATE
  TO authenticated
  USING (is_superadmin())
  WITH CHECK (is_superadmin());

-- ============================================
-- CONTACT MESSAGES POLICIES
-- ============================================

-- Public: insert messages (anyone can send contact form)
CREATE POLICY "contact_messages_public_insert"
  ON contact_messages FOR INSERT
  TO anon
  WITH CHECK (true);

-- Authenticated: read messages (admins can see messages)
CREATE POLICY "contact_messages_authenticated_read"
  ON contact_messages FOR SELECT
  TO authenticated
  USING (is_active_user());

-- ============================================
-- AUDIT LOGS POLICIES
-- ============================================

-- Superadmin: read audit logs
CREATE POLICY "audit_logs_superadmin_read"
  ON audit_logs FOR SELECT
  TO authenticated
  USING (is_superadmin());

-- System/Superadmin: insert audit logs
CREATE POLICY "audit_logs_insert"
  ON audit_logs FOR INSERT
  TO authenticated
  WITH CHECK (is_active_user());
