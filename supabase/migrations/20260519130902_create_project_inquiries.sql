/*
  # Create project_inquiries table

  1. New Tables
    - `project_inquiries`
      - `id` (uuid, primary key)
      - `name` (text, required)
      - `business_name` (text, required)
      - `business_type` (text, required)
      - `social_link` (text, optional)
      - `services_needed` (text[], required - array of selected services)
      - `budget_range` (text, required)
      - `timeline` (text, required)
      - `contact` (text, required - WhatsApp or email)
      - `project_details` (text, optional)
      - `created_at` (timestamptz, default now)
      - `status` (text, default 'new')

  2. Security
    - Enable RLS on `project_inquiries` table
    - Allow public insert (anyone can submit a form)
    - Only authenticated users (admins) can read inquiries
*/

CREATE TABLE IF NOT EXISTS project_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  business_name text NOT NULL,
  business_type text NOT NULL,
  social_link text DEFAULT '',
  services_needed text[] NOT NULL DEFAULT '{}',
  budget_range text NOT NULL,
  timeline text NOT NULL,
  contact text NOT NULL,
  project_details text DEFAULT '',
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE project_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a project inquiry"
  ON project_inquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view inquiries"
  ON project_inquiries
  FOR SELECT
  TO authenticated
  USING (true);
