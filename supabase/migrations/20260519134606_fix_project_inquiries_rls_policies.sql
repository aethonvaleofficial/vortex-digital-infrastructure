/*
  # Fix RLS policies on project_inquiries

  1. Security Changes
    - Drop the overly permissive INSERT policy "Anyone can submit a project inquiry"
      which used `WITH CHECK (true)`, bypassing RLS entirely
    - Drop the overly permissive SELECT policy "Authenticated users can view inquiries"
      which used `USING (true)`, allowing any authenticated user to see all inquiries
    - Replace INSERT policy with validation that ensures required fields are present
    - Replace SELECT policy with a restrictive default (no read access from frontend)
      since inquiries should only be viewable via the Supabase dashboard / service role

  2. Important Notes
    - The INSERT policy now checks that name, business_name, business_type,
      budget_range, timeline, and contact are non-empty — preventing blank spam rows
    - The SELECT policy is removed entirely for anon/authenticated roles.
      Dashboard access uses the service_role key which bypasses RLS.
*/

-- Drop overly permissive policies
DROP POLICY IF EXISTS "Anyone can submit a project inquiry" ON project_inquiries;
DROP POLICY IF EXISTS "Authenticated users can view inquiries" ON project_inquiries;

-- INSERT policy: allow public submissions but require essential fields to be filled
CREATE POLICY "Public can submit inquiries with required fields"
  ON project_inquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    name IS NOT NULL AND name <> ''
    AND business_name IS NOT NULL AND business_name <> ''
    AND business_type IS NOT NULL AND business_type <> ''
    AND budget_range IS NOT NULL AND budget_range <> ''
    AND timeline IS NOT NULL AND timeline <> ''
    AND contact IS NOT NULL AND contact <> ''
  );

-- No SELECT/UPDATE/DELETE policies for anon or authenticated users.
-- Inquiries are only accessible via the Supabase dashboard (service_role key).
