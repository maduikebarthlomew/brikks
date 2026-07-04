-- Row Level Security policies for Brikks

-- Enable RLS where appropriate. Run these in your Supabase SQL editor.

-- Enable RLS on sensitive tables
ALTER TABLE IF EXISTS profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS test_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS study_plans ENABLE ROW LEVEL SECURITY;

-- Allow users to read/write their own profiles
CREATE POLICY "Profiles: owner can read/write" ON profiles
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Allow users to insert their test attempts and read their attempts
CREATE POLICY "Test attempts: users can insert and read their own attempts" ON test_attempts
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Allow users to manage their study plans
CREATE POLICY "Study plans: users can manage their plans" ON study_plans
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Admin role (if you add a role check in JWT claims), allow admins full access.
-- Example (requires you to set custom claims on admin users):
-- USING (auth.role() = 'admin')
